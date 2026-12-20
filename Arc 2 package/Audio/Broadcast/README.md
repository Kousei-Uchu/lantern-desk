# Broadcast

The chapter 3 radio broadcast (v1.6 section 6.0), built by `../make_broadcast.py`. About six minutes: a tired voice across
radio static, a short soft hum, and a hidden line, **SECOND BENCH GREEN LIGHT**, drawn into the pauses with N's own glyphs
(Undergrowth Hand) so it appears in the audio's spectrogram.

| File | What it is |
| --- | --- |
| `Broadcast 1 banister.mp3` | First version: the green banister line (confirms the Stair). Alternates with version 2 on every airing. |
| `Broadcast 2 window.mp3` | Second version: the window line (confirms the Window Room), a little more worn. |
| `... spectrogram check.png` | The four hidden words as they appear in the finished MP3. Open the MP3 in Audacity (spectrogram view) or Sonic Visualiser to see the same. |

Until a voice exists, the files are built with a wordless placeholder murmur and are named `(placeholder voice)`. They are
for testing timing, the static loop and the spectrogram only.

## Getting the real voice in

1. Put six recordings in `voice/` (any format ffmpeg reads), named `line1`, `line2`, `line3`, `line4a` (banister),
   `line4b` (window) and `line5`. The text for each is in `make_broadcast.py` (`LINES`).
2. Or, on a Mac, run `python3 "Arc 2 package/Audio/make_broadcast.py" --say Daniel` to make a stand-in voice with the
   system `say` command (the plan allows a text-to-speech stand-in; this has not been run yet, only the rest of the script has).
3. Run `python3 "Arc 2 package/Audio/make_broadcast.py"`. It refuses to build if a line runs into the next event
   (edit `SCHEDULE` if a recording is long), and it prints how clearly the hidden words stand out in the finished MP3.

## Timeline (seconds)

| Time | What |
| --- | --- |
| 0 to 12 | Static, a tuning whistle sweeping down |
| 12 | "Still there? Good. Keep the lamp lit." |
| 24 | hidden word **1** (SECOND) |
| 56 | "I made things once. The last one hums." |
| 64 | N's hum (first five notes of the tune, soft) |
| 80 | hidden word **2** |
| 124 | "There was a name, and I had it a moment ago. It was mine, I think." |
| 138 | hidden word **3** |
| 194 | the banister line (version 1) or the window line (version 2) |
| 210 | a sound like a breath |
| 222 | hidden word **4** |
| 296 | "It's gone again. Keep the lamp lit." |
| 300 to 360 | Static fading out |

## Decisions still yours

- **Archive version.** The files are the radio-filtered broadcast, which is what plays live. Players decode from the archive,
  so the hidden words are checked in the filtered, encoded file. `--clean` builds an unfiltered alternative if you prefer that.
- **How faint the hidden line is.** It is a faint chirping under the static to the ear. The level is set by `snr_db` in `build()`.
- **Which glyph set.** Undergrowth Hand, the font of N's letter. Change `FONT` if the table players build should come from another.
- Nothing has been listened to. The checks are measurements and the spectrogram image.
