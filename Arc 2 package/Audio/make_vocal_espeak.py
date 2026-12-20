"""Sing "Listen Close" as a talking machine: eSpeak NG speaks each word, a vocoder (WORLD) puts it on the melody.

eSpeak NG is a classic formant speech synthesiser (the robot voice), tuned for clarity for decades. Each lyric word is
spoken by it, then WORLD keeps its spectral shape (so the word stays as articulate as the speech) and replaces the
pitch with the melody, stretches each vowel across its note(s), and keeps the consonants at speech length, ending on
the beat. A narrow, bit-crushed, hissy "channel" is added on top, so it sounds like an old computer.

  python "Arc 2 package/Audio/make_vocal_espeak.py"     -> Closing Song/Listen Close vocal stem (eSpeak).flac
  python "Arc 2 package/Audio/make_song.py"              mixes it (preferred over the other stems when present)

Needs: pip install espeakng-loader pyworld cmudict mido numpy scipy soundfile
Options: --octave N (default -12, an octave under the piano melody), --grit X (0 clean ... 1 very crunchy, default 0.6),
         --rate WPM (eSpeak speaking rate before it is bent to the melody, default 130), --voice NAME (default en-us)
"""
import argparse
import ctypes as C
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

from make_vocal_soulx import JOIN_FIX, MIDI, OUT, read_melody

FS = 22050
SR = 44100
FP = 5.0  # WORLD frame period, ms
VOWEL_CHARS = set("aeiouAEIOUV@3")
SKIP = set("'%,=-:_ ")


class Speaker:
    class EV(C.Structure):
        _fields_ = [("type", C.c_int), ("uid", C.c_uint), ("text_position", C.c_int), ("length", C.c_int),
                    ("audio_position", C.c_int), ("sample", C.c_int), ("user_data", C.c_void_p), ("id", C.c_char * 8)]

    def __init__(self, voice="en-us", rate=130):
        import espeakng_loader as L
        self.lib = C.CDLL(L.get_library_path())
        sr = self.lib.espeak_Initialize(1, 0, L.get_data_path().encode(), 1)  # retrieval mode + phoneme events
        assert sr == FS, sr
        assert self.lib.espeak_SetVoiceByName(voice.encode()) == 0, voice
        self.lib.espeak_SetParameter(1, rate, 0)  # rate
        self.lib.espeak_SetParameter(4, 0, 0)  # pitch range: flat, the melody replaces it anyway
        CB = C.CFUNCTYPE(C.c_int, C.POINTER(C.c_short), C.c_int, C.POINTER(self.EV))
        self._cb = CB(self._on_audio)
        self.lib.espeak_SetSynthCallback(self._cb)

    def _on_audio(self, wav, n, events):
        if wav and n > 0:
            self.buf.append(np.ctypeslib.as_array(wav, shape=(n,)).astype(np.float64) / 32768.0)
        i = 0
        while events[i].type != 0:
            if events[i].type == 7:
                self.evs.append((events[i].audio_position / 1000.0, events[i].id.split(b"\0")[0].decode(errors="ignore")))
            i += 1
        return 0

    def speak(self, text):
        self.buf, self.evs = [], []
        t = text.encode()
        self.lib.espeak_Synth(t, len(t) + 1, 0, 0, 0, 1, None, None)
        self.lib.espeak_Synchronize()
        x = np.concatenate(self.buf) if self.buf else np.zeros(1)
        ph = []
        for k, (st, name) in enumerate(self.evs):
            en = self.evs[k + 1][0] if k + 1 < len(self.evs) else len(x) / FS
            ph.append((name, st, en))
        return x, ph


def is_vowel(name):
    core = [c for c in name if c not in SKIP and not c.isdigit()]
    return bool(core) and core[0] in VOWEL_CHARS and not name.startswith("_")


def words_with_notes(mel):
    words, cur, notes = [], "", []
    for s, d, m, lyr in mel:
        piece = lyr.lstrip("/").strip()
        notes.append((s, s + d, m))
        if piece.endswith("-"):
            cur += piece[:-1]
            continue
        words.append((cur + piece, notes))
        cur, notes = "", []
    return words


def nuclei_of(ph, total):
    """Vowel spans (start, end) in seconds, merging neighbouring vowel events; and the speech's own start/end."""
    spans = []
    for name, st, en in ph:
        if is_vowel(name):
            if spans and abs(spans[-1][1] - st) < 1e-3:
                spans[-1][1] = en
            else:
                spans.append([st, en])
    voiced = [(st, en) for name, st, en in ph if not name.startswith("_")]
    t0 = voiced[0][0] if voiced else 0.0
    t1 = voiced[-1][1] if voiced else total
    return spans, t0, t1


def assign(spans, notes):
    """Pair vowels with notes: (src start, src end, target start, target end, [notes it covers])."""
    n, k = len(notes), len(spans)
    out = []
    if k == 0:
        return out
    if k >= n:
        for j in range(n - 1):
            out.append((spans[j][0], spans[j][1], notes[j][0], notes[j][1], [notes[j]]))
        out.append((spans[n - 1][0], spans[-1][1], notes[n - 1][0], notes[n - 1][1], [notes[n - 1]]))
    else:
        for j in range(k - 1):
            out.append((spans[j][0], spans[j][1], notes[j][0], notes[j][1], [notes[j]]))
        out.append((spans[k - 1][0], spans[k - 1][1], notes[k - 1][0], notes[-1][1], notes[k - 1:]))
    return out


def build_plan(words, spk):
    plan = []
    for text, notes in words:
        text = JOIN_FIX.get(text, text).replace("-", " ").lower()
        x, ph = spk.speak(text)
        spans, t0, t1 = nuclei_of(ph, len(x) / FS)
        nuc = assign(spans, notes)
        if not nuc:
            continue
        plan.append({"text": text, "x": x, "t0": t0, "t1": t1, "nuc": nuc, "notes": notes,
                     "ton": nuc[0][0] - t0, "tco": t1 - nuc[-1][1]})
    return plan


def layout(plan, cs):
    """Target times for every vowel and for the consonants around it."""
    for i, w in enumerate(plan):
        w["ton"] *= cs
        w["tco"] *= cs
        w["fon"] = 1.0
        w["fco"] = 1.0
    for i, w in enumerate(plan):
        nxt = plan[i + 1] if i + 1 < len(plan) else None
        s_last, e_last = w["nuc"][-1][2], w["nuc"][-1][3]
        if nxt is not None and nxt["nuc"][0][2] - e_last < 0.25:
            c = w["tco"] + nxt["ton"]
            ve = max(s_last + 0.5 * (e_last - s_last), min(e_last, nxt["nuc"][0][2] - c))
            f = min(1.0, (nxt["nuc"][0][2] - ve) / c) if c > 0 else 1.0
            w["ve_last"], w["fco"], nxt["fon"] = ve, f, f
        else:
            ve = max(s_last + 0.5 * (e_last - s_last), e_last - w["tco"])
            w["ve_last"] = ve
            w["fco"] = min(1.0, (e_last - ve) / w["tco"]) if w["tco"] > 0 else 1.0


def knots(w, cs):
    """(target, source) knots mapping the word's audio onto the song, and a list of silent target spans."""
    K = []
    nuc = w["nuc"]
    ton = w["ton"] * w["fon"]
    s0 = nuc[0][2]
    K.append((s0 - ton, w["t0"]))
    gaps = []
    for j, (vs, ve, ts, te, notes) in enumerate(nuc):
        last = j == len(nuc) - 1
        tend = w["ve_last"] if last else te
        if not last:
            cmid = (nuc[j + 1][0] - ve) * cs
            nxt_s = nuc[j + 1][2]
            tend = max(ts + 0.5 * (te - ts), min(te, nxt_s - cmid))
        K.append((ts, vs))
        dur_t, dur_s = tend - ts, ve - vs
        if dur_t > 1.4 * dur_s + 0.05:  # a held vowel: move in, hold the steady middle, move out
            a, r = min(0.14, 0.35 * dur_t), min(0.12, 0.3 * dur_t)
            K += [(ts + a, vs + 0.4 * dur_s), (tend - r, vs + 0.6 * dur_s)]
        K.append((tend, ve))
        if not last:
            nxt_s = nuc[j + 1][2]
            cstart = max(tend, nxt_s - (nuc[j + 1][0] - ve) * cs)
            if cstart > tend + 1e-3:
                gaps.append((tend, cstart))
                K.append((cstart, ve))
            K.append((nxt_s, nuc[j + 1][0]))
    tco = w["tco"] * w["fco"]
    K.append((w["ve_last"] + tco, w["t1"]))
    # make the knots strictly usable
    out = [K[0]]
    for t, s in K[1:]:
        if t > out[-1][0] + 1e-4:
            out.append((t, max(s, out[-1][1])))
    return out, gaps


def render_word(w, octave, cs):
    import pyworld as pw
    x = w["x"].copy()
    f0, t = pw.harvest(x, FS, f0_floor=70, f0_ceil=450, frame_period=FP)
    sp = pw.cheaptrick(x, f0, t, FS)
    ap = pw.d4c(x, f0, t, FS)
    K, gaps = knots(w, cs)
    tg = np.array([k[0] for k in K])
    sc = np.array([k[1] for k in K])
    n_out = int((tg[-1] - tg[0]) / (FP / 1000.0)) + 1
    tt = tg[0] + np.arange(n_out) * FP / 1000.0
    st = np.interp(tt, tg, sc)
    fi = np.clip(st * 1000.0 / FP, 0, len(f0) - 1)
    lo = np.floor(fi).astype(int)
    hi = np.minimum(lo + 1, len(f0) - 1)
    fr = (fi - lo)[:, None]
    sp_t = np.exp((1 - fr) * np.log(sp[lo] + 1e-16) + fr * np.log(sp[hi] + 1e-16))
    ap_t = (1 - fr) * ap[lo] + fr * ap[hi]
    voiced = f0[np.rint(fi).astype(int)] > 0
    pts_t, pts_m = [], []
    for s, e, m in w["notes"]:
        pts_t += [s, e]
        pts_m += [m + octave, m + octave]
    midi = np.interp(tt, pts_t, pts_m)
    f0_t = np.where(voiced, 440.0 * 2 ** ((midi - 69) / 12), 0.0)
    gain = np.ones(n_out)
    for a, b in gaps:
        gain[(tt >= a) & (tt < b)] = 0.0
    sp_t = sp_t * (gain[:, None] ** 2 + 1e-8)
    y = pw.synthesize(np.ascontiguousarray(f0_t), np.ascontiguousarray(sp_t), np.ascontiguousarray(ap_t), FS, FP)
    return tg[0], y


def crunch(x, grit, rng):
    from scipy.signal import butter, sosfilt
    x = sosfilt(butter(4, 7500 - 3000 * grit, "low", fs=FS, output="sos"), x)
    hold = 1 + int(round(2 * grit))
    if hold > 1:
        n = len(x) // hold * hold
        x = np.repeat(x[:n:hold], hold)
    x = np.tanh(x * (1.0 + 2.5 * grit)) / np.tanh(1.0 + 2.5 * grit)
    q = 2 ** (11 - 5 * grit)
    x = np.round(x * q) / q
    return x + rng.standard_normal(len(x)) * 0.012 * grit


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--octave", type=int, default=-12)
    ap.add_argument("--grit", type=float, default=0.6)
    ap.add_argument("--rate", type=int, default=130)
    ap.add_argument("--voice", default="en-us")
    ap.add_argument("--consonants", type=float, default=1.0)
    ap.add_argument("--out", default="")
    a = ap.parse_args()
    mel = read_melody(MIDI)
    words = words_with_notes(mel)
    spk = Speaker(a.voice, a.rate)
    plan = build_plan(words, spk)
    layout(plan, a.consonants)
    total = max(s + d for s, d, _, _ in mel) + 13.0
    buf = np.zeros(int(total * FS) + FS)
    for w in plan:
        t0, y = render_word(w, a.octave, a.consonants)
        y = y / (np.abs(y).max() + 1e-9) * 0.5
        y[:int(0.004 * FS)] *= np.linspace(0, 1, int(0.004 * FS))
        y[-int(0.006 * FS):] *= np.linspace(1, 0, int(0.006 * FS))
        i = max(0, int(round(t0 * FS)))
        buf[i:i + len(y)] += y[: len(buf) - i]
    x = buf[: int(total * FS)]
    x = x / (np.abs(x).max() + 1e-9)
    x = crunch(x * 0.9, a.grit, np.random.default_rng(1961))
    from scipy.signal import resample_poly
    y = resample_poly(x, SR, FS)[: int(total * SR)]
    y = y / (np.abs(y).max() + 1e-9) * 0.9
    out = Path(a.out) if a.out else OUT / "Listen Close vocal stem (eSpeak).flac"
    sf.write(str(out), y, SR)
    print(f"wrote {out.name}: {len(plan)} words, {len(y) / SR:.1f}s")
    return 0


if __name__ == "__main__":
    sys.exit(main())
