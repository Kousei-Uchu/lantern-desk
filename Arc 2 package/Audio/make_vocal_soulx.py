"""Sing "Listen Close" with SoulX-Singer (open-source, Apache 2.0, https://github.com/Soul-AILab/SoulX-Singer).

SoulX-Singer is a zero-shot singing model: it sings the melody and lyrics in the voice of a short reference recording
(the "prompt"). It needs a GPU, so this is run on your own computer, in SoulX-Singer's own Python environment
(plus: pip install mido cmudict soundfile scipy).

  1. Set up SoulX-Singer as its README says (clone, conda env, the two Hugging Face model downloads).
  2. Prepare a prompt: a clean 5-20 s recording of the singer you want, run through SoulX's preprocess pipeline
     (example/preprocess.sh) to get its metadata json. Use your own voice or a singer who has agreed to it.
     (The repo's example/audio/en_prompt.mp3 and en_prompt.json work as a quick test.)
  3. From the repo root:
       python "Arc 2 package/Audio/make_vocal_soulx.py" --soulx /path/to/SoulX-Singer \
           --prompt-wav /path/prompt.mp3 --prompt-json /path/prompt.json
     This writes the target metadata from Attachments/Listen Close arrangement.mid, runs SoulX-Singer on it, and saves
     "Closing Song/Listen Close vocal stem (SoulX).flac", which make_song.py prefers over the DiffSinger stem.
     Then run make_song.py.
  --prepare-only writes just "Closing Song/soulx_target.json" (no GPU or SoulX needed) so it can be checked or edited
  in SoulX's MIDI editor first.
Useful flags: --pitch-shift N (semitones, if the prompt singer's range does not suit the melody; default 0 with
--auto-shift on), --control melody|score (default score).
"""
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

import mido
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent.parent
MIDI = ROOT / "Attachments" / "Listen Close arrangement.mid"
OUT = Path(__file__).resolve().parent / "Closing Song"
SR = 44100
JOIN_FIX = {"stallcloths": "stall-cloths"}
VOWELS = {"AA", "AE", "AH", "AO", "AW", "AY", "EH", "ER", "EY", "IH", "IY", "OW", "OY", "UH", "UW"}
LEAD = 0.25  # seconds of rest before the first and after the last note of a segment
JOIN_GAP = 0.2  # a gap shorter than this is closed by lengthening the note before it
SPLIT_GAP = 0.75  # a rest at least this long may start a new segment ...
SPLIT_MIN = 12.0  # ... once the current one is at least this many seconds long


def read_melody(path):
    mid = mido.MidiFile(str(path))
    tempo = next(m.tempo for m in mid.tracks[0] if m.type == "set_tempo")
    sec = tempo / 1e6 / mid.ticks_per_beat
    out, t, lyr, on = [], 0, None, {}
    for m in mid.tracks[1]:
        t += m.time
        if m.type == "lyrics":
            lyr = m.text
        elif m.type == "note_on" and m.velocity > 0:
            on[m.note] = (t, lyr)
            lyr = None
        elif m.type in ("note_off", "note_on") and m.note in on:
            s, l = on.pop(m.note)
            out.append((s * sec, (t - s) * sec, m.note, l or ""))
    return sorted(out)


def syllables(phones):
    """[onset, vowel, coda] per syllable, split around the vowels (a cluster between vowels: first consonant ends the last)."""
    idx = [i for i, p in enumerate(phones) if p[:2] in VOWELS]
    if not idx:
        return [[phones, None, []]]
    syl = [[[], phones[v], []] for v in idx]
    for n, v in enumerate(idx):
        cons = phones[(idx[n - 1] + 1 if n else 0):v]
        if n and len(cons) >= 2:
            syl[n - 1][2] = cons[:1]
            cons = cons[1:]
        syl[n][0] = cons
    syl[-1][2] = phones[idx[-1] + 1:]
    return syl


def word_phones(text, cmu):
    text = JOIN_FIX.get(text, text).lower().strip(".,!?;:")
    ph = []
    for part in text.split("-"):
        if part not in cmu:
            raise SystemExit(f"word not in the CMU dictionary: {part!r}")
        ph += cmu[part][0]
    return ph


def build_tokens(mel, cmu):
    """One (start, end, midi, phoneme-token, note_type, text) per note."""
    words, cur, notes, first = [], "", [], True
    for s, d, m, lyr in mel:
        piece = lyr.lstrip("/").strip()
        notes.append((s, s + d, m))
        if piece.endswith("-"):
            cur += piece[:-1]
            continue
        words.append((cur + piece, notes))
        cur, notes = "", []
    toks = []
    for text, notes in words:
        syl = syllables(word_phones(text, cmu))
        while len(syl) > len(notes):  # more syllables than notes: the extra one joins the previous coda
            extra = syl.pop()
            syl[-1][2] = syl[-1][2] + extra[0] + ([extra[1]] if extra[1] else []) + extra[2]
        for k, (s, e, m) in enumerate(notes):
            on, v, co = syl[min(k, len(syl) - 1)]
            tok = "en_" + "-".join(on + ([v] if v else []) + co)
            toks.append((s, e, m, tok, 2 if k < len(syl) else 3, text))
    return toks


def build_segments(toks):
    segs, cur = [], []
    for i, t in enumerate(toks):
        if cur:
            gap = t[0] - cur[-1][1]
            if gap >= SPLIT_GAP and cur[-1][1] - cur[0][0] >= SPLIT_MIN or gap >= 3.0:
                segs.append(cur)
                cur = []
        cur.append(t)
    segs.append(cur)
    meta = []
    for seg in segs:
        t0 = max(0.0, seg[0][0] - LEAD)
        dur, text, ph, pitch, typ = [], [], [], [], []
        pos = t0

        def add(d, tx, p, mp, ty):
            dur.append(d); text.append(tx); ph.append(p); pitch.append(mp); typ.append(ty)

        add(seg[0][0] - t0, "<SP>", "<SP>", 0, 1)
        pos = seg[0][0]
        for k, (s, e, m, tok, ty, tx) in enumerate(seg):
            nxt = seg[k + 1][0] if k + 1 < len(seg) else None
            if nxt is not None and nxt - e < JOIN_GAP:
                e = nxt
            add(round(e - s, 3), tx, tok, m, ty)
            if nxt is not None and nxt > e:
                add(round(nxt - e, 3), "<SP>", "<SP>", 0, 1)
        add(LEAD, "<SP>", "<SP>", 0, 1)
        total = round(sum(dur), 3)
        meta.append({"index": f"vocal_{int(t0 * 1000)}_{int((t0 + total) * 1000)}", "language": "English",
                     "time": [int(round(t0 * 1000)), int(round((t0 + total) * 1000))],
                     "duration": " ".join(f"{d:.3f}" for d in dur), "text": " ".join(text), "phoneme": " ".join(ph),
                     "note_pitch": " ".join(map(str, pitch)), "note_type": " ".join(map(str, typ))})
    return meta


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--soulx", default="", help="path to the SoulX-Singer repo (with pretrained_models downloaded)")
    ap.add_argument("--prompt-wav", default="")
    ap.add_argument("--prompt-json", default="")
    ap.add_argument("--control", default="score", choices=["score", "melody"])
    ap.add_argument("--pitch-shift", type=int, default=0)
    ap.add_argument("--prepare-only", action="store_true")
    ap.add_argument("--phoneset", default="", help="check phonemes against this phone_set.json (default: inside --soulx)")
    a = ap.parse_args()
    import cmudict
    mel = read_melody(MIDI)
    toks = build_tokens(mel, cmudict.dict())
    meta = build_segments(toks)
    phoneset = Path(a.phoneset) if a.phoneset else (Path(a.soulx) / "soulxsinger/utils/phoneme/phone_set.json" if a.soulx else None)
    if phoneset and phoneset.exists():
        known = set(json.load(open(phoneset)))
        bad = sorted({"en_" + p for m in meta for tk in m["phoneme"].split() if tk.startswith("en_")
                      for p in tk[3:].split("-")} - known)
        assert not bad, f"phonemes SoulX does not have: {bad}"
        print("all phonemes are in SoulX's phone set")
    OUT.mkdir(exist_ok=True)
    target = OUT / "soulx_target.json"
    target.write_text(json.dumps(meta, indent=1))
    print(f"wrote {target.name}: {len(toks)} notes in {len(meta)} segments, "
          + ", ".join(f"{m['time'][0] / 1000:.1f}-{m['time'][1] / 1000:.1f}s" for m in meta))
    if a.prepare_only:
        return 0
    if not (a.soulx and a.prompt_wav and a.prompt_json):
        raise SystemExit("need --soulx, --prompt-wav and --prompt-json (or use --prepare-only)")
    sx = Path(a.soulx).resolve()
    save = OUT / "soulx_out"
    env = dict(os.environ, PYTHONPATH=f"{sx}{os.pathsep}{os.environ.get('PYTHONPATH', '')}")
    cmd = [sys.executable, "-m", "cli.inference", "--device", "cuda",
           "--model_path", str(sx / "pretrained_models/SoulX-Singer/model.pt"),
           "--config", str(sx / "soulxsinger/config/soulxsinger.yaml"),
           "--prompt_wav_path", str(Path(a.prompt_wav).resolve()), "--prompt_metadata_path", str(Path(a.prompt_json).resolve()),
           "--target_metadata_path", str(target), "--phoneset_path", str(sx / "soulxsinger/utils/phoneme/phone_set.json"),
           "--save_dir", str(save), "--auto_shift", "--pitch_shift", str(a.pitch_shift), "--control", a.control, "--fp16"]
    subprocess.run(cmd, cwd=sx, env=env, check=True)
    from scipy.signal import resample_poly
    x, sr = sf.read(str(save / "generated.wav"))
    x = resample_poly(x, SR, sr) if sr != SR else x
    total = int((max(s + d for s, d, _, _ in mel) + 13.0) * SR)
    y = np.zeros(total)
    y[:min(total, len(x))] = x[:total]
    y = y / (np.max(np.abs(y)) + 1e-9) * 0.9
    stem = OUT / "Listen Close vocal stem (SoulX).flac"
    sf.write(str(stem), y, SR)
    print("wrote", stem.name, f"({len(y) / SR:.1f}s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
