"""Render the Tuner's closing song, "Listen Close" (gameplay progression v1.7, section 5.7).

Needs: python3, numpy, scipy, mido, ffmpeg (with libmp3lame). Run from the repository root:
    python3 "Arc 2 package/Audio/make_song.py"

Output, in "Arc 2 package/Audio/Closing Song/":
    Listen Close.mp3                  piano, accompaniment and a soft wordless voice (the Tuner, unseen),
                                      then N's hum joining the last held note (N-009)
    Listen Close (instrumental).mp3   the same without any voice, to record or sing over
    Listen Close lyric timing.json    every line and word with its start time, for the on-screen lyrics

The melody, accompaniment and timing are read from Attachments/Listen Close draft.mid, so the song
follows the draft exactly (about 94 seconds with the tail). The lyric lines are checked against the lyrics in v1.7.
The voice is a sung stem when one exists, first choice "Listen Close vocal stem (SoulX).flac" from make_vocal_soulx.py
(SoulX-Singer, run on a GPU), then "Listen Close vocal stem (DiffSinger).flac" from
make_vocal_ds.py (a neural singing-voice model), then "Listen Close vocal stem.flac" from make_vocal.py (a speech
model made to sing). Without either, the voice is wordless ("ooh" and "ah" only).
"""
import bisect
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import mido
import numpy as np
import soundfile as sf
from scipy.io import wavfile

from make_music import MIDI, ROOT, SR, Mix, bandpass, hum, hz, lowpass, pad, piano, reverb, reseed, rng

OUT = Path(__file__).resolve().parent / "Closing Song"
SCRIPT = ROOT / "Arc 2 package" / "Story" / "Musical Memories Arc 2- gameplay progression v1.7.md"
JOIN_FIX = {"stallcloths": "stall-cloths"}  # the one real hyphen in the lyrics

VOWELS = {  # (centre Hz, gain, bandwidth Hz)
    "oo": [(310, 1.0, 90), (870, 0.45, 110), (2250, 0.10, 150)],
    "oh": [(500, 1.0, 100), (900, 0.55, 120), (2400, 0.12, 160)],
    "ah": [(730, 1.0, 110), (1090, 0.6, 130), (2440, 0.18, 170)],
}


def taper(x, seconds=0.15):
    """Fade the very end of a note buffer to zero so no note is cut off with a click."""
    k = min(len(x), int(seconds * SR))
    x = x.copy()
    x[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
    return x


def voice(m, dur, vel=0.5, vowel="oo"):
    """A soft breathy voice: harmonics shaped by vowel formants, light vibrato and breath noise."""
    f = hz(m)
    n = int((dur + 0.4) * SR)
    t = np.arange(n) / SR
    drift = lowpass(rng.standard_normal(n), 3.0, 1)
    drift = drift / (np.max(np.abs(drift)) + 1e-9) * 0.0025
    vib = 0.006 * np.sin(2 * np.pi * 5.3 * t) * np.clip((t - 0.25) / 0.4, 0, 1) + drift
    ph = 2 * np.pi * np.cumsum(f * (1 + vib)) / SR
    out = np.zeros(n)
    for k in range(1, 40):
        fk = k * f
        if fk > 5000:
            break
        shape = sum(g * np.exp(-((fk - c) / bw) ** 2) for c, g, bw in VOWELS[vowel])
        out += (1.0 / k) * (shape + 0.025) * np.sin(k * ph)
    breath = bandpass(rng.standard_normal(n), 1500, 6000) * 0.05
    env = np.clip(t / 0.09, 0, 1) * np.where(t > dur, np.exp(-(t - dur) / 0.22), 1.0)
    return taper((out * 0.55 + breath) * env * vel * 0.4)


def read_track(track, tempo):
    spt = tempo / 1e6 / 480
    t, on, lyr, notes = 0, {}, None, []
    for msg in track:
        t += msg.time
        if msg.type == "lyrics":
            lyr = msg.text
        elif msg.type == "note_on" and msg.velocity > 0:
            on[msg.note] = (t, lyr)
            lyr = None
        elif msg.type in ("note_off", "note_on") and msg.note in on:
            s, w = on.pop(msg.note)
            notes.append((s * spt, (t - s) * spt, msg.note, w))
    return sorted(notes)


def lyric_lines(mel):
    """Group the melody's lyric syllables into lines and words with their start times."""
    lines, words, cur, word, wstart = [], [], None, "", 0.0
    for start, _, _, w in mel:
        new_line = w.startswith("/")
        w = w.lstrip("/")
        if new_line and cur is not None:
            lines.append(cur)
        if new_line or cur is None:
            cur = {"start": round(start, 2), "words": []}
            word = ""
        if not word:
            wstart = start
        piece = w.strip()
        if w.endswith("-"):
            word += piece[:-1]
        else:
            word = JOIN_FIX.get(word + piece, word + piece)
            cur["words"].append({"t": round(wstart, 2), "w": word})
            word = ""
    lines.append(cur)
    return lines


def check_against_script(lines):
    """The generated lines must match the lyric block in v1.7 section 5.7."""
    text = SCRIPT.read_text(encoding="utf-8")
    block = text.split("original lyrics from v4.0:")[1].split("About 94 seconds")[0]
    want = [re.sub(r"[^a-z' -]", "", ln[1:].strip().lower()) for ln in block.splitlines()
            if ln.startswith(">") and ln[1:].strip()]
    got = [re.sub(r"[^a-z' -]", "", " ".join(w["w"] for w in ln["words"]).lower()) for ln in lines]
    assert want == got, f"lyrics differ from v1.7:\n{want}\n{got}"


def brighten(x):
    """Lift the consonant range of the vocal stem (presence and air) so the words carry over the piano."""
    from scipy.signal import butter, sosfilt
    air = butter(2, 4500, "high", fs=SR, output="sos")
    presence = butter(2, [1800, 4200], "band", fs=SR, output="sos")
    return x + 0.7 * sosfilt(air, x) + 0.35 * sosfilt(presence, x)


def build(with_voice):
    mid = mido.MidiFile(str(MIDI))
    tempo = next(m.tempo for m in mid.tracks[0] if m.type == "set_tempo")
    mel = read_track(mid.tracks[1], tempo)
    acc = read_track(mid.tracks[2], tempo)
    lead_notes = read_track(mid.tracks[3], tempo) if len(mid.tracks) > 3 else []  # intro and interlude lead
    line_starts = sorted(s for s, _, _, w in mel if w and w.startswith("/"))

    def sec(t):  # which sung line a moment belongs to: -1 is the intro, an interlude counts as the line before it
        return bisect.bisect_right(line_starts, t + 0.01) - 1

    end = max(s + d for s, d, _, _ in mel)
    total = end + 13.0
    mix = Mix(total)
    reseed(7)
    stem_path = next((q for q in (OUT / "Listen Close vocal stem (eSpeak).flac",
                                  OUT / "Listen Close vocal stem (SoulX).flac",
                                  OUT / "Listen Close vocal stem (DiffSinger).flac",
                                  OUT / "Listen Close vocal stem.flac") if q.exists()),
                     OUT / "Listen Close vocal stem.flac")
    sung = with_voice and stem_path.exists()  # words sung by a vocal script, else the wordless voice below

    starts = [s for s, _, _, _ in mel]
    for i, (s, d, m, w) in enumerate(mel):
        nxt = starts[i + 1] if i + 1 < len(mel) else s + 4.6
        new_phrase = i + 1 < len(mel) and mel[i + 1][3].startswith("/")
        sing = max(d, nxt - s - (0.02 if new_phrase else 0.05))
        if i + 1 == len(mel):
            sing = 5.0
        refrain = 4 <= sec(s) < 8 or sec(s) >= 12
        mix.add(piano(m, min(sing, 3.0), vel=0.72 if refrain else 0.62), s, pan=0.05, gain=0.3 if sung else 0.5)
        if with_voice:
            level = 0.33 if sec(s) < 4 else 0.5 if sec(s) < 8 else 0.45 if sec(s) < 12 else 0.7
            if sung:
                if not refrain:
                    continue
                level *= 0.3  # a soft wordless choir under the sung lead in the refrains
            vowel = "ah" if (m >= 74 and sing > 0.6) else "oh" if refrain else "oo"
            mix.add(voice(m, sing, vel=level, vowel=vowel), s, pan=-0.1)
            if refrain:
                mix.add(voice(m, sing, vel=level * 0.6, vowel=vowel), s + 0.012, pan=0.2)

    for i, (s, d, m, _) in enumerate(acc):
        mix.add(piano(m, 0.9, vel=0.36), s, pan=-0.25, gain=0.95)
    for s, d, m, _ in lead_notes:
        mix.add(piano(m, min(d * 1.3 + 0.4, 2.5), vel=0.62), s, pan=0.1, gain=0.42)
        if sec(s) >= 0:  # the interlude: a wordless voice joins the piano
            mix.add(voice(m, d * 1.2, vel=0.22, vowel="ah"), s, pan=-0.1)
    bars = [acc[i:i + 3] for i in range(0, len(acc), 3)]
    for bar in bars:
        s = bar[0][0]
        refrain = 4 <= sec(s) < 8 or sec(s) >= 12
        root = min(n[2] for n in bar)
        mix.add(piano(root - 12, 2.2, vel=0.42), s, pan=-0.1, gain=0.9)
        for n in bar:
            mix.add(pad(n[2] - 12, 2.25, vel=0.55 if refrain else 0.32), s, pan=0.0, gain=1.6)

    if sung:
        lead, sr_ = sf.read(str(stem_path))
        assert sr_ == SR
        g = (0.85 if "eSpeak" in stem_path.name else 0.7) if any(k in stem_path.name for k in ("eSpeak", "DiffSinger", "SoulX")) else 1.9  # the singing-voice stem is rendered louder
        if "DiffSinger" in stem_path.name:
            lead = brighten(lead)  # the vocoder leaves little above 4 kHz, which is where consonants live
        mix.add(lead, 0.0, pan=-0.02, gain=g)
    last = mel[-1]
    ring_to = last[0] + 5.0
    if with_voice:
        # N answers: a held note joins the last note of the song, then silence (N-009).
        mix.add(taper(hum(69, 3.6, vel=0.30), 0.4), ring_to - 1.4, pan=0.0)
    left, right = reverb(mix, wet=0.22, rt60=2.2)
    st = np.stack([left, right], axis=1)
    quiet = np.where(np.max(np.abs(st), axis=1) > 0.004)[0]
    st = st[: min(len(st), quiet[-1] + int(0.6 * SR))]
    st = st / (np.max(np.abs(st)) + 1e-9) * 0.89
    fo = int(2.5 * SR)
    st[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return st, mel


def encode(st, name, title, tmp):
    wav = Path(tmp) / (name + ".wav")
    wavfile.write(wav, SR, (st * 32767).astype(np.int16))
    out = OUT / (name + ".mp3")
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error", "-i", str(wav),
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", str(SR),
        "-codec:a", "libmp3lame", "-b:a", "192k",
        "-metadata", f"title={title}", "-metadata", "album=Lamplit Market",
        "-metadata", "artist=Musical Memories", str(out)], check=True)
    print("wrote", out.name, f"{len(st) / SR:.1f}s")


def main():
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        st, mel = build(True)
        encode(st, "Listen Close", "Listen Close", tmp)
        st_i, _ = build(False)
        encode(st_i, "Listen Close (instrumental)", "Listen Close (instrumental)", tmp)
    lines = lyric_lines(mel)
    check_against_script(lines)
    end = max(s + d for s, d, _, _ in mel)
    for i, ln in enumerate(lines):
        ln["end"] = lines[i + 1]["start"] if i + 1 < len(lines) else round(end, 2)
        ln["stanza"] = i // 4
        ln["text"] = " ".join(w["w"] for w in ln["words"])
    data = {"title": "Listen Close", "song_ends": round(end, 2), "lines": lines,
            "note": "Times are seconds from the start of the file."}
    (OUT / "Listen Close lyric timing.json").write_text(
        json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("lyrics match v1.7:", len(lines), "lines")


if __name__ == "__main__":
    sys.exit(main())
