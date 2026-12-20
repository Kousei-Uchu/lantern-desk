"""Retime the Listen Close draft melody into the arrangement the song is built from (v1.6, section 5.7).

Reads  Attachments/Listen Close draft.mid  (the working draft, kept as it was)
Writes Attachments/Listen Close arrangement.mid

What changes: the rhythm of some lines, a short rest after lines 4, 8 and 12, and a long held last note with a slowing
last bar and one closing bar. What does not: every pitch, every lyric, the 3/4 bar grid, the start of every line (so
line starts stay at 0, 4.5, 9.0 ... 67.5 s), and the refrain lines 5, 7, 13 and 15, whose rhythm the hums and the
refrain puzzle (A C E E D C B A) are built on.
Run from anywhere:  python3 "Arc 2 package/Audio/make_arrangement.py"
"""
from pathlib import Path

import mido

ROOT = Path(__file__).resolve().parent.parent.parent
SRC = ROOT / "Attachments" / "Listen Close draft.mid"
DST = ROOT / "Attachments" / "Listen Close arrangement.mid"
EIGHTH = 240  # ticks (480 per beat); a line is 12 eighths, two bars of 3/4
LEGATO = 39  # ticks of gap the draft leaves between notes
LINE = 12 * EIGHTH

A = [2, 2, 1, 1, 2, 1, 1, 2]  # the draft's own rhythm
# Each entry is the note lengths for one line, in eighths. Lines 5, 7, 13 and 15 (the refrain) are never changed.
RHYTHM = {
    2: [1, 3, 1, 2, 1, 1, 1, 2],
    4: [1, 2, 1, 1, 1, 1, 1, 2],          # sums to 10: a rest of two eighths follows
    6: [2, 1, 1, 2, 1, 1, 1, 3],
    8: [1, 2, 1, 1, 1, 2, 2],             # sums to 10: rest
    12: [1, 1, 1, 1, 1, 1, 1, 1, 2],      # sums to 10: rest
    14: [2, 1, 1, 2, 1, 1, 1, 3],
    16: [2, 2, 1, 1, 2, 2, None],         # None: the last note is held (see HOLD_SECONDS)
}
REFRAIN_LINES = {5, 7, 13, 15}
HOLD_SECONDS = 4.6  # N's hum joins this note about 3.6 s after it starts, so the two overlap for about a second


def absolute(track):
    t, out = 0, []
    for m in track:
        t += m.time
        out.append((t, m))
    return out


def lines_of(melody_events):
    """Split the melody track's note events into lines (a lyric starting with '/' opens a line)."""
    lines, cur, lyr = [], None, None
    for t, m in melody_events:
        if m.type == "lyrics":
            lyr = m.text
        elif m.type == "note_on" and m.velocity > 0:
            if lyr is not None and lyr.startswith("/"):
                cur = []
                lines.append(cur)
            cur.append({"pitch": m.note, "vel": m.velocity, "lyric": lyr, "t": t})
            lyr = None
    return lines


def main():
    mid = mido.MidiFile(str(SRC))
    tempo = next(m.tempo for m in mid.tracks[0] if m.type == "set_tempo")
    tick = tempo / 1e6 / mid.ticks_per_beat
    lines = lines_of(absolute(mid.tracks[1]))
    assert len(lines) == 16, len(lines)

    events = []  # (tick, order, message)
    for n, notes in enumerate(lines, 1):
        base = (n - 1) * LINE
        assert notes[0]["t"] == base, (n, notes[0]["t"], base)
        lens = RHYTHM.get(n, None if n in (10, 11) else A)  # lines 10 and 11 stay as drafted
        if lens is None:  # lines left exactly as drafted: keep their own onsets and lengths
            starts = [x["t"] for x in notes]
            ends = [nxt - LEGATO for nxt in starts[1:]] + [base + LINE - LEGATO]
        else:
            assert n not in REFRAIN_LINES or lens == A
            assert len(lens) == len(notes), (n, len(lens), len(notes))
            starts, ends, pos = [], [], base
            for k, L in enumerate(lens):
                starts.append(pos)
                if L is None:
                    ends.append(pos + round(HOLD_SECONDS / tick))
                else:
                    ends.append(pos + L * EIGHTH - LEGATO)
                    pos += L * EIGHTH
            if n != 16:
                assert pos <= base + LINE, (n, pos - base)
        for x, s, e in zip(notes, starts, ends):
            if x["lyric"] is not None:
                events.append((s, 0, mido.MetaMessage("lyrics", text=x["lyric"])))
            events.append((s, 1, mido.Message("note_on", note=x["pitch"], velocity=x["vel"], channel=0)))
            events.append((e, 0, mido.Message("note_off", note=x["pitch"], velocity=0, channel=0)))

    mel = mido.MidiTrack()
    for m in mid.tracks[1]:
        if m.type in ("track_name", "program_change"):
            mel.append(m.copy(time=0))
    last = 0
    for t, _, m in sorted(events, key=lambda e: (e[0], e[1])):
        mel.append(m.copy(time=t - last))
        last = t
    mel.append(mido.MetaMessage("end_of_track", time=0))

    # accompaniment: the draft's arpeggio, a slowing last bar, and one soft closing bar under the held note
    acc_src = [(t, m) for t, m in absolute(mid.tracks[2]) if m.type in ("note_on", "note_off")]
    ons = [(t, m) for t, m in acc_src if m.type == "note_on" and m.velocity > 0]
    assert len(ons) == 96
    pitch_vel = [(m.note, m.velocity) for _, m in ons]
    new = [(t, n, v) for (t, _), (n, v) in zip(ons, pitch_vel)]
    bar = 3 * 480
    final = ons[93][0]  # first note of the last drafted bar
    slow = [0, 600, 1260]  # ticks after the bar start: the three notes of that bar spread out
    for k in range(3):
        new[93 + k] = (final + slow[k], new[93 + k][1], new[93 + k][2])
    close = final + bar + 120
    for k, off in enumerate([0, 720, 1560]):
        new.append((close + off, pitch_vel[93 + k][0], max(30, pitch_vel[93 + k][1] - 14)))
    acc = mido.MidiTrack()
    for m in mid.tracks[2]:
        if m.type in ("track_name", "program_change"):
            acc.append(m.copy(time=0))
    ev2 = []
    for t, n, v in new:
        ev2.append((t, 1, mido.Message("note_on", note=n, velocity=v, channel=1)))
        ev2.append((t + 432, 0, mido.Message("note_off", note=n, velocity=0, channel=1)))
    last = 0
    for t, _, m in sorted(ev2, key=lambda e: (e[0], e[1])):
        acc.append(m.copy(time=t - last))
        last = t
    acc.append(mido.MetaMessage("end_of_track", time=0))

    meta = mido.MidiTrack()
    for m in mid.tracks[0]:
        if m.type == "track_name":
            m = m.copy(name="Listen Close (arrangement)")
        if m.type == "copyright":
            m = m.copy(text="Original in-story melody and lyrics, draft retimed for pacing. Not canon.")
        meta.append(m)
    out = mido.MidiFile(ticks_per_beat=mid.ticks_per_beat, type=1)
    out.tracks.extend([meta, mel, acc])
    out.save(str(DST))
    print("wrote", DST.name)


if __name__ == "__main__":
    main()
