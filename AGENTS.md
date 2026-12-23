# AGENTS.md: Musical Memories Arc 2

**Written:** 19 December 2026. Audio section updated 20 December 2026. Read this first, then `README.md`. It tells an agent (or a new collaborator) what the project is, how this repository and the Botkisser repository fit together, what to build and in what order, and how to check your own work before handing it back.

It deliberately contains **no story spoilers and no puzzle answers**. Those live in the design documents named below. Keep it that way.

---

## 1. The project in one page

**Musical Memories** is an alternate-reality game (ARG) for "The Den", a Discord community. Arc 1 has been played. **Arc 2** is a browser game run as a Discord Activity (the "companion environment"), plus a chain of outside puzzles hidden on other platforms: Discord, YouTube, the Den website, an auto-replying email, and a radio broadcast played in a voice channel. Players find keys outside, spend them inside, and are sent back out to the next pointer.

- **Creator:** the owner of both repositories (GitHub `Kousei-Uchu`), based in Sydney. Solo developer with limited capacity (section 6). The creator can hand build work to other Claude agents, so review and testing are the real limits.
- **Launch:** chapter 0 goes out **Thu 24 Dec 2026, 13:00 UTC** (Fri 25 Dec 00:00 Sydney). Run length is about 5 weeks at a typical pace, 4 to 6 hours of play per player.
- **Shape:** chapters 0 to 6, then one of two vote outcomes (Help Sudalis or Fight) and an ending. `README.md` has the spine.

### Design rules that constrain every decision

- Every outside puzzle must be solvable **without opening the game**.
- Nothing may need one named person online. Timed events run from Botkisser and leave an archive.
- A wrong guess never breaks anything. The game never says whether a memory or solution is "right"; keys only open doors.
- Glyph writing is always an image, never typed text. Page source holds no plaintext answers.
- Players decode things themselves. No fetch quests, no tokens. Prefer puzzles that need knowledge or reasoning.
- Harden against AI solvers: answers must not be recoverable from a page's text, titles, metadata or source alone.
- Difficult material stays non-graphic, at the level set in Arc 1. Forgiveness never requires returning to someone who caused harm.
- Keep player handles and private staff material out of public exports. Ask before adding new real-member in-jokes or naming anyone else.
- Do not reproduce copyrighted lyrics in any puzzle answer or clue.

---

## 2. Which document wins

When documents disagree, follow this order:

1. `Arc 2 package/Story/Musical Memories Arc 2- gameplay progression v1.7.md` is the playable script: rooms, puzzles, dialogue, timings, calendar, and the status of every decision (Appendix F). It wins over v4.0. It has two open questions (OQ-36 and OQ-37); the creator's next answers would produce v1.8. Do not edit it casually.
2. `Arc 2 package/Story/Musical Memories Arc 2- story and progression v4.0.md` is the story outline. It stands where v1.7 is silent.
3. `Arc 2 package/Planning/` (Arc 2 Planning, Open Questions, Outside Puzzle Platform Map, Build Plan) covers production. It cannot overrule 1 or 2 on story or sequence. The Outside Puzzle Platform Map is **accepted** (OQ-10). The Build Plan is a **proposal**.
4. Derived sheets (`Project Data/`, `Characters/`) follow v1.7 first, then v4.0.
5. Historical canon (the ARG synopsis in `Story/History/`) records what players were actually told. Preserve it; flag player-facing conflicts instead of rewriting history.

Items marked **[Draft]** or **[Awaiting OK]** in v1.7 are not settled. **Do not invent answers to open questions.** Ask the creator.

---

## 3. This repository: `Kousei-Uchu/lantern-desk`

A plain folder of files that the "Lantern Desk" web app edits. It holds **design, planning, data and prototypes, not the game server**.

| Path | What it is |
| --- | --- |
| `README.md` | Project index and current spine. |
| `Arc 2 package/Story/` | v1.7 script, v4.0 outline, history, references. |
| `Arc 2 package/Planning/` | Planning, Open Questions (CSV), Build Plan, Outside Puzzle Platform Map, Arc 3 scaffold. |
| `Arc 2 package/Project Data/` | CSV ledgers (puzzles, memories, characters, timeline, companion backlog, and so on). |
| `Arc 2 package/Characters/`, `Fonts/` | Character sheets and the five custom fonts. |
| `Arc 2 package/Prototypes/The Back Door/` | A playable one-file slice (about 200 lines, no external loads) covering most of chapter 1's gameplay. State lives in page variables only. |
| `Arc 2 package/Audio/` | The audio set: music page tracks, closing song, game sounds, radio broadcast, and the scripts that render them (section 5). |
| `Attachments/` | Uploaded files, including `Listen Close draft.mid`, the closing-song draft. |
| `.lantern/` | App bookkeeping. Do not hand-edit. |
| `Desk Source/Apps Script Source/` | Apps Script source copy. Do not hand-edit. |
| `Desk Source/Vercel Port/` | Vercel/web port and local server (`node local-server.cjs`, `LOCAL_MODE=1`). |
| `Archive/` | Superseded material kept for history. Not an authority. |

### Working in this repo

- Edit files freely; the app picks changes up on sync. Renaming **and** editing in one go counts as a new item and breaks links. Rename, then edit separately.
- **Append** CSV rows; do not reorder them (hidden row ids follow order). Keep every row at the header's column count: patch 2.4 fixed rows that split into extra columns.
- Keep certainty labels and source notes on derived sheets.
- Commits are small and numbered, in the style of `git log`: a plain sentence followed by `(patch X.Y)`. Continue the series (the latest at time of writing is 3.3).
- Known index drift: `Arc 2 package/README_FILE_INDEX.md` should list the MIDI under `Attachments/` and the `Audio/` folder. Fix it if you find it stale.

---

## 4. The Botkisser repository: `Kousei-Uchu/Botkisser`

A discord.py moderation and community bot ("The Den Bot", SQLite-backed) that also hosts **the Den Arcade**: Discord Activity games and the Winter Signal ARG, served from Vercel and sharing a store with the bot on a Raspberry Pi. **Arc 2 code is built here**, as another game beside Winter Signal (decided 18 Dec 2026). lantern-desk keeps the design.

### Layout that matters for Arc 2

| Path | Role |
| --- | --- |
| `main.py`, `cogs/*.py` | The bot. `cogs/arcade.py` runs the lobby, `/debrief` and friends. Cogs are auto-loaded from `cogs/`. |
| `utils/arcade/web.py` | The Activity server. `async def route(method, path, body, headers)` handles login (Discord token exchange, user, membership of `ARCADE_SERVER_ID`) and every `/api/*` call. Winter Signal has its own branch: `/winter` serves the page and `/api/winter/*` calls `winter.handle(...)`. It runs as a Vercel function. |
| `utils/arcade/store.py` | Upstash Redis over HTTPS: `cmd(...)`, `load(name)` and `save(name, obj)` (keys `arc:<name>`), `Expiring`, and an async `lock(name)` (`lock:<name>`, 90 s expiry). Shared by Vercel and the Pi. |
| `utils/arcade/winter.py` | Server-side puzzle rules for Winter Signal. The best model for server-held answers: the public page is built with answers stripped, and answers sit in Redis (`arc:winter`). Player state uses `ws:*` keys. |
| `utils/arcade/deploy.py` | `python -m utils.arcade.deploy` stages **only** arcade files (`cogs/arcade.py`, `utils/arcade/*.py`, `games/*.*`, plus the `winter` and `debrief` folders), sets env keys and deploys to Vercel. `--release` only applies release settings. |
| `games/` | HTML/CSS for the daily arcade games. Any `games/<slug>.html` is **listed in the lobby** by `cogs/arcade.py`. |
| `tests/` | Unit tests with a faked Redis. |
| `config.json` | Bot configuration, including `debrief` release settings. |

### Facts to design around

- Every player has a **Discord User ID** (`session["uid"]`), so votes and offers can be counted once per ID.
- **Arc 2 must not become a lobby game by accident.** Serving it as `games/<slug>.html` would list it among the daily games. Follow the Winter Signal pattern instead: its own page route and its own `/api/arc2/*` branch in `route()`. Add any new staged folder to the folder list in `deploy.py`, or it will not ship.
- Use a **distinct key prefix** for Arc 2 (for example `a2:`), never `arc:` or `ws:` names already in use. Use `lock()` for shared tallies (restoration offers, the vote, the lamp relay).
- The bot has **no voice code today** (`grep` finds none). The radio broadcast (chapter 3) is new work on the Pi, and cannot be tested without it. Voice playback needs extra dependencies; check what the Pi has before promising anything.
- Secrets are never committed: `.env`, `winter/source.html` and `data/` are gitignored. Only stage arcade files for Vercel.
- Follow `CONTRIBUTING.md`: Python 3.11+, 4-space indent, 100-character lines, type hints on new functions, no hardcoded guild or channel IDs, no raw `sqlite3` in cogs, constants at the top of the file. Branches are `feat/...`, `fix/...`, `docs/...`.

### Running the tests

From a fresh clone: `pip install aiohttp discord.py python-dotenv pytest`, then `python -m pytest tests -q`.

- `tests/test_winter.py` and `tests/test_winter_routes.py` **cannot run from a clean clone**, because they need the gitignored `winter/source.html`. Ask the creator for it or skip those two with `--ignore`.
- The rest passed on 18 Dec 2026 (32 tests). Treat that as the baseline: do not leave it worse.
- New Arc 2 server logic gets tests in the same style (faked store, no network).

---

## 5. Audio

Everything is rendered from code, so it is reproducible and can be regenerated after a change. Scripts share one set of
instruments (`make_music.py`) and run from the repository root. Needs python3, numpy, scipy, mido, pillow, matplotlib and ffmpeg.

| Folder or script | What it makes |
| --- | --- |
| `make_music.py` | The five music-page tracks (chapter 2 outside puzzle). |
| `make_song.py` | `Closing Song/`: "Listen Close" (sung lead, a faint wordless choir in the refrains, then N's hum joins the last note), an instrumental, and `Listen Close lyric timing.json` for the on-screen lines. |
| `make_arrangement.py` | `Attachments/Listen Close arrangement.mid`, written from `Listen Close draft.mid` (kept as drafted). Song shape: 4-bar intro (piano, the refrain phrase foreshadowed), verse, refrain, 4-bar instrumental interlude, bridge verse, refrain with a held last note and a slowing last bar. Pitches, lyrics and the refrain rhythm are unchanged; line starts are 9.0 s later (first half) and 18.0 s later (second half) than the draft. A fourth MIDI track carries the instrumental lead. Re-render order after changing it: `make_arrangement.py`, `make_music.py`, `make_vocal_ds.py` (needs the voicebank), `make_song.py`. |
| `make_vocal_espeak.py` | `Closing Song/Listen Close vocal stem (eSpeak).flac`: eSpeak NG (a classic robot speech synthesiser) speaks each lyric word, WORLD puts the melody's pitch on it and stretches the vowels over the notes (an octave below the written pitch), then a crunchy channel is added (`--grit`, default 0.6). No voicebank, no GPU: `pip install espeakng-loader pyworld cmudict mido numpy scipy soundfile`. `make_song.py` prefers this stem over the SoulX and DiffSinger stems; delete it to fall back. |
| `make_vocal_soulx.py` | `Closing Song/soulx_target.json` (`--prepare-only`, no GPU) and, with SoulX-Singer set up and a reference prompt recording, `Listen Close vocal stem (SoulX).flac`, which `make_song.py` prefers over the DiffSinger stem. SoulX-Singer is a zero-shot model (Apache 2.0) that sings in the voice of the prompt, so use your own voice or a singer who agreed to it. Run in SoulX's own Python env (`pip install mido cmudict soundfile scipy`). |
| `make_vocal_ds.py` | `Closing Song/Listen Close vocal stem (DiffSinger).flac`: the lyrics sung by DiffSinger with the TIGER DS v102 voicebank (free for non-commercial use, no redistribution: download it, never commit it). Flags: `--steps` (default 100), `--consonants` (1.3), `--human` (1.0; 0 and 1.0 give the old render), `--gender`, `--velocity`. `make_vocal.py` is the older speech-model fallback. |
| `make_sounds.py` | `Game Sounds/`: 37 FLAC files (N's hum phrasings, chime, music box, Bell's hum, hooks, fork, R-45 tones, static loop) plus `manifest.json` and a README. |
| `make_broadcast.py` | `Broadcast/`: both radio broadcasts, with SECOND BENCH GREEN LIGHT drawn into the pauses in N's glyphs. Needs the voice lines (`Broadcast/voice/README.md`). |

### The music page
- **Track 4** is read from `Attachments/Listen Close arrangement.mid` (the draft retimed by `make_arrangement.py`: same pitches, lyrics, line starts and refrain rhythm), so it follows the song's melody exactly, without words. The other four are original, instrumental, in the same key and mood.
- **Constraints (v1.7 section 5.0 and 5.6):** titles and order follow the music page spec; **only track 4** may contain the refrain note order (A C E E D C B A); the script asserts both. If the melody or arrangement changes, re-run it and **retest the note-order puzzle** (OQ-17).
- 192 kbps MP3, about -16 LUFS, tagged.

### The closing song, game sounds and broadcast
- **The closing song** is the draft retimed by `make_arrangement.py` (pitches, lyrics and refrain rhythm unchanged): a 4-bar intro, two verses, refrain, a 4-bar instrumental interlude, two more verses and a held last note, about 94 s with the tail. The lyric lines are checked against v1.7 section 5.7 by the script. The lead voice is the eSpeak stem (a robot voice, deliberately, in the spirit of the first computer-sung songs); the instrumental is for a human singer to replace it. v1.7 records the 94 s length and the robot-voice stand-in.
- **Game sounds** are checked against the spec by measurement (the refrain, the six-note music box tune, key and hook pitches). Each entry in `manifest.json` names the v1.7 section it serves. Loops (`N hum ambient 40s`, `Radio static loop`) start and end cleanly.
- **The broadcast** has no voice yet: no text-to-speech engine runs in the build environment, so the committed build is a placeholder murmur. The hidden words measure about 8 to 9 dB above the static in the finished MP3 and read clearly in the spectrogram. The script stops if a voice line runs into the next event.
- The three-airings-a-day schedule, voice playback and the stop command are Botkisser work, not audio work (section 6).

### Not yet verified
**Nobody has listened to any of it.** All checks are measurements and spectrogram images. The sung-voice and hum timbres are synthesised and may need replacing. The `--say` option for the broadcast voice has not been run (it needs a Mac). Track 3 uses a hum whose last note is cut at about 9% of its level (inaudible under the pads; left alone because the tracks are approved).

## 6. Roadmap

Dates are UTC and come from the draft calendar. Capacity before 24 Dec is at most about 12 hours on a good day. After 24 Dec the creator is also running the game and watching the server, so plan on less, with no fixed number. `Planning/Build Plan.md` is the fuller version; this is the working summary.

| Opens | Chapter | Must be ready |
| --- | --- | --- |
| Thu 24 Dec 13:00 | 0, Arrival | Hub with the Arrival room only. Codeword gateway. Arc 2 keys and prefix in the shared store. The Nyvix post and DMs scheduled. |
| Fri 25 Dec | 1, Ballroom | The Back Door slice ported into the hub. Saved state per player, memory slots, small Soul Flame, page checksums, share codes. |
| Mon 28 Dec | 2, Lamplit Market | Music page and tracks. Memory-file reader tested through Discord compression. Three watermarked images. Three stall puzzles. |
| Fri 1 Jan | 3, Rain Terraces | Botkisser voice playback, static loop, airing scheduler, stop command, chapter 2 flag, broadcast audio, Bell's music box. |
| Fri 8 Jan | 4, Workshop Quarter | Cipher bench, body-part puzzles, restoration session and tally. |
| Sat 16 Jan | 5, Hollow Archive | Archive, Walking Map, lamp relay, Bell's choice. |
| Thu 21 Jan | 6, Bunker | Bunker terminal, 96-hour vote, both endings. |
| Tue 26 Jan | Ending | Ending scene and Fight epilogue layers. |

### Build order (each step depends on the one before)

1. Hub map and codeword gateway.
2. Arc 2 shared state in Botkisser's Redis store, and the `/api/arc2/*` routes.
3. Port the Back Door slice into the hub, then add persistence, memory slots, page checksums and share codes.
4. Soul Flame. The scripted overnight edit already satisfies chapter 1; the general drift engine can be cut.
5. Memory-file reader (test through Discord compression early), then the stall puzzles.
6. Botkisser voice, static loop, airing scheduler, stop command, chapter 2 flag. Start early: it is the biggest unknown.
7. Music box, restoration session and tally, body-part puzzles, cipher bench.
8. Lamp relay, bunker terminal, the vote, Fight epilogue layers.
9. Hint ladder UI, hint ladders, fallback poster. Build the hint UI from chapter 1 on, not at the end.

### Cut line (least damaging first)

Discord Activity wrapper, audio score, shared evidence board and newcomer briefing, the general drift engine (one scripted change per chapter instead), window protections. **Never cut:** hub map, gateway, shared state, journal, memory slots, memory-file reader, stall puzzles, radio player, restoration tally, the vote.

### What can be handed to an agent, and what cannot

- **Agents can do:** hub shell and gateway, porting the slice, saved state, slots, checksums and share codes, puzzle screens, hint UI, drafting hint ladders, the airing scheduler and stop command.
- **Only the creator can do:** anything run on the Pi, final audio and songs, the watermarked images, accounts and posts (Nyvix, the ARG email, DMs), creative calls, and playtests with real players.

---

## 7. How to work

1. Read the relevant v1.7 section **before** building a feature. Build what it says, not what you remember.
2. Prefer the smallest change that satisfies the chapter. Chapter 0 is a letter and one room; do not gold-plate it.
3. Keep answers and story text **server-side**, following `winter.py`. Anything the browser can read, a solver can read.
4. State what you did **not** verify. Say so plainly, for example "not tested on the Pi" or "nobody has listened".
5. If a document is wrong or two documents conflict, report it. Do not quietly work around it.
6. Never put secrets, tokens or player handles in either repo.

---

## 8. Self-evaluation checklist

Run through this before you hand work back. Tick only what you actually checked, and say how.

### A. Understanding
- [ ] I read the v1.7 section for what I built, and the Open Questions rows it touches.
- [ ] Nothing I built depends on an item marked [Draft] or [Awaiting OK] unless I flagged it.
- [ ] I did not invent an answer to an open question.

### B. Design rules (section 1)
- [ ] Each outside puzzle I touched is still solvable without the game.
- [ ] No answer, key or story text is in client-readable source, titles, filenames or metadata.
- [ ] A wrong guess changes nothing and reveals nothing (an `X` at gateways, no "close" feedback).
- [ ] Nothing needs a particular person online; timed events have an archive and a fallback.
- [ ] No fetch quest or token mechanic crept in.
- [ ] Content stays non-graphic, and no copyrighted lyrics appear in clues or answers.

### C. Code (Botkisser)
- [ ] Arc 2 uses its own route branch and key prefix, and does not appear in the daily-games lobby.
- [ ] Shared tallies use `lock()`; one count per Discord User ID.
- [ ] New staged folders are added to `deploy.py`; no secret or gitignored file is staged.
- [ ] `CONTRIBUTING.md` style followed: type hints, 100 columns, no hardcoded IDs.
- [ ] I added tests with a faked store, and `python -m pytest tests -q` passes (excluding the two Winter files that need `winter/source.html`).
- [ ] I tested on a phone-sized screen and with the session expired or missing.

### D. Data and docs (lantern-desk)
- [ ] CSV rows were appended, not reordered, and every row has the header's column count.
- [ ] Certainty labels and source notes survived.
- [ ] `README.md`'s "Updated" line, `README_FILE_INDEX.md` and the Build Plan reflect what changed.
- [ ] The commit is small, with a `(patch X.Y)` suffix continuing the series.

### E. Audio
- [ ] `make_music.py` still runs end to end and its assertions pass.
- [ ] Titles and order match the v1.7 music page, and only track 4 contains the refrain order.
- [ ] Levels are about -16 LUFS with no clipping, and tags are present.
- [ ] If the melody changed, the note-order puzzle was retested, and the closing song, hum and music box files were re-rendered.
- [ ] I listened, or I said that nobody has.

### F. Hand-back
- [ ] My message says what was done, what was **not** verified, and what only the creator can do next.
- [ ] I reported every conflict or document error I could not resolve.
- [ ] I did not overclaim.
