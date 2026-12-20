"""Render the short game sounds listed in the gameplay progression v1.6.

Needs: python3, numpy, scipy, ffmpeg (with FLAC). Run from the repository root:
    python3 "Arc 2 package/Audio/make_sounds.py"
Output, in "Arc 2 package/Audio/Game Sounds/": one .flac per sound, plus manifest.json and README.md
(both rebuilt from the registry at the bottom of this file, so they never drift from the audio).

The six hum phrasings and the answering note are N's (N-001 to N-006, N-009). The hum tune is the
refrain, A C E E D C B A, sung an octave low. The music box and Bell's hum use the six-note tune in
v1.6 section 6.7. Levels are peak-normalised per sound; the game sets the volume (the hum, for
example, gets quieter each chapter).
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from scipy.io import wavfile

from make_music import REFRAIN, SR, bandpass, hum, hz, lowpass, rng
from make_song import taper, voice

OUT = Path(__file__).resolve().parent / "Game Sounds"
HUM_SHIFT = -12  # the hum sits an octave below the written tune
BELL_TUNE = [75, 73, 71, 73, 76, 75]  # D#5 C#5 B4 C#5 E5 D#5 (v1.6 section 6.7)
BOX_KEYS = [71, 73, 75, 76, 78, 80]  # B4 C#5 D#5 E5 F#5 G#5
REF_DUR = [2, 2, 1, 1, 2, 1, 1, 2]  # in eighth-note units, as sung in the draft


# ---------------------------------------------------------------- building blocks
def place(total, parts):
    out = np.zeros(int(total * SR))
    for t, x in parts:
        i = int(t * SR)
        if 0 <= i < len(out):
            x = x[: len(out) - i]
            out[i:i + len(x)] += x
    return out


def pan(x, p):
    a = (p + 1.0) * np.pi / 4.0
    return np.stack([x * np.cos(a), x * np.sin(a)], axis=1)


def fade_end(x, s=0.05):
    return taper(x, s)


def bell(f, dur, vel=0.5, decay=1.6, partials=None):
    partials = partials or ((1, 1.0, 1.0), (2.0, 0.4, 0.6), (2.76, 0.3, 0.45), (5.4, 0.12, 0.25), (8.93, 0.05, 0.12))
    t = np.arange(int(dur * SR)) / SR
    out = sum(a * np.exp(-t / (decay * dm)) * np.sin(2 * np.pi * f * r * t + rng.uniform(0, 6.28))
              for r, a, dm in partials)
    out *= 1 - np.exp(-t / 0.002)
    return fade_end(out * vel * 0.3, 0.08)


def tine(m, dur=1.5, vel=0.6, cents=0.0):
    """A music box tine: bright, quickly fading, with a tiny pluck at the start."""
    f = hz(m, cents)
    t = np.arange(int(dur * SR)) / SR
    out = (np.exp(-t / 0.55) * np.sin(2 * np.pi * f * t)
           + 0.25 * np.exp(-t / 0.22) * np.sin(2 * np.pi * 2 * f * t + 0.6)
           + 0.12 * np.exp(-t / 0.1) * np.sin(2 * np.pi * 5.4 * f * t + 1.1)
           + 0.05 * np.exp(-t / 0.06) * np.sin(2 * np.pi * 8.2 * f * t))
    out += bandpass(rng.standard_normal(len(t)), 3000, 8000) * np.exp(-t / 0.004) * 0.12
    out *= 1 - np.exp(-t / 0.0015)
    return fade_end(lowpass(out, 7000, 1) * vel * 0.4, 0.1)


def click(freq, dur=0.05, vel=0.6, q=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = bandpass(rng.standard_normal(n), freq * 0.6, min(freq * 1.6, 15000)) * np.exp(-t / (dur / 5 * q))
    return x * vel


def ratchet(seconds, rate0=12.0, rate1=24.0):
    parts, t = [], 0.0
    while t < seconds:
        parts.append((t, click(rng.uniform(1800, 3200), 0.04, rng.uniform(0.35, 0.9))))
        t += 1.0 / (rate0 + (rate1 - rate0) * t / seconds)
    return place(seconds + 0.1, parts)


def hnote(m, dur, vel=0.5):
    return taper(hum(m + HUM_SHIFT, dur, vel), 0.1)


def hum_tune(notes, durs, unit, vel=0.45, lift=0, scale=None):
    parts, t = [], 0.0
    for i, (m, d) in enumerate(zip(notes, durs)):
        v = vel * (scale[i] if scale else 1.0)
        parts.append((t, hnote(m + lift, d * unit * 1.05, v)))
        t += d * unit
    return parts, t


def radio_static(seconds, level=1.0, seed=7):
    r = np.random.default_rng(seed)
    n = int(seconds * SR)
    x = bandpass(r.standard_normal(n), 250, 4300)
    slow = lowpass(r.standard_normal(n), 0.7, 1)
    slow = 1 + 0.25 * slow / (np.max(np.abs(slow)) + 1e-9)
    mid = bandpass(r.standard_normal(n), 1700, 2700) * 0.18 * (1 + 0.6 * lowpass(r.standard_normal(n), 2.0, 1) * 20)
    shape = bandpass(r.standard_normal(900), 800, 6000) * np.exp(-np.arange(900) / SR / 0.0012)
    crack = np.zeros(n)
    for i in r.integers(0, n - 900, int(seconds * 7)):
        crack[i:i + 900] += shape * r.uniform(0.3, 1.6)
    out = x * slow * 0.55 + mid * 0.5 + crack * 0.55
    return out / (np.max(np.abs(out)) + 1e-9) * level


def loopable(gen, seconds, fade=2.0):
    """Make a seamless loop of `seconds` from a longer buffer by crossfading the tail into the head."""
    L, X = int(seconds * SR), int(fade * SR)
    assert len(gen) >= L + X
    out = gen[:L].copy()
    th = np.linspace(0, np.pi / 2, X)
    out[:X] = gen[:X] * np.sin(th) + gen[L:L + X] * np.cos(th)
    return out


# ---------------------------------------------------------------- the sounds
def n_hum_1():  # held note, then four notes falling, then it stops as if it forgot the rest
    parts = [(0.0, hnote(76, 1.9, 0.5))]
    t = 2.0
    for m, d in ((74, 0.95), (72, 0.95), (71, 0.95)):
        parts.append((t, hnote(m, d * 1.05, 0.45)))
        t += d
    parts.append((t, taper(hnote(69, 0.4, 0.4), 0.25)))
    return place(t + 1.0, parts)


def n_hum_2():  # the same tune one note higher, as if starting again to check
    parts, t = hum_tune(REFRAIN, REF_DUR, 0.7, 0.4, lift=2, scale=[0.8, 0.9, 1, 1, 0.95, 0.9, 0.9, 0.8])
    return place(t + 1.2, parts)


def n_hum_3():  # a little faster, then broken off
    parts, t = hum_tune(REFRAIN[:5], REF_DUR[:5], 0.4, 0.45)
    parts = parts[:-1] + [(parts[-1][0], taper(hnote(REFRAIN[4], 0.3, 0.4), 0.2))]
    return place(t + 0.5, parts)


def n_hum_4():  # only the first three notes, very soft
    parts, t = hum_tune(REFRAIN[:3], [2, 2, 3], 0.75, 0.16)
    return place(t + 1.0, parts)


def n_hum_5():  # through to the end, and the last note held, uncertain
    parts, t = hum_tune(REFRAIN, REF_DUR, 0.68, 0.45)
    tt = np.arange(int(3.4 * SR)) / SR
    a = hum(69 + HUM_SHIFT, 3.4, 0.4)[: len(tt)]
    b = hum(69 + HUM_SHIFT - 0.35, 3.4, 0.25)[: len(tt)]  # a second layer a little flat: unsure beating
    held = (a + b) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.9 * tt)) * np.linspace(1, 0.25, len(tt))
    parts.append((t - 0.1, taper(held, 0.4)))
    return place(t + 3.9, parts)


def n_hum_6():  # four notes, then a small sound that might be a breath
    parts, t = hum_tune(REFRAIN[:4], REF_DUR[:4], 0.7, 0.4)
    n = int(0.9 * SR)
    tt = np.arange(n) / SR
    breath = bandpass(rng.standard_normal(n), 300, 3200) * np.sin(np.pi * np.clip(tt / 0.9, 0, 1)) ** 2 * 0.1
    parts.append((t + 0.25, breath))
    return place(t + 1.6, parts)


def n_hum_ambient():  # chapter 0 ambient: a held note, the tune, then quiet, every 40 s (loops cleanly)
    parts = [(0.0, hnote(69, 2.8, 0.45))]
    tp, t = hum_tune(REFRAIN, REF_DUR, 0.7, 0.42)
    parts += [(3.6 + s, x) for s, x in tp]
    return place(40.0, parts)


def n_hum_chorus_slow():  # chapter 6: the whole chorus as one soft slow line
    line2 = [72, 74, 76, 76, 77, 76, 74, 76]
    parts, t = hum_tune(REFRAIN + line2, REF_DUR * 2, 0.95, 0.4)
    return place(t + 1.5, parts)


def n_hum_wrong():  # a false maker memory: N hums an entirely wrong tune
    notes = [67, 64, 68, 62, 66, 63, 60, 65]
    seq = notes
    assert all(seq[i:i + 8] != REFRAIN for i in range(len(seq) - 7))
    parts, t = hum_tune(notes, [2, 1, 2, 2, 1, 1, 2, 3], 0.72, 0.42)
    return place(t + 1.2, parts)


def n_answer():  # N-009: a held note, answering, then silence
    n = int(3.6 * SR)
    t = np.arange(n) / SR
    x = hum(69 + HUM_SHIFT, 3.6, 0.45)[:n]
    x = x * (0.35 + 0.65 * np.sin(np.pi * np.clip(t / 3.6, 0, 1)))
    return taper(x, 0.7)


def box_through_throat():
    notes = BELL_TUNE
    durs = [1.0, 0.5, 1.0, 0.5, 1.0, 1.8]
    parts, t = [], 0.0
    for m, d in zip(notes, durs):
        parts.append((t, tine(m - 12, 2.0, 0.55)))
        parts.append((t, hnote(m + 12, d * 1.1, 0.14)))
        t += d * 1.25
    return lowpass(place(t + 2.5, parts), 1300, 2)


def chime():  # a soft two-note chime when something in a room changes
    f1, f2 = 880.0, 1318.5
    return place(2.6, [(0.0, bell(f1, 2.2, 0.5, 0.7)), (0.22, bell(f2, 2.2, 0.45, 0.8))])


def music_box_key(m):
    return lambda: tine(m, 1.8, 0.7)


def music_box_wind():  # chapter 1: wind it once and it plays the first notes, and stops before the end
    r = ratchet(1.4)
    parts = [(0.0, r)]
    t = 1.5
    durs, slow, sag = [1.0, 0.5, 1.0, 0.5], [1.0, 1.08, 1.22, 1.5], [0, -6, -16, -38]
    for m, d, s, c in zip(BELL_TUNE[:4], durs, slow, sag):
        parts.append((t, tine(m, 1.8 if m != BELL_TUNE[3] else 1.0, 0.65, cents=c)))
        t += d * s * 1.15
    parts += [(t + 0.25, click(2400, 0.03, 0.18)), (t + 0.75, click(2000, 0.03, 0.1))]
    return place(t + 2.0, parts)


def music_box_tune():
    parts, t = [], 0.0
    for m, d in zip(BELL_TUNE, [1.0, 0.5, 1.0, 0.5, 1.0, 1.8]):
        parts.append((t, tine(m, 2.2, 0.65)))
        t += d * 1.15
    return place(t + 2.0, parts)


def bell_hum():  # Bell hums the six-note tune (long short long short long longer)
    parts, t = [], 0.0
    for m, d in zip(BELL_TUNE, [1.0, 0.5, 1.0, 0.5, 1.0, 1.8]):
        parts.append((t, voice(m, d * 1.1, 0.5, "oo")))
        t += d * 1.15
    return place(t + 1.0, parts)


def trapdoor():  # a click beneath the floor, then a hidden trapdoor rises through the dust
    n = int(3.4 * SR)
    t = np.arange(n) / SR
    rumble = lowpass(rng.standard_normal(n), 240) * np.clip(t - 0.3, 0, 1) * np.exp(-np.clip(t - 2.4, 0, None) / 0.4)
    scrape = bandpass(rng.standard_normal(n), 350, 1400) * 0.25 * (0.5 + 0.5 * np.sin(2 * np.pi * 3.5 * t)) \
        * np.clip((t - 0.4) / 0.6, 0, 1) * np.exp(-np.clip(t - 2.3, 0, None) / 0.3)
    dust = bandpass(rng.standard_normal(n), 3000, 9000) * 0.05 * np.clip(t - 0.5, 0, 1) * np.exp(-t / 1.6)
    box = place(3.4, [(0.0, click(900, 0.09, 1.0, 1.4)), (0.0, bell(110, 0.5, 0.8, 0.1))])
    return box + rumble * 1.6 + scrape + dust


def latch_clack(vel=1.0):
    """A metal latch bar dropping clear of its keeper: a sharp transient over a few short metallic resonances,
    with a small wooden knock underneath."""
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    x = bandpass(rng.standard_normal(n), 2500, 9000) * np.exp(-t / 0.003) * 0.9
    for f, g, d in ((1850, 0.55, 0.03), (2970, 0.4, 0.022), (4310, 0.3, 0.015), (6200, 0.15, 0.01)):
        x += g * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * np.exp(-t / d)
    x += 0.7 * np.sin(2 * np.pi * 150 * t) * np.exp(-t / 0.018) + lowpass(rng.standard_normal(n), 500) * np.exp(-t / 0.01) * 0.6
    return x * vel * (1 - np.exp(-t / 0.0004))


def door_unlatch():  # the shop is there: a thumb latch lifted, the bar clacking free, a spring tick, the door giving
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    scrape = bandpass(rng.standard_normal(n), 2200, 5200) * np.sin(np.pi * t / 0.12) ** 1.5 * 0.22  # the bar sliding up
    m = int(0.75 * SR)
    u = np.arange(m) / SR
    pulses = np.zeros(m)  # a hinge creak: irregular stick-slip pulses, slowly rising in rate
    p = 0.0
    while p < 0.7:
        pulses[int(p * SR)] = rng.uniform(0.5, 1.0)
        p += 1.0 / (38 + 55 * p / 0.7 + rng.uniform(-6, 6))
    creak = bandpass(np.convolve(pulses, np.exp(-np.arange(300) / 40.0), "same"), 520, 1500)
    creak *= np.sin(np.pi * u / 0.75) ** 2 * 0.5
    thud = np.sin(2 * np.pi * 95 * u[: int(0.12 * SR)]) * np.exp(-u[: int(0.12 * SR)] / 0.03) * 0.5  # the door leaving its frame
    parts = [(0.0, click(3400, 0.012, 0.45)), (0.05, scrape), (0.2, latch_clack(1.0)),
             (0.36, click(2100, 0.02, 0.35)), (0.52, thud), (0.5, creak)]
    return place(1.4, parts)


def counter_bell():  # the bell on the shop counter: a bright, high, soft note
    return bell(1175, 2.6, 0.6, 1.0, ((1, 1.0, 1.0), (2.76, 0.18, 0.5), (5.4, 0.07, 0.3)))


def tuning_fork():
    t = np.arange(int(5.0 * SR)) / SR
    x = np.exp(-t / 1.8) * np.sin(2 * np.pi * 440 * t) + 0.06 * np.exp(-t / 0.15) * np.sin(2 * np.pi * 440 * 6.27 * t)
    return place(5.0, [(0.0, taper(x * 0.5, 0.3)), (0.0, click(2500, 0.025, 0.3))])


def hook(m):
    return lambda: bell(hz(m), 2.6, 0.55, 1.2, ((1, 1.0, 1.0), (2.76, 0.1, 0.4), (5.4, 0.04, 0.25)))


def hook_dull():  # untuned, every hook rings the same dull note
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.09) + lowpass(rng.standard_normal(n), 700) * np.exp(-t / 0.02) * 0.5
    return taper(x * 0.6, 0.1)


def r45(notes, durs, p, vel=0.5, soft=False):
    def build():
        parts, t = [], 0.0
        for f, d in zip(notes, durs):
            n = int((d + 0.3) * SR)
            tt = np.arange(n) / SR
            x = np.sin(2 * np.pi * f * tt) + 0.18 * np.sin(2 * np.pi * 3 * f * tt) + 0.05 * np.sin(2 * np.pi * 5 * f * tt)
            env = np.clip(tt / (0.12 if soft else 0.03), 0, 1) * np.where(tt > d, np.exp(-(tt - d) / 0.12), 1.0)
            parts.append((t, taper(x * env * vel * 0.4, 0.08)))
            t += d + 0.12
        return pan(place(t + 0.6, parts), p)
    return build


def static_loop():
    return loopable(radio_static(24.0 + 2.0), 24.0, 2.0)


# ---------------------------------------------------------------- registry
# (file name, spec reference, builder, peak dBFS, loops, what it is for)
REGISTRY = [
    ("N hum N-001", "v1.6 3.2", n_hum_1, -9, False, "A held note, then four notes falling, then it stops as if it forgot the rest"),
    ("N hum N-002", "v1.6 3.2", n_hum_2, -9, False, "The same tune one note higher, as if starting again to check"),
    ("N hum N-003", "v1.6 3.2", n_hum_3, -9, False, "The tune a little faster, then broken off"),
    ("N hum N-004", "v1.6 3.2", n_hum_4, -9, False, "Only the first three notes, very soft"),
    ("N hum N-005", "v1.6 3.2", n_hum_5, -9, False, "The tune through to the end, the last note held, uncertain"),
    ("N hum N-006", "v1.6 3.2", n_hum_6, -9, False, "Four notes, then a small sound that might be a breath"),
    ("N hum ambient 40s", "v1.6 1.6, 3.2", n_hum_ambient, -12, True, "Chapter 0 ambient: a held note and the tune, then quiet, repeating every 40 s (loops cleanly)"),
    ("N hum chorus slow", "v1.6 1.6, 9.1", n_hum_chorus_slow, -12, False, "Chapter 6: the whole chorus as one soft slow line, the only light in the bunker"),
    ("N hum wrong tune", "v1.6 9.6", n_hum_wrong, -9, False, "A false maker memory: N hums an entirely wrong tune"),
    ("N answers N-009", "v1.6 5.7", n_answer, -9, False, "A held note, answering, joining the last note of the closing song, then silence"),
    ("N second hum", "v1.6 9.10", box_through_throat, -12, False, "The music box tune heard from inside N: the maker reveal"),
    ("Chime", "v1.6 1.6", chime, -10, False, "Soft two-note chime when something in a room changes (chapters 1 to 3 only)"),
    *[(f"Music box key {i + 1}", "v1.6 6.7", music_box_key(m), -6, False, f"Music box key {i + 1}")
      for i, m in enumerate(BOX_KEYS)],
    ("Music box wind", "v1.6 4.4", music_box_wind, -6, False, "Winding the box: it plays the first notes of Bell's tune and stops before the end"),
    ("Music box tune", "v1.6 6.7", music_box_tune, -6, False, "The whole six-note tune on the box (for cutscenes, not the puzzle)"),
    ("Bell hum", "v1.6 6.7", bell_hum, -9, False, "Bell hums the six-note tune: long short long short long longer"),
    ("Trapdoor", "v1.6 6.7", trapdoor, -6, False, "A click beneath the floor, then the hidden trapdoor rises"),
    ("Door unlatch", "v1.6 5.6", door_unlatch, -6, False, "The right note order: a sound like a door unlatching, then the shop is there"),
    ("Counter bell", "v1.6 5.7", counter_bell, -8, False, "The bell on the shop counter: a bright, high, soft note"),
    ("Tuning fork", "v1.6 5.6", tuning_fork, -8, False, "Striking the tuning fork"),
    *[(f"Hook {n}", "v1.6 5.6", hook(m), -8, False, f"Hook {n}, tuned with the fork (A4 B4 C5 D5 E5)")
      for n, m in zip("ABCDE", (69, 71, 72, 74, 76))],
    ("Hook dull", "v1.6 5.6", hook_dull, -8, False, "Untuned: all five hooks ring this same dull note"),
    ("R-45 fork 1", "v1.6 9.1", r45([220], [1.0], -0.8), -8, False, "A single clear note, low. Correct way: left (panned left)"),
    ("R-45 fork 2", "v1.6 9.1", r45([440, 523.25], [0.7, 0.9], 0.8), -8, False, "Two notes, rising. Correct way: right (panned right)"),
    ("R-45 fork 3", "v1.6 9.1", r45([440], [3.0], 0.0), -8, False, "A held note. Correct way: straight (centre)"),
    ("R-45 fork 4", "v1.6 9.1", r45([659.25, 523.25, 440], [0.6, 0.6, 1.0], -0.8), -8, False, "Three notes, falling. Correct way: left (panned left)"),
    ("R-45 fork 5", "v1.6 9.1", r45([220], [2.2], 0.8, 0.22, True), -14, False, "A very soft note, almost a hum. Correct way: right (panned right)"),
    ("Radio static loop", "Planning, radio broadcast", static_loop, -12, True, "Looping radio static for the voice channel and the radio terminal (loops cleanly)"),
]


def encode(name, x, peak_db, tmp):
    peak = np.max(np.abs(x)) + 1e-9
    x = x / peak * 10 ** (peak_db / 20)
    wav = Path(tmp) / (name + ".wav")
    wavfile.write(wav, SR, (x * 32767).astype(np.int16))
    out = OUT / (name + ".flac")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-compression_level", "8", str(out)], check=True)
    return x.shape[1] if x.ndim == 2 else 1, len(x) / SR


def main():
    OUT.mkdir(exist_ok=True)
    manifest = []
    with tempfile.TemporaryDirectory() as tmp:
        for name, ref, build, peak, loops, use in REGISTRY:
            ch, secs = encode(name, build(), peak, tmp)
            manifest.append({"file": name + ".flac", "spec": ref, "seconds": round(secs, 2),
                             "channels": ch, "loop": loops, "peak_dbfs": peak, "use": use})
            print(f"{name:22s} {secs:6.1f}s")
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    rows = "\n".join(f"| {m['file']} | {m['seconds']:.1f} s | {'loop' if m['loop'] else ''} | {m['spec']} | {m['use']} |"
                     for m in manifest)
    (OUT / "README.md").write_text(
        "# Game Sounds\n\nRendered by `../make_sounds.py` (do not edit by hand; re-run the script). FLAC, 44.1 kHz.\n"
        "Each sound is peak-normalised for its type; the game sets playback volume (the hum, for example, should get "
        "quieter each chapter). Loops are marked and start and end cleanly. `manifest.json` has the same table.\n\n"
        "| File | Length | Loop | Spec | Use |\n| --- | --- | --- | --- | --- |\n" + rows + "\n\n"
        "Not made here: an ambient score (a cut-line item), the radio broadcast (see `make_broadcast.py`), "
        "the closing song (`Closing Song/`), Wren's hum (use the N hum with a different pitch if wanted).\n",
        encoding="utf-8")


if __name__ == "__main__":
    sys.exit(main())
