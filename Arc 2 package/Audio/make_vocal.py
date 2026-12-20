"""Sing the closing song's lyrics with a local speech model (gameplay progression v1.6, section 5.7).

Needs: python3, numpy, scipy, mido, soundfile, pyworld, kokoro-onnx, plus the two Kokoro model files
(kokoro-v1.0.onnx and voices-v1.0.bin, from github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0).
Run from the repository root:
    KOKORO_DIR=/path/to/model/files python3 "Arc 2 package/Audio/make_vocal.py"
Output: "Arc 2 package/Audio/Closing Song/Listen Close vocal stem.flac" (mono, 44.1 kHz, the sung lead only).
make_song.py mixes that stem into "Listen Close.mp3" when it exists, so the model is only needed to redo the voice.

How it works. The speech model says each lyric word on its own. A vocoder then keeps the voice's
tone and vowel shapes but replaces the pitch with the melody's notes, so each word is sung on the draft MIDI's
notes and timing. Consonants stay short and land just before the beat, the vowel is held for the note's
length, and a little vibrato and a small scoop into each note are added. This is a speech model made to sing, not
a trained singer: it sounds like a synthetic voice, and a real vocal over the instrumental will always be better.
"""
import os
import re
import sys
from pathlib import Path

import mido
import numpy as np
import pyworld as pw
import soundfile as sf
from scipy.signal import resample_poly

from make_music import MIDI, SR, rng
from make_song import OUT, JOIN_FIX, read_track

KSR = 24000
FP = 5.0  # vocoder frame period, ms
VOICE = "af_nicole"
SPEED = 0.8
OCTAVE = -12  # sing an octave below the draft's written pitch: a low, close, alto register


def words_with_notes(mel):
    """Group the melody's lyric syllables into words, each with the notes it is sung on."""
    words, cur, notes = [], "", []
    for start, dur, m, lyr in mel:
        piece = lyr.lstrip("/").strip()
        notes.append((start, dur, m))
        if piece.endswith("-"):
            cur += piece[:-1]
            continue
        word = JOIN_FIX.get(cur + piece, cur + piece)
        words.append({"text": word, "notes": notes})
        cur, notes = "", []
    return words


def say(tts, word):
    text = re.sub(r"[^A-Za-z' -]", "", word).replace("-", " ").lower()
    x, sr = tts.create(text, voice=VOICE, speed=SPEED, lang="en-us")
    assert sr == KSR
    x = np.asarray(x, dtype=np.float64)
    keep = np.where(np.abs(x) > 0.02 * np.max(np.abs(x)))[0]
    return x[max(0, keep[0] - 200): keep[-1] + 200]


def analyse(x):
    f0, t = pw.harvest(x, KSR, f0_floor=70, f0_ceil=450, frame_period=FP)
    f0 = pw.stonemask(x, f0, t, KSR)
    return f0, pw.cheaptrick(x, f0, t, KSR), pw.d4c(x, f0, t, KSR)


def frames(sec):
    return max(1, int(round(sec * 1000 / FP)))


def timemap(nv, parts, lead_out, tail):
    """Source-frame index for each output frame: lead consonants, voiced part (one segment per
    note, vowel held in the middle), tail consonants. Returns (map, note index per frame, lead frames)."""
    out, which = [], []
    # lead: source frames [0, v0) squeezed into lead_out frames
    out += list(np.linspace(0, tail[0], lead_out, endpoint=False)); which += [-1] * lead_out
    v0, v1 = tail[0], tail[1]
    seg = np.linspace(v0, v1, len(parts) + 1)
    for i, nframes in enumerate(parts):
        a, b = seg[i], seg[i + 1]
        edge = min(frames(0.09), nframes // 3)
        mid = max(1, nframes - 2 * edge)
        pre = np.linspace(a, a + 0.3 * (b - a), edge, endpoint=False)
        hold = np.linspace(a + 0.3 * (b - a), a + 0.7 * (b - a), mid, endpoint=False)
        post = np.linspace(a + 0.7 * (b - a), b, nframes - edge - mid, endpoint=False)
        out += list(pre) + list(hold) + list(post); which += [i] * nframes
    out += list(np.linspace(v1, tail[2], tail[3], endpoint=False)); which += [-2] * tail[3]
    return np.array(out), np.array(which)


def sing_word(x, notes, t_vib):
    f0, sp, ap = analyse(x)
    voiced = np.where(f0 > 0)[0]
    v0, v1 = int(voiced[0]), int(voiced[-1]) + 1
    n_src = len(f0)
    lead_nat = v0
    lead_out = min(lead_nat, frames(0.13))
    tail_nat = n_src - v1
    tail_out = min(tail_nat, frames(0.16))
    parts = []
    for i, (s, d, m) in enumerate(notes):
        nxt = notes[i + 1][0] if i + 1 < len(notes) else s + d
        parts.append(frames(max(0.12, (nxt - s) if i + 1 < len(notes) else d * 1.0)))
    idx, which = timemap(v1 - v0, parts, lead_out, (v0, v1, n_src, tail_out))
    idx_i = np.clip(np.round(idx).astype(int), 0, n_src - 1)
    n = len(idx_i)
    target = np.zeros(n)
    for i, (s, d, m) in enumerate(notes):
        target[which == i] = 440.0 * 2 ** ((m + OCTAVE - 69) / 12.0)
    # pitch contour: glide between notes, scoop up into the first note, vibrato on long notes
    cents = np.zeros(n)
    sung = np.where(which >= 0)[0]
    scoop = frames(0.07)
    cents[sung[0]: sung[0] + scoop] -= np.linspace(60, 0, scoop)[: len(cents[sung[0]: sung[0] + scoop])]
    tt = np.arange(n) * FP / 1000.0
    for i in range(len(notes)):
        seg = np.where(which == i)[0]
        age = (np.arange(len(seg)) * FP / 1000.0)
        depth = np.clip((age - 0.3) / 0.5, 0, 1) * 28 * min(1.0, len(seg) * FP / 1000.0 / 0.8)
        cents[seg] += depth * np.sin(2 * np.pi * 5.4 * age + rng.uniform(0, 6.28))
    logf = np.log2(np.where(target > 0, target, np.nan))
    ok = ~np.isnan(logf)
    logf = np.interp(np.arange(n), np.where(ok)[0], logf[ok])
    k = frames(0.045)
    logf = np.convolve(np.pad(logf, k, mode="edge"), np.ones(2 * k + 1) / (2 * k + 1), "valid")
    f0o = 2 ** (logf + cents / 1200.0)
    f0o = np.where(which >= 0, f0o, 0.0)
    f0o = np.where(f0[idx_i] > 0, f0o, np.where(which >= 0, f0o, 0.0))
    spo = sp[idx_i]
    apo = np.clip(ap[idx_i] ** 0.85 + 0.02, 0, 0.999)  # a touch breathier
    y = pw.synthesize(np.ascontiguousarray(f0o), np.ascontiguousarray(spo), np.ascontiguousarray(apo), KSR, FP)
    return y, lead_out * FP / 1000.0


def main():
    from kokoro_onnx import Kokoro
    d = Path(os.environ.get("KOKORO_DIR", "."))
    tts = Kokoro(str(d / "kokoro-v1.0.onnx"), str(d / "voices-v1.0.bin"))
    mid = mido.MidiFile(str(MIDI))
    tempo = next(m.tempo for m in mid.tracks[0] if m.type == "set_tempo")
    mel = read_track(mid.tracks[1], tempo)
    words = words_with_notes(mel)
    end = max(s + dd for s, dd, _, _ in mel)
    stem = np.zeros(int((end + 13.0) * SR))
    for w in words:
        x = say(tts, w["text"])
        y, lead = sing_word(x, w["notes"], 0)
        y = resample_poly(y, 147, 80)
        y *= 0.1 / (np.sqrt(np.mean(y ** 2)) + 1e-9)  # even out the words' loudness
        i = int((w["notes"][0][0] - lead) * SR)
        i = max(i, 0)
        fade = int(0.01 * SR)
        y[:fade] *= np.linspace(0, 1, fade)
        y[-fade:] *= np.linspace(1, 0, fade)
        stem[i:i + len(y)] += y[: len(stem) - i]
        print(f"{w['text']:12s} {w['notes'][0][0]:6.2f}s  {len(w['notes'])} note(s)")
    stem /= np.max(np.abs(stem)) + 1e-9
    sf.write(str(OUT / "Listen Close vocal stem.flac"), stem * 0.9, SR)
    print("wrote the vocal stem", f"{len(stem) / SR:.1f}s")


if __name__ == "__main__":
    sys.exit(main())
