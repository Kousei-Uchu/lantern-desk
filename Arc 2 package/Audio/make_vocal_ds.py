"""Sing the closing song's lyrics with DiffSinger, a neural singing-voice synthesiser (v1.6, section 5.7).

Needs: python3, numpy, mido, soundfile, pyyaml, cmudict, onnxruntime, and a DiffSinger voicebank with an English
acoustic model. Built and checked with "TIGER DS v102" (github.com/spicytigermeat/tiger_diffsinger, release v102),
which ships its own vocoder. Run from the repository root:
    TIGER_DIR=/path/to/unzipped/TIGER_DS_v102 python3 "Arc 2 package/Audio/make_vocal_ds.py" [--octave 0] [--speaker fresh]
Output: "Arc 2 package/Audio/Closing Song/Listen Close vocal stem (DiffSinger).flac" (mono, 44.1 kHz).
make_song.py mixes that stem into "Listen Close.mp3" in preference to the speech-model stem from make_vocal.py.

LICENCE: TIGER's models are free for personal and non-commercial use only and must NOT be redistributed
(CC BY-NC-ND 4.0 + Commons Clause, see the voicebank's extra/LICENSE.md). Do not commit the voicebank to this
repository; only the rendered stem is kept here. The Den's ARG is non-commercial. Check the licence again if that changes.

How it works. Each lyric word becomes phonemes (the voicebank's own English dictionary, then CMUdict). Phonemes are laid
on the draft MIDI's timing the way a singer does it: consonants just before the beat, the vowel held for the note,
closing consonants at the end. The model gets the phonemes, their lengths and a pitch curve (the written notes with
slides between them, a small scoop into each note, and vibrato on long ones) and returns a mel spectrogram, which the
vocoder turns into audio.
"""
import argparse
import os
import re
import sys
import time
from pathlib import Path

import mido
import numpy as np
import onnxruntime as ort
import soundfile as sf
import yaml

from make_music import MIDI, SR, reseed, rng
from make_song import JOIN_FIX, OUT, read_track

HOP = 512
FT = HOP / 44100.0  # seconds per frame
ARPA = {"AA": "aa", "AE": "ae", "AH": "ah", "AO": "ao", "AW": "aw", "AY": "ay", "EH": "eh", "ER": "er", "EY": "ey",
        "IH": "ih", "IY": "iy", "OW": "ow", "OY": "oy", "UH": "uh", "UW": "uw"}
VOWELS = {"aa", "ae", "ah", "ao", "aw", "ax", "ay", "eh", "er", "ey", "ih", "iy", "ow", "oy", "uh", "uw"}
KIND = {**{p: "stop" for p in "b d g k p t cl dx".split()}, "q": "q", "ch": "affricate", "jh": "affricate",
        **{p: "fricative" for p in "dh f hh s sh th v z zh".split()}, **{p: "nasal" for p in "m n ng".split()},
        "l": "liquid", "r": "liquid", "w": "semi", "y": "semi"}
LEN = {"stop": 0.05, "q": 0.03, "affricate": 0.09, "fricative": 0.10, "nasal": 0.07, "liquid": 0.07, "semi": 0.06}


def load_dictionary(bank):
    ents = yaml.safe_load((bank / "dsdur" / "dsdict-en.yaml").read_text(encoding="utf-8"))["entries"]
    return {e["grapheme"].lower(): list(e["phonemes"]) for e in ents}


def phonemes_for(word, dic):
    w = re.sub(r"[^a-z' -]", "", word.lower()).strip("-")
    if w in dic:
        return dic[w]
    import cmudict
    cmu = cmudict.dict()
    out = []
    for part in w.replace("-", " ").split():
        prons = cmu.get(part)
        if not prons:
            raise KeyError(f"no pronunciation for {part!r}; add it to the voicebank's dsdict-en.yaml or here")
        for ph in prons[0]:
            base, stress = re.match(r"([A-Z]+)(\d?)", ph).groups()
            out.append("ax" if base == "AH" and stress == "0" else ARPA.get(base, base.lower()))
    return out


def syllables(ph):
    """Split phonemes into [onset, vowel, coda] syllables around the vowels."""
    idx = [i for i, p in enumerate(ph) if p in VOWELS]
    if not idx:
        return [[ph, None, []]]
    syl = [[[], ph[v], []] for v in idx]
    for n, v in enumerate(idx):
        start = idx[n - 1] + 1 if n else 0
        cons = ph[start:v]
        if n and len(cons) >= 2:  # a cluster between two vowels: the first consonant closes the last syllable
            syl[n - 1][2] = cons[:1]
            cons = cons[1:]
        syl[n][0] = cons
    syl[-1][2] = ph[idx[-1] + 1:]
    return syl


def words_with_notes(mel):
    words, cur, notes, new_line = [], "", [], False
    for start, dur, m, lyr in mel:
        piece = lyr.lstrip("/").strip()
        if not notes:
            new_line = lyr.startswith("/")
        notes.append((start, dur, m))
        if piece.endswith("-"):
            cur += piece[:-1]
            continue
        words.append({"text": JOIN_FIX.get(cur + piece, cur + piece), "notes": notes, "new_line": new_line})
        cur, notes = "", []
    return words


def clen(ps):
    return sum(LEN[KIND[p]] for p in ps)


def assign(words, dic):
    """One entry per syllable: onset, vowel, coda, vowel start, end of its last note."""
    out, line_no = [], 0
    for wi, w in enumerate(words):
        if w["new_line"] and wi:
            line_no += 1
            out[-1]["line_end"] = line_no  # the line that just finished is number line_no (1-based)
        sy = syllables(phonemes_for(w["text"], dic))
        notes = w["notes"]
        while len(sy) > len(notes):  # more syllables than notes: fold the extra one into the previous coda
            extra = sy.pop()
            sy[-1][2] = sy[-1][2] + extra[0] + [extra[1]] + extra[2]
            print(f"  note: {w['text']!r} has more syllables than notes; folded", file=sys.stderr)
        for k, (on, v, co) in enumerate(sy):
            last = notes[-1] if k == len(sy) - 1 else notes[k]
            out.append({"on": list(on), "v": v, "co": list(co), "s": notes[k][0], "e": last[0] + last[1],
                        "line_end": 0})
    return out


BREATH_TRIM = 0.30  # seconds taken off the last note of every second line, for an audible breath
SHORT_TRIM = 0.10  # and off the other lines, for a clean gap without a breath


def build_timeline(syls, total):
    for i, sy in enumerate(syls):
        if sy["line_end"]:
            sy["breath"] = sy["line_end"] % 2 == 0
            want = BREATH_TRIM if sy["breath"] else SHORT_TRIM
            gap = syls[i + 1]["s"] - sy["e"] if i + 1 < len(syls) else want
            sy["e"] -= max(0.0, want - gap)  # a written rest already gives the gap; trim only what is missing
    ev = [("SP", 0.0)]
    for i, sy in enumerate(syls):
        nxt = syls[i + 1] if i + 1 < len(syls) else None
        if i == 0:  # leave room for the first word's opening consonant before the first beat
            sy["s"] = max(sy["s"], min(clen(sy["on"]), 0.45 * max(0.1, sy["e"] - sy["s"])) + 0.03)
        span = max(0.1, sy["e"] - sy["s"])
        on_len = min(clen(sy["on"]), 0.45 * span)
        sc = on_len / clen(sy["on"]) if sy["on"] else 1.0
        t = sy["s"] - on_len
        prev_end = syls[i - 1]["e"] if i else 0.0
        if i == 0 and sy["s"] > 1.0:  # a breath before the first word when an intro comes first
            ev.append(("AP", max(0.05, t - 0.32)))
        if i and (sy["s"] - prev_end > 0.6 or syls[i - 1].get("breath")):  # a breath before a phrase after a rest
            ev.append(("AP", max(prev_end + 0.04, t - 0.24)))
        for p in sy["on"]:
            ev.append((p, t))
            t += LEN[KIND[p]] * sc
        ev.append((sy["v"], sy["s"]))
        connected = nxt is not None and nxt["s"] - sy["e"] < 0.25 and not sy["line_end"]
        co_len = min(clen(sy["co"]), 0.4 * span)
        sc = co_len / clen(sy["co"]) if sy["co"] else 1.0
        if connected:
            end_t = nxt["s"] - min(clen(nxt["on"]), 0.45 * max(0.1, nxt["e"] - nxt["s"]))
        else:
            end_t = sy["e"]
        t = max(end_t - co_len, sy["s"] + 0.08)
        for p in sy["co"]:
            ev.append((p, t))
            t += LEN[KIND[p]] * sc
        if not connected:
            ev.append(("SP", max(end_t, t)))
    clean = [ev[0]]
    for p, t in ev[1:]:
        if t > clean[-1][1] + FT * 0.5:
            clean.append((p, t))
    return clean


def f0_curve(words, n_frames, octave, human=1.0):
    reseed(11)
    notes = [(s, s + d, m) for w in words for s, d, m in w["notes"]]
    t = np.arange(n_frames) * FT
    midi = np.full(n_frames, float(notes[0][2]))
    for s, e, m in notes:
        midi[t >= s] = m
    k = int(0.06 / FT)  # glide between notes
    midi = np.convolve(np.pad(midi, k, mode="edge"), np.ones(2 * k + 1) / (2 * k + 1), "valid")
    cents = np.zeros(n_frames)
    for s, e, m in notes:  # every note sits a few cents off true, the way a voice does
        cents[int(s / FT):int(e / FT)] += rng.normal(0, 5.0 * human)
    for s, e, m in notes:
        a, b = int(s / FT), int(e / FT)
        n = b - a
        if n < 4:
            continue
        age = np.arange(n) * FT
        depth = np.clip((age - 0.45) / 0.7, 0, 1) * 24 * min(1.0, (e - s) / 0.9) * (1 + human * rng.uniform(-0.25, 0.25))
        rate = 5.4 + human * (rng.uniform(-0.5, 0.5) + 0.3 * np.sin(2 * np.pi * 0.35 * age))  # the rate drifts
        phase = 2 * np.pi * np.cumsum(np.full(n, rate) * FT)
        cents[a:b] += depth * np.sin(phase + rng.uniform(0, 6.28))
        sc = min(n, int(0.07 / FT))
        cents[a:a + sc] -= np.linspace(rng.uniform(25, 55) if human else 45, 0, sc)
    drift = np.convolve(rng.standard_normal(n_frames), np.ones(30) / 30, "same") * 6.0
    drift += np.convolve(rng.standard_normal(n_frames), np.ones(5) / 5, "same") * 5.0 * human  # fast tremor
    return (440.0 * 2 ** ((midi + octave - 69) / 12.0 + (cents + drift) / 1200.0)).astype(np.float32)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--octave", type=int, default=0, help="semitones from the written pitch (-12 = an octave lower)")
    ap.add_argument("--speaker", default="fresh")
    ap.add_argument("--steps", type=int, default=100, help="diffusion steps (more is slower and cleaner)")
    ap.add_argument("--consonants", type=float, default=1.3, help="scale consonant lengths (1.0 = the old render)")
    ap.add_argument("--human", type=float, default=1.0, help="pitch imperfection and drifting vibrato (0 = the old render)")
    ap.add_argument("--gender", type=float, default=0.0, help="model gender input, -1..1")
    ap.add_argument("--velocity", type=float, default=1.0, help="model velocity input (consonant speed)")
    ap.add_argument("--only-lines", type=int, default=0, help="test: render only the first N lines")
    ap.add_argument("--out", default="")
    a = ap.parse_args()
    bank = Path(os.environ.get("TIGER_DIR", "."))
    if not (bank / "dsconfig.yaml").exists():
        bank = next(bank.glob("**/dsconfig.yaml")).parent
    for k in LEN:
        LEN[k] *= a.consonants
    dic = load_dictionary(bank)
    phon = (bank / "dsacoustic" / "phonemes.txt").read_text().split()
    pid = {p: i for i, p in enumerate(phon)}
    mid = mido.MidiFile(str(MIDI))
    tempo = next(m.tempo for m in mid.tracks[0] if m.type == "set_tempo")
    mel = read_track(mid.tracks[1], tempo)
    words = words_with_notes(mel)
    starts = [i for i, w in enumerate(words) if mel[sum(len(x["notes"]) for x in words[:i])][3].startswith("/")]
    if a.only_lines:
        words = words[:starts[a.only_lines]]
    end = max(s + d for s, d, _, _ in mel)
    last = words[-1]["notes"][-1]
    total = last[0] + last[1] + 1.2 if a.only_lines else end + 13.0
    syls = assign(words, dic)
    ev = build_timeline(syls, total)
    missing = sorted({p for p, _ in ev if p not in pid})
    assert not missing, f"phonemes the voicebank does not have: {missing}"
    bounds = [int(round(t / FT)) for _, t in ev] + [int(round(total / FT))]
    toks = [pid[p] for p, _ in ev]
    durs = [max(1, bounds[i + 1] - bounds[i]) for i in range(len(ev))]
    n_frames = sum(durs)
    f0 = f0_curve(words, n_frames, a.octave, a.human)
    spk = np.fromfile(bank / "dsacoustic" / f"tiger_{a.speaker}.emb", dtype=np.float32)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = os.cpu_count() or 1
    ac = ort.InferenceSession(str(bank / "dsacoustic" / "tiger_acou.onnx"), opts, providers=["CPUExecutionProvider"])
    voc = ort.InferenceSession(str(bank / "dsvocoder" / "tgm_hifigan.onnx"), opts, providers=["CPUExecutionProvider"])
    depth = 400
    speedup = max(1, depth // a.steps)
    while depth % speedup:
        speedup -= 1
    t0 = time.time()
    mel_out = ac.run(None, {
        "tokens": np.array([toks], dtype=np.int64), "durations": np.array([durs], dtype=np.int64),
        "f0": f0[None], "gender": np.full((1, n_frames), a.gender, np.float32), "velocity": np.full((1, n_frames), a.velocity, np.float32),
        "spk_embed": np.tile(spk, (1, n_frames, 1)), "depth": np.array(depth, dtype=np.int64),
        "speedup": np.array(speedup, dtype=np.int64)})[0]
    print(f"acoustic model: {n_frames} frames, {len(toks)} phonemes, {time.time() - t0:.0f}s")
    t0 = time.time()
    wav = np.concatenate([voc.run(None, {"mel": mel_out[:, i:i + 1500], "f0": f0[None, i:i + 1500]})[0][0]
                          for i in range(0, n_frames, 1500)])
    print(f"vocoder: {len(wav) / SR:.1f}s of audio, {time.time() - t0:.0f}s")
    wav = wav / (np.max(np.abs(wav)) + 1e-9) * 0.9
    out = Path(a.out) if a.out else OUT / "Listen Close vocal stem (DiffSinger).flac"
    sf.write(str(out), wav, SR)
    print("wrote", out.name)
    return 0


if __name__ == "__main__":
    sys.exit(main())
