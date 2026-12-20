"""Build the chapter 3 radio broadcast (gameplay progression v1.6 section 6.0; Planning: "The radio broadcast").

Needs: python3, numpy, scipy, mido, pillow, matplotlib, ffmpeg. Run from the repository root:
    python3 "Arc 2 package/Audio/make_broadcast.py"             # use voice files if present, else a placeholder
    python3 "Arc 2 package/Audio/make_broadcast.py" --say       # make the voice with macOS `say` first
    python3 "Arc 2 package/Audio/make_broadcast.py" --clean     # no radio filter and quieter static (alternative archive)

Output, in "Arc 2 package/Audio/Broadcast/":
    Broadcast 1 banister.mp3   first version (the green banister line, confirms the Stair)
    Broadcast 2 window.mp3     second version (the window line, confirms the Window Room), a little more worn
    ... spectrogram check.png  the four hidden words as they appear in the finished MP3
If no voice recording is found the files are named "(placeholder voice)" so they cannot be mistaken for final.

The voice: put one recording per line in Broadcast/voice/ named line1, line2, line3, line4a (banister),
line4b (window), line5 (any format ffmpeg reads: .wav .mp3 .m4a .aiff). Or run with --say on a Mac.
The script does not write the voice itself: no text-to-speech engine runs in the build environment.

The hidden line: SECOND BENCH GREEN LIGHT is drawn into the pauses with N's own glyphs (Undergrowth Hand),
one word per pause, so that it shows in the audio's spectrogram. It is added at a level that is faint
to the ear but clear in a spectrogram, and the script measures it in the finished MP3.
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from PIL import Image, ImageDraw
from scipy.io import wavfile
from scipy.signal import butter, istft, sosfilt, stft

from make_music import REFRAIN, ROOT, SR, bandpass, rng
from make_song import voice as sung_voice
from make_sounds import REF_DUR, hum_tune, place, radio_static

HERE = Path(__file__).resolve().parent
OUT = HERE / "Broadcast"
VOICE_DIR = OUT / "voice"
FONT = ROOT / "Arc 2 package" / "Fonts" / "Undergrowth Hand.font.json"

LINES = {
    "line1": "Still there? Good. Keep the lamp lit.",
    "line2": "I made things once. The last one hums.",
    "line3": "There was a name, and I had it a moment ago. It was mine, I think.",
    "line4a": "The stairs had a green banister, so don't let anyone tell you there were no stairs.",
    "line4b": "There was a window that was always lit. I remember because I never had to turn the lamp on.",
    "line5": "It's gone again. Keep the lamp lit.",
}
HIDDEN = ["SECOND", "BENCH", "GREEN", "LIGHT"]  # one word per pause, in order

NFFT, HOP = 2048, 512
BIN = SR / NFFT
FRAME_RATE = SR / HOP
UNIT_S = 0.0165       # seconds per font unit along the time axis
LETTER_ADV = 68       # font units per letter, including spacing
F0, HZ_PER_UNIT = 480.0, 33.0   # font y = 0 is 480 Hz, y = 75 is about 2950 Hz
TOTAL = 360.0

# When things happen (seconds). Every voice line and hidden word sits in its own gap.
SCHEDULE = {
    "line1": 12.0, "word0": 24.0, "line2": 56.0, "hum": 64.0, "word1": 80.0,
    "line3": 124.0, "word2": 138.0, "line4": 194.0, "breath": 210.0, "word3": 222.0, "line5": 296.0,
}


# ---------------------------------------------------------------- glyphs into a spectrogram
def load_font(path):
    d = json.loads(Path(path).read_text(encoding="utf-8"))
    return {g["ch"]: json.loads(g["code"]) for g in d["glyphs"]}


def bez(p0, p1, p2, n=24):
    t = np.linspace(0, 1, n)[:, None]
    return (1 - t) ** 2 * np.array(p0) + 2 * (1 - t) * t * np.array(p1) + t ** 2 * np.array(p2)


def word_seconds(word):
    return len(word) * LETTER_ADV * UNIT_S


def word_mask(word, font, px=6):
    """A (bins, frames) 0..1 mask of the word written in N's glyphs, low frequencies at low bins."""
    n = len(word)
    W, H = n * LETTER_ADV * px, 76 * px
    img = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(img)
    for i, ch in enumerate(word):
        ox = (i * LETTER_ADV + 6) * px
        for st in font[ch]:
            if isinstance(st[0], str):
                pts = bez(st[1], st[2], st[3]) * px
                w = max(st[4] * 1.8, 4.6) * px
                xy = [(ox + x, H - y) for x, y in pts]
                d.line(xy, fill=255, width=int(w), joint="curve")
                r = w / 2
                for x, y in (xy[0], xy[-1]):
                    d.ellipse([x - r, y - r, x + r, y + r], fill=255)
            else:
                (x, y), size = st
                r = max(size * 0.8, 3.6) * px
                d.ellipse([ox + x * px - r, H - y * px - r, ox + x * px + r, H - y * px + r], fill=255)
    frames = int(round(n * LETTER_ADV * UNIT_S * FRAME_RATE))
    b0, b1 = int(F0 / BIN), int((F0 + 76 * HZ_PER_UNIT) / BIN)
    small = np.asarray(img.resize((frames, b1 - b0), Image.BILINEAR), np.float32) / 255.0
    mask = np.zeros((NFFT // 2 + 1, frames), np.float32)
    mask[b0:b1] = small[::-1]
    return mask


def glyph_signal(mask, n0, snr_db):
    """Synthesise the mask into audio: magnitude from the mask, random phase, overlap-add."""
    mag = mask * np.sqrt(n0) * 10 ** (snr_db / 20)
    Z = mag * np.exp(1j * rng.uniform(0, 2 * np.pi, mag.shape))
    pad = np.zeros((Z.shape[0], 4), complex)
    _, x = istft(np.hstack([pad, Z, pad]), fs=SR, nperseg=NFFT, noverlap=NFFT - HOP)
    return x[4 * HOP:]


def noise_power(static):
    _, _, Z = stft(static, fs=SR, nperseg=NFFT, noverlap=NFFT - HOP)
    b0, b1 = int(F0 / BIN), int((F0 + 76 * HZ_PER_UNIT) / BIN)
    return float(np.mean(np.abs(Z[b0:b1]) ** 2))


# ---------------------------------------------------------------- audio helpers
def read_audio(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def trim_and_level(x, rms=0.09):
    keep = np.where(np.abs(x) > 0.01 * np.max(np.abs(x)))[0]
    x = x[keep[0]:keep[-1] + 1]
    return x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * rms


def radio(x, lo=300, hi=3400, drive=1.6):
    y = sosfilt(butter(4, [lo, hi], btype="band", fs=SR, output="sos"), x)
    y = np.tanh(drive * y / (np.max(np.abs(y)) + 1e-9)) * np.max(np.abs(y))
    return y


def find_voice(key):
    for ext in (".wav", ".mp3", ".m4a", ".aiff", ".aif", ".flac", ".ogg"):
        p = VOICE_DIR / (key + ext)
        if p.exists():
            return p
    return None


def say_voice(name, rate):
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    for key, text in LINES.items():
        tmp = VOICE_DIR / (key + ".aiff")
        subprocess.run(["say", "-v", name, "-r", str(rate), "-o", str(tmp), text], check=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), str(VOICE_DIR / (key + ".wav"))], check=True)
        tmp.unlink()
        print("said", key)


def placeholder(text):
    """A wordless murmur at a speaking pace: timing and level only. Not a voice."""
    parts, t = [], 0.0
    for w in text.split():
        d = 0.22 + 0.045 * len(w)
        m = 45 + int(rng.integers(-2, 3))
        parts.append((t, sung_voice(m, d, 0.6, str(rng.choice(["oo", "oh", "ah"])))))
        t += d + 0.13 + (0.35 if w[-1] in ".?,!" else 0.0)
    return place(t + 0.5, parts)


def loud_norm(wav, out, title, tmp, target=-18.0):
    """Two-pass linear loudness normalisation, then MP3."""
    cmd = ["ffmpeg", "-nostats", "-i", str(wav), "-af", f"loudnorm=I={target}:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]
    err = subprocess.run(cmd, capture_output=True, text=True).stderr
    # ffmpeg prints other JSON/stats; take the last JSON object
    start = err.rindex("{")
    dec = json.JSONDecoder()
    m, _ = dec.raw_decode(err[start:])
    af = (f"loudnorm=I={target}:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-af", af, "-ar", str(SR),
                    "-codec:a", "libmp3lame", "-b:a", "128k", "-ac", "1",
                    "-metadata", f"title={title}", "-metadata", "artist=Unknown station",
                    "-metadata", "album=Rain Terraces", str(out)], check=True)


# ---------------------------------------------------------------- the broadcast
def build(version, clips, clean, font, tmp):
    worn = version == 2
    static = radio_static(TOTAL + 2.0, 1.0, seed=11 if worn else 5)
    static = static / np.sqrt(np.mean(static ** 2)) * (0.025 if clean else 0.075 if worn else 0.06)
    static = static[: int(TOTAL * SR)]
    bed = np.zeros_like(static)
    lo, hi = (350, 3200) if worn else (300, 3400)
    filt = (lambda x: x) if clean else (lambda x: radio(x, lo, hi, 1.9 if worn else 1.5))
    n0 = noise_power(static[int(2 * SR):int(10 * SR)])

    events = []  # (name, start, end) for the overlap check

    def put(name, t, x, gain=1.0):
        nonlocal bed
        i = int(t * SR)
        bed[i:i + len(x)] += x[: len(bed) - i] * gain
        events.append((name, t, t + len(x) / SR))

    # tuning in: a slow whistle sweeping down, then the station settles
    n = int(5.5 * SR)
    tt = np.arange(n) / SR
    sweep = np.sin(2 * np.pi * np.cumsum(2400 * np.exp(-tt / 2.2) + 500) / SR) * np.exp(-tt / 2.0) * 0.035
    bed[int(1.0 * SR):int(1.0 * SR) + n] += sweep

    voice_gain = 0.8 if worn else 1.0
    put("line1", SCHEDULE["line1"], filt(clips["line1"]), voice_gain)
    put("line2", SCHEDULE["line2"], filt(clips["line2"]), voice_gain)
    tp, _ = hum_tune(REFRAIN[:5], REF_DUR[:5], 0.75, 0.5)
    hum = place(5.5, [(s, x) for s, x in tp])
    put("hum", SCHEDULE["hum"], filt(hum / (np.sqrt(np.mean(hum ** 2)) + 1e-9) * 0.05))
    put("line3", SCHEDULE["line3"], filt(clips["line3"]), voice_gain)
    put("line4", SCHEDULE["line4"], filt(clips["line4b" if worn else "line4a"]), voice_gain)
    nb = int(1.0 * SR)
    breath = bandpass(rng.standard_normal(nb), 300, 3000) * np.sin(np.pi * np.arange(nb) / nb) ** 2 * 0.05
    put("breath", SCHEDULE["breath"], filt(breath))
    put("line5", SCHEDULE["line5"], filt(clips["line5"]), voice_gain)

    words = []
    for k, w in enumerate(HIDDEN):
        mask = word_mask(w, font)
        sig = glyph_signal(mask, n0, 14.0 if not worn else 15.0)
        t = SCHEDULE[f"word{k}"]
        put(f"word{k}", t, sig)
        words.append((w, t, mask))

    spans = sorted(events, key=lambda e: e[1])
    for (a, s0, e0), (b, s1, e1) in zip(spans, spans[1:]):
        gap = 0.5 if a.startswith("word") and b.startswith("word") else 1.0
        assert e0 + gap <= s1, f"{a} ({s0:.1f}-{e0:.1f}) runs into {b} ({s1:.1f}); move one in SCHEDULE"
    assert spans[-1][2] < TOTAL - 10, "the last event must leave at least 10 s of fading static"

    mix = static + bed
    fo = int(8 * SR)
    mix[-fo:] *= np.linspace(1, 0.0, fo)
    mix[: int(1.0 * SR)] *= np.linspace(0, 1, int(1.0 * SR))
    return mix / np.max(np.abs(mix)) * 0.9, words


def check(mp3, words, png, version):
    x = read_audio(mp3)
    f, t, Z = stft(x, fs=SR, nperseg=NFFT, noverlap=NFFT - HOP)
    mag = 20 * np.log10(np.abs(Z) + 1e-9)
    fig, axs = plt.subplots(len(words), 1, figsize=(10, 2.5 * len(words)))
    contrasts = []
    for ax, (w, t0, mask) in zip(np.atleast_1d(axs), words):
        fr0 = int(t0 * FRAME_RATE)
        fr1 = fr0 + mask.shape[1]
        seg = mag[:, fr0:fr1]
        m = mask[:, : seg.shape[1]]
        on = seg[m > 0.7]
        b0, b1 = int(F0 / BIN), int((F0 + 76 * HZ_PER_UNIT) / BIN)
        off_region = np.zeros_like(m, bool)
        off_region[b0:b1] = True
        off = seg[off_region & (m < 0.05)]
        contrasts.append(float(on.mean() - off.mean()))
        pad = int(1.5 * FRAME_RATE)
        view = mag[:int(3600 / BIN), max(0, fr0 - pad):fr1 + pad]
        ax.imshow(view, origin="lower", aspect="auto", cmap="magma", vmin=np.percentile(view, 20), vmax=np.percentile(view, 99.8),
                  extent=[(max(0, fr0 - pad)) / FRAME_RATE, (fr1 + pad) / FRAME_RATE, 0, 3600])
        ax.set_title(f"{w}  (contrast {contrasts[-1]:.1f} dB)", fontsize=9)
        ax.set_ylabel("Hz")
    plt.tight_layout()
    plt.savefig(png, dpi=80)
    plt.close()
    print(f"  hidden line contrast in the MP3: " + ", ".join(f"{c:.1f} dB" for c in contrasts))
    return contrasts


def main():
    args = sys.argv[1:]
    clean = "--clean" in args
    if "--say" in args:
        name = args[args.index("--say") + 1] if len(args) > args.index("--say") + 1 and not args[args.index("--say") + 1].startswith("-") else "Daniel"
        say_voice(name, 105)
    OUT.mkdir(exist_ok=True)
    VOICE_DIR.mkdir(exist_ok=True)
    font = load_font(FONT)
    clips, real = {}, True
    for key, text in LINES.items():
        p = find_voice(key)
        if p is None:
            real = False
            clips[key] = trim_and_level(placeholder(text))
        else:
            clips[key] = trim_and_level(read_audio(p))
    tag = "" if real else " (placeholder voice)"
    print("voice:", "recorded files" if real else "PLACEHOLDER (no files in Broadcast/voice/)")
    names = {1: "Broadcast 1 banister", 2: "Broadcast 2 window"}
    with tempfile.TemporaryDirectory() as tmp:
        for v in (1, 2):
            mix, words = build(v, clips, clean, font, tmp)
            wav = Path(tmp) / f"b{v}.wav"
            wavfile.write(wav, SR, (mix * 32767).astype(np.int16))
            mp3 = OUT / f"{names[v]}{tag}{' (clean)' if clean else ''}.mp3"
            loud_norm(wav, mp3, names[v], tmp)
            print("wrote", mp3.name, f"{len(mix) / SR:.0f}s")
            check(mp3, words, OUT / f"{names[v]}{tag} spectrogram check.png", v)
    return 0


if __name__ == "__main__":
    sys.exit(main())
