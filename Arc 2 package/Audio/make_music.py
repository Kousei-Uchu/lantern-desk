"""Render the five Lamplit Market music-page tracks (gameplay progression v1.6, section 5.0).

Needs: python3, numpy, scipy, mido, ffmpeg (with libmp3lame).
Run from the repository root:  python3 "Arc 2 package/Audio/make_music.py"
Output: the five .mp3 files next to this script (the masters are rebuilt from scratch each run).

Track 4 is read from Attachments/Listen Close draft.mid, so it follows the draft melody exactly.
The other four are short originals written in code, all in A minor to match the closing tune.
No track other than track 4 contains the refrain order A C E E D C B A; the script checks this.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import mido
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
MIDI = ROOT / "Attachments" / "Listen Close draft.mid"
REFRAIN = [69, 72, 76, 76, 74, 72, 71, 69]
rng = np.random.default_rng(20261224)


def hz(m, cents=0.0):
    return 440.0 * 2 ** ((m - 69 + cents / 100.0) / 12.0)


def lowpass(x, fc, order=2):
    return sosfilt(butter(order, fc, btype="low", fs=SR, output="sos"), x)


def bandpass(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype="band", fs=SR, output="sos"), x)


class Mix:
    def __init__(self, seconds):
        self.n = int(seconds * SR)
        self.L = np.zeros(self.n)
        self.R = np.zeros(self.n)

    def add(self, x, t, pan=0.0, gain=1.0):
        i = int(t * SR)
        if i >= self.n or i < 0:
            return
        x = x[: self.n - i]
        a = (pan + 1.0) * np.pi / 4.0
        self.L[i:i + len(x)] += x * gain * np.cos(a)
        self.R[i:i + len(x)] += x * gain * np.sin(a)


def piano(m, dur, vel=0.7, cents=0.0):
    f = hz(m, cents)
    rel = 0.4
    n = int((dur + rel + 0.1) * SR)
    t = np.arange(n) / SR
    tau0 = float(np.clip(3.4 * (261.6 / f) ** 0.55, 0.6, 5.5))
    out = np.zeros(n)
    for k in range(1, 14):
        fk = k * f * np.sqrt(1 + 0.00025 * k * k)
        if fk > 9500:
            break
        amp = k ** -1.1 * vel ** ((k - 1) * 0.15)
        tau = tau0 / (1 + 0.9 * (k - 1) ** 0.8)
        env = np.exp(-t / tau)
        ph = rng.uniform(0, 2 * np.pi)
        out += amp * env * (np.sin(2 * np.pi * fk * t + ph)
                            + 0.55 * np.sin(2 * np.pi * (fk + 0.35 + 0.05 * k) * t + ph))
    out *= 1 - np.exp(-t / 0.003)
    hammer = lowpass(rng.standard_normal(n), 2500) * np.exp(-t / 0.012)
    out += hammer * 0.03 * vel * (f / 261.6) ** -0.3
    out *= np.where(t > dur, np.exp(-(t - dur) / 0.11), 1.0)
    return out * vel * 0.3


def pluck(m, dur, vel=0.6, cents=0.0):
    f = hz(m, cents)
    n = int((dur + 0.5) * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for k in range(1, 15):
        fk = k * f * np.sqrt(1 + 0.0002 * k * k)
        if fk > 8500:
            break
        tau = (1.5 * (261.6 / f) ** 0.3) / (k ** 0.95)
        out += (1.0 / k) * np.exp(-t / tau) * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6.28))
    out *= 1 - np.exp(-t / 0.002)
    out *= np.where(t > dur, np.exp(-(t - dur) / 0.2), 1.0)
    return out * vel * 0.35


def flute(m, dur, vel=0.6):
    f = hz(m)
    n = int((dur + 0.25) * SR)
    t = np.arange(n) / SR
    vib = 0.0035 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - 0.2) / 0.4, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * (1 + vib)) / SR
    out = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.1 * np.sin(3 * ph) + 0.04 * np.sin(4 * ph)
    breath = bandpass(rng.standard_normal(n), max(300, f * 1.5), min(9000, f * 5)) * 0.06
    env = np.clip(t / 0.07, 0, 1) * np.where(t > dur, np.exp(-(t - dur) / 0.09), 1.0)
    env *= 0.9 + 0.1 * np.sin(2 * np.pi * 0.7 * t)
    return (out + breath) * env * vel * 0.3


def pad(m, dur, vel=0.4):
    f = hz(m)
    n = int((dur + 2.2) * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for c in (-6, 0, 5):
        fc = f * 2 ** (c / 1200.0)
        for k, a in ((1, 1.0), (2, 0.45), (3, 0.25), (4, 0.1)):
            out += a * np.sin(2 * np.pi * k * fc * t + rng.uniform(0, 6.28))
    env = np.clip(t / 1.3, 0, 1) * np.where(t > dur, np.exp(-(t - dur) / 0.8), 1.0)
    env *= 0.92 + 0.08 * np.sin(2 * np.pi * 0.23 * t + rng.uniform(0, 6.28))
    return out * env * vel * 0.1


def hum(m, dur, vel=0.6):
    f = hz(m)
    n = int((dur + 0.4) * SR)
    t = np.arange(n) / SR
    vib = 0.005 * np.sin(2 * np.pi * 5.0 * t) * np.clip((t - 0.3) / 0.5, 0, 1)
    ph0 = 2 * np.pi * np.cumsum(f * (1 + vib)) / SR
    out = np.zeros(n)
    for k in range(1, 25):
        fk = k * f
        if fk > 4000:
            break
        formant = np.exp(-((fk - 420) / 220) ** 2) + 0.5 * np.exp(-((fk - 1050) / 320) ** 2)
        out += (1.0 / k) * (formant + 0.03) * np.sin(k * ph0)
    env = np.clip(t / 0.14, 0, 1) * np.where(t > dur, np.exp(-(t - dur) / 0.2), 1.0)
    return out * env * vel * 0.42


def drum(vel=0.5):
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    f = 62 + 55 * np.exp(-t / 0.045)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16)
    skin = lowpass(rng.standard_normal(n), 900) * np.exp(-t / 0.03) * 0.25
    return (body + skin) * vel * 0.5


def tick(vel=0.3):
    n = int(0.15 * SR)
    t = np.arange(n) / SR
    return bandpass(rng.standard_normal(n), 900, 3200) * np.exp(-t / 0.018) * vel * 0.35


def rain(seconds, level=0.2):
    n = int(seconds * SR)
    chans = []
    for _ in range(2):
        base = bandpass(rng.standard_normal(n), 1200, 9000)
        slow = lowpass(rng.standard_normal(n), 0.8, 1)
        slow = 1 + 0.25 * slow / (np.max(np.abs(slow)) + 1e-9)
        wash = lowpass(rng.standard_normal(n), 420) * 0.7
        x = base * slow * 0.5 + wash
        drops = np.zeros(n)
        for i in rng.integers(0, n - 2000, int(seconds * 14)):
            tt = np.arange(1500) / SR
            fd = rng.uniform(2200, 5200)
            drops[i:i + 1500] += np.sin(2 * np.pi * fd * tt) * np.exp(-tt / 0.012) * rng.uniform(0.1, 0.5)
        chans.append((x + drops * 0.35) * level)
    return chans


def reverb(mix, wet=0.25, rt60=1.8, dark=5200):
    outs = []
    n_ir = int(rt60 * 1.2 * SR)
    t = np.arange(n_ir) / SR
    for dry in (mix.L, mix.R):
        ir = rng.standard_normal(n_ir) * np.exp(-6.91 * t / rt60)
        ir = lowpass(ir, dark, 1)
        ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
        ir /= np.sqrt(np.sum(ir ** 2))
        outs.append(dry + wet * fftconvolve(dry, ir)[: len(dry)] * 3.0)
    return outs


def finish(name, left, right, tail_fade=3.0, head_fade=0.05):
    st = np.stack([left, right], axis=1)
    peak = np.max(np.abs(st)) + 1e-9
    st = st / peak * 0.89
    n = len(st)
    end = n
    quiet = np.where(np.max(np.abs(st), axis=1) > 0.004)[0]
    if len(quiet):
        end = min(n, quiet[-1] + int(0.5 * SR))
    st = st[:end]
    fi = int(head_fade * SR)
    fo = min(int(tail_fade * SR), len(st))
    st[:fi] *= np.linspace(0, 1, fi)[:, None]
    st[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return name, st


def read_midi(path):
    mid = mido.MidiFile(str(path))
    tempo = 500000
    for msg in mid.tracks[0]:
        if msg.type == "set_tempo":
            tempo = msg.tempo
    spt = tempo / 1e6 / mid.ticks_per_beat
    out = []
    for tr in mid.tracks[1:]:
        t, on, notes = 0, {}, []
        for msg in tr:
            t += msg.time
            if msg.type == "note_on" and msg.velocity > 0:
                on[msg.note] = (t, msg.velocity)
            elif msg.type in ("note_off", "note_on") and msg.note in on:
                st, v = on.pop(msg.note)
                notes.append((st * spt, (t - st) * spt, msg.note, v))
        out.append(sorted(notes))
    return out


def contains(seq, sub):
    return any(seq[i:i + len(sub)] == sub for i in range(len(seq) - len(sub) + 1))


CH = {
    "Am": [45, 52, 57, 60, 64], "F": [41, 48, 53, 57, 60], "C": [48, 55, 60, 64, 67],
    "G": [43, 50, 55, 59, 62], "Dm": [50, 57, 62, 65, 69], "E": [40, 47, 52, 56, 59],
}


def track1():
    """Tuning the Dark: lute-like plucks, an A string tuned up from flat, then a steady figure."""
    beat = 60 / 66
    eighth = beat / 2
    mix = Mix(62)
    melody = []
    for i, (c, t) in enumerate(((-38, 0.5), (-22, 2.4), (-9, 4.3), (0, 6.2))):
        mix.add(pluck(57, 1.8, 0.55, c), t, -0.15)
        mix.add(pluck(69, 1.8, 0.28, c), t + 0.02, 0.15)
    mix.add(pad(45, 55, 0.5), 6.0, 0, 0.8)
    mix.add(pad(52, 55, 0.35), 6.0, 0.1, 0.7)
    bars = ["Am", "F", "C", "G", "Am", "F", "Dm", "E", "Am", "F", "E", "Am"]
    pattern = [0, 2, 3, 4, 2, 3, 4, 3]
    vels = [0.62, 0.38, 0.44, 0.5, 0.52, 0.38, 0.44, 0.4]
    start = 8.0
    for b, name in enumerate(bars):
        t0 = start + b * 8 * eighth
        for e, idx in enumerate(pattern):
            if b == len(bars) - 1 and e > 0:
                break
            mix.add(pluck(CH[name][idx], 1.5 if e else 4.0, vels[e]), t0 + e * eighth, -0.2 + 0.05 * idx)
    tune = {
        4: [(0, 76, 4), (4, 74, 2), (6, 72, 2)], 5: [(0, 72, 4), (4, 69, 4)],
        6: [(0, 74, 4), (4, 77, 2), (6, 76, 2)], 7: [(0, 71, 4), (4, 68, 4)],
        8: [(0, 69, 4), (4, 72, 2), (6, 71, 2)], 9: [(0, 69, 6), (6, 67, 2)],
        10: [(0, 71, 4), (4, 68, 4)], 11: [(0, 69, 8)],
    }
    for b, notes in tune.items():
        for pos, m, ln in notes:
            melody.append(m)
            mix.add(pluck(m + 0, ln * eighth * 0.95, 0.5), start + b * 8 * eighth + pos * eighth, 0.25)
    l, r = reverb(mix, 0.24, 1.6)
    return finish("01 Tuning the Dark", l, r, 4.0), melody


def track2():
    """Under the Awning: a waltz in threes. Eight bars, folded three times."""
    beat = 60 / 84
    bar = 3 * beat
    mix = Mix(62)
    chords = ["Am", "Am", "F", "F", "C", "G", "E", "Am"]
    groups = [(76, 74, 72), (74, 72, 71), (72, 69, 72), (69, 72, 69), (79, 76, 72), (74, 71, 67),
              (71, 68, 64), (69,)]
    melody = []
    for cyc in range(3):
        for b in range(8):
            t0 = (cyc * 8 + b) * bar + 0.3
            ch = CH[chords[b]]
            mix.add(pluck(ch[0], 1.4, 0.6), t0, -0.25)
            for k in (1, 2):
                for idx in (2, 3, 4)[: 3]:
                    mix.add(pluck(ch[idx], 0.9, 0.28 + 0.03 * idx), t0 + k * beat + 0.012 * idx, 0.05 * idx)
            g = groups[b]
            for j, m in enumerate(g):
                dur = beat * 0.92 if len(g) == 3 else bar * 0.95
                melody.append(m)
                if cyc == 0:
                    mix.add(flute(m, dur, 0.62), t0 + j * beat, 0.2)
                elif cyc == 1:
                    mix.add(flute(m, dur, 0.5), t0 + j * beat, 0.2)
                    mix.add(piano(m, dur, 0.4), t0 + j * beat, -0.1)
                else:
                    mix.add(pluck(m - 12, dur, 0.5), t0 + j * beat, -0.05)
                    mix.add(piano(m, dur, 0.38), t0 + j * beat, 0.15)
        if cyc == 2:
            mix.add(pad(45, 8, 0.4), cyc * 8 * bar + 0.3, 0, 0.8)
    l, r = reverb(mix, 0.22, 1.5)
    return finish("02 Under the Awning", l, r, 4.0), melody


def track3():
    """Night Market Hum: low drone, a soft hand drum, and a hummed phrase that is said twice."""
    beat = 60 / 72
    bar = 4 * beat
    mix = Mix(66)
    mix.add(pad(45, 58, 0.7), 0.0, 0, 1.0)
    mix.add(pad(52, 56, 0.45), 1.0, -0.1, 0.8)
    mix.add(pad(57, 50, 0.25), 8.0, 0.1, 0.6)
    for b in range(1, 17):
        t0 = b * bar - bar + 0.5
        fade = 1.0 if b < 14 else max(0.0, (17 - b) / 3.0)
        mix.add(drum(0.55 * fade), t0, -0.1)
        mix.add(drum(0.34 * fade), t0 + 2 * beat, -0.1)
        mix.add(tick(0.28 * fade), t0 + beat, 0.2)
        mix.add(tick(0.2 * fade), t0 + 3 * beat, 0.2)
    phrase = [(0, 57, 2), (2, 60, 1), (3, 59, 1), (4, 57, 2), (6, 52, 2)]
    melody = []
    for first_bar in (2, 4, 8, 10):
        for pos, m, ln in phrase:
            t = 0.5 + first_bar * bar + pos * beat
            melody.append(m)
            mix.add(hum(m, ln * beat * 0.95, 0.7), t, -0.05)
            if first_bar >= 8:
                mix.add(hum(m + 7, ln * beat * 0.95, 0.32), t, 0.2)
    for b, m in ((6, 76), (7, 71), (13, 69)):
        mix.add(pluck(m, 2.0, 0.34), 0.5 + b * bar + beat, 0.3)
    l, r = reverb(mix, 0.2, 1.4)
    return finish("03 Night Market Hum", l, r, 5.0), melody


def track5():
    """Rain on Empty Stalls: rain, sparse piano, and an ending left open."""
    beat = 60 / 54
    bar = 3 * beat
    mix = Mix(72)
    rl, rr = rain(72, 0.28)
    swell = np.clip(np.arange(mix.n) / SR / 5.0, 0, 1) * np.clip((72 - np.arange(mix.n) / SR) / 8.0, 0, 1)
    mix.L += rl * swell
    mix.R += rr * swell
    plan = [
        ("Am", [(0, 76, 2), (2, 72, 1)]), ("F", [(0, 69, 2), (2, 72, 1)]),
        ("C", [(0, 67, 2), (2, 64, 1)]), ("E", [(0, 71, 2), (2, 68, 1)]),
        ("Am", [(0, 72, 2), (2, 69, 1)]), ("F", [(0, 77, 2), (2, 76, 1)]),
        ("Dm", [(0, 74, 2), (2, 69, 1)]), ("E", [(0, 71, 2), (2, 68, 1)]),
        ("Am", [(0, 69, 3)]), ("F", [(0, 65, 3)]), ("C", [(0, 64, 3)]),
        ("E", [(0, 71, 3)]),
    ]
    melody = []
    for b, (name, notes) in enumerate(plan):
        t0 = 3.0 + b * bar
        ch = CH[name]
        mix.add(piano(ch[0], 2.8, 0.38), t0, -0.2)
        mix.add(piano(ch[2], 2.6, 0.26), t0 + 0.04, -0.05)
        mix.add(pad(ch[1], bar * 1.1, 0.35), t0, 0, 0.5)
        for pos, m, ln in notes:
            melody.append(m)
            mix.add(piano(m + 0, ln * beat * 1.1, 0.5), t0 + pos * beat, 0.2)
    mix.add(pad(52, 8, 0.5), 3.0 + len(plan) * bar, 0, 0.7)
    mix.add(pad(59, 8, 0.35), 3.0 + len(plan) * bar, 0.1, 0.6)
    l, r = reverb(mix, 0.3, 2.2)
    return finish("05 Rain on Empty Stalls", l, r, 6.0), melody


def track4():
    """Echo at Closing Time: the closing tune from the MIDI draft, on a piano, without words."""
    melody_notes, accomp = read_midi(MIDI)[:2]
    last = max(s + d for s, d, _, _ in melody_notes)
    mix = Mix(last + 9)
    seq = [m for _, _, m, _ in melody_notes]
    for s, d, m, v in melody_notes:
        j = rng.uniform(-0.006, 0.006)
        mix.add(piano(m, max(0.2, d * 1.12), 0.5 + 0.3 * (v / 127.0)), max(0, s + j), 0.08, 1.0)
    for s, d, m, v in accomp:
        mix.add(piano(m, max(0.2, d * 1.4), 0.32 + 0.12 * (v / 127.0)), s, -0.12, 0.62)
    l, r = reverb(mix, 0.32, 2.0)
    return finish("04 Echo at Closing Time", l, r, 5.0), seq


TITLES = {
    "01 Tuning the Dark": "Tuning the Dark", "02 Under the Awning": "Under the Awning",
    "03 Night Market Hum": "Night Market Hum", "04 Echo at Closing Time": "Echo at Closing Time",
    "05 Rain on Empty Stalls": "Rain on Empty Stalls",
}


def main():
    builders = [track1, track2, track3, track4, track5]
    with tempfile.TemporaryDirectory() as tmp:
        for build in builders:
            (name, st), seq = build()
            if name.startswith("04"):
                assert contains(seq, REFRAIN), "track 4 lost the refrain"
                print(name, "refrain count:", sum(
                    seq[i:i + 8] == REFRAIN for i in range(len(seq) - 7)))
            else:
                assert not contains(seq, REFRAIN), f"{name} contains the refrain order"
            wav = Path(tmp) / f"{name}.wav"
            wavfile.write(wav, SR, (st * 32767).astype(np.int16))
            num, title = name[:2], TITLES[name]
            out = HERE / f"{name}.mp3"
            subprocess.run([
                "ffmpeg", "-y", "-loglevel", "error", "-i", str(wav),
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=9",
                "-ar", str(SR), "-codec:a", "libmp3lame", "-b:a", "192k",
                "-metadata", f"title={title}", "-metadata", f"track={int(num)}/5",
                "-metadata", "album=Lamplit Market",
                "-metadata", "artist=Musical Memories",
                str(out)], check=True)
            print("wrote", out.name, f"{len(st) / SR:.1f}s")


if __name__ == "__main__":
    sys.exit(main())
