# Game Sounds

Rendered by `../make_sounds.py` (do not edit by hand; re-run the script). FLAC, 44.1 kHz.
Each sound is peak-normalised for its type; the game sets playback volume (the hum, for example, should get quieter each chapter). Loops are marked and start and end cleanly. `manifest.json` has the same table.

| File | Length | Loop | Spec | Use |
| --- | --- | --- | --- | --- |
| N hum N-001.flac | 5.8 s |  | v1.6 3.2 | A held note, then four notes falling, then it stops as if it forgot the rest |
| N hum N-002.flac | 9.6 s |  | v1.6 3.2 | The same tune one note higher, as if starting again to check |
| N hum N-003.flac | 3.7 s |  | v1.6 3.2 | The tune a little faster, then broken off |
| N hum N-004.flac | 6.2 s |  | v1.6 3.2 | Only the first three notes, very soft |
| N hum N-005.flac | 12.1 s |  | v1.6 3.2 | The tune through to the end, the last note held, uncertain |
| N hum N-006.flac | 5.8 s |  | v1.6 3.2 | Four notes, then a small sound that might be a breath |
| N hum ambient 40s.flac | 40.0 s | loop | v1.6 1.6, 3.2 | Chapter 0 ambient: a held note and the tune, then quiet, repeating every 40 s (loops cleanly) |
| N hum chorus slow.flac | 24.3 s |  | v1.6 1.6, 9.1 | Chapter 6: the whole chorus as one soft slow line, the only light in the bunker |
| N hum wrong tune.flac | 11.3 s |  | v1.6 9.6 | A false maker memory: N hums an entirely wrong tune |
| N answers N-009.flac | 3.6 s |  | v1.6 5.7 | A held note, answering, joining the last note of the closing song, then silence |
| N second hum.flac | 9.8 s |  | v1.6 9.10 | The music box tune heard from inside N: the maker reveal |
| Chime.flac | 2.6 s |  | v1.6 1.6 | Soft two-note chime when something in a room changes (chapters 1 to 3 only) |
| Music box key 1.flac | 1.8 s |  | v1.6 6.7 | Music box key 1 |
| Music box key 2.flac | 1.8 s |  | v1.6 6.7 | Music box key 2 |
| Music box key 3.flac | 1.8 s |  | v1.6 6.7 | Music box key 3 |
| Music box key 4.flac | 1.8 s |  | v1.6 6.7 | Music box key 4 |
| Music box key 5.flac | 1.8 s |  | v1.6 6.7 | Music box key 5 |
| Music box key 6.flac | 1.8 s |  | v1.6 6.7 | Music box key 6 |
| Music box wind.flac | 7.5 s |  | v1.6 4.4 | Winding the box: it plays the first notes of Bell's tune and stops before the end |
| Music box tune.flac | 8.7 s |  | v1.6 6.7 | The whole six-note tune on the box (for cutscenes, not the puzzle) |
| Bell hum.flac | 7.7 s |  | v1.6 6.7 | Bell hums the six-note tune: long short long short long longer |
| Trapdoor.flac | 3.4 s |  | v1.6 6.7 | A click beneath the floor, then the hidden trapdoor rises |
| Door unlatch.flac | 1.4 s |  | v1.6 5.6 | The right note order: a sound like a door unlatching, then the shop is there |
| Counter bell.flac | 2.6 s |  | v1.6 5.7 | The bell on the shop counter: a bright, high, soft note |
| Tuning fork.flac | 5.0 s |  | v1.6 5.6 | Striking the tuning fork |
| Hook A.flac | 2.6 s |  | v1.6 5.6 | Hook A, tuned with the fork (A4 B4 C5 D5 E5) |
| Hook B.flac | 2.6 s |  | v1.6 5.6 | Hook B, tuned with the fork (A4 B4 C5 D5 E5) |
| Hook C.flac | 2.6 s |  | v1.6 5.6 | Hook C, tuned with the fork (A4 B4 C5 D5 E5) |
| Hook D.flac | 2.6 s |  | v1.6 5.6 | Hook D, tuned with the fork (A4 B4 C5 D5 E5) |
| Hook E.flac | 2.6 s |  | v1.6 5.6 | Hook E, tuned with the fork (A4 B4 C5 D5 E5) |
| Hook dull.flac | 0.5 s |  | v1.6 5.6 | Untuned: all five hooks ring this same dull note |
| R-45 fork 1.flac | 1.7 s |  | v1.6 9.1 | A single clear note, low. Correct way: left (panned left) |
| R-45 fork 2.flac | 2.4 s |  | v1.6 9.1 | Two notes, rising. Correct way: right (panned right) |
| R-45 fork 3.flac | 3.7 s |  | v1.6 9.1 | A held note. Correct way: straight (centre) |
| R-45 fork 4.flac | 3.2 s |  | v1.6 9.1 | Three notes, falling. Correct way: left (panned left) |
| R-45 fork 5.flac | 2.9 s |  | v1.6 9.1 | A very soft note, almost a hum. Correct way: right (panned right) |
| Radio static loop.flac | 24.0 s | loop | Planning, radio broadcast | Looping radio static for the voice channel and the radio terminal (loops cleanly) |

Not made here: an ambient score (a cut-line item), the radio broadcast (see `make_broadcast.py`), the closing song (`Closing Song/`), Wren's hum (use the N hum with a different pitch if wanted).
