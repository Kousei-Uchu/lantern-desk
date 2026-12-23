# Musical Memories Arc 2: The Long Way Home — playable demo

A **new, standalone file** in this folder:
`musical_memories_arc2_full_demo.html`.

Open it directly in any modern browser. It is one HTML file with no build step
and no server. Visuals are generated in the page (pixel canvas). Audio uses
local repo audio files from `Arc 2 package/Audio/` when present (ambience,
chime/door sounds, broadcast, and closing song) and falls back to WebAudio
tones if a file is missing.

## What it is

A complete, start-to-finish slice of the Arc 2 spine, in the spirit of the two
earlier prototypes:

- `Archive/Prototypes/Musical_Memories_Arc_2_demo_1_.html` (all seven phases,
  one continuous world)
- `Arc 2 package/Prototypes/The Back Door/musical_memories_arc2_back_door.html`
  (the journal-edit mechanic)

It walks a single player from Arrival through all six chapters to the bunker
vote and both endings. An objective line at the top of the screen hints at the
current step, and `? Stuck` opens a three-step ladder.

There is also a **guided self-playing demo**. Use `Watch: Fight path` or
`Watch: Help path` on the title card, or the `Watch: Fight` / `Watch: Help`
buttons under the game. The page walks itself, performs the same interactions a
player would, skips the long waits, and shows a caption explaining what a
player is doing and why. `Stop demo` hands control back at any time. This was
added because the normal objectives made the demo look oddly easy: the guided
run shows the work behind each step while the objectives now point at clues
rather than spell out every answer.

## Structural alignment (patch 3.29, v1.6)

This pass realigns the prototype's gameplay structure to `Musical Memories Arc 2- gameplay progression v1.6.md` (the playable authority). It is still a compressed, no-server prototype with simulated shared/outside behaviour.

- **Ch0:** letter -> ALLEY door codeword -> alley chalk lamps first page -> simulated share opens Ballroom (v1.6 §3.1-3.4).
- **Ch1:** lamp/chair/clock/radio/plant anomalies, simulated 2-player panel/24h gate, overnight edit, Bell keeps/compare page (v1.6 §4.2-4.7).
- **Ch2:** Sorrel + tuning fork + 5-hook note-order puzzle (A C E E D C B A) reopens shop (v1.6 §5.5-5.7); 3 memory files are simulated outside finds; stall puzzles use v1.6 answers (Mox WICK, Ines TIE, Difty SALT THE WATER THEN SALT); gate = shop open + 3 stalls solved (v1.6 §5.8-5.10). Non-v1.6 planter/scrap/kit/Sprocket mechanics removed.
- **Ch3:** radio broadcast (3 airings/day 05:00/13:00/21:00 UTC, 2 alternating versions, archived; OQ-34/35 decision noted) gives hidden line `SECOND BENCH GREEN LIGHT`; lamp relay lit in that glyph-letter order with out-of-turn flicker only; top-terrace terminal accepts the code; gate = relay complete + terminal accepted (v1.6 §6.0-6.2/6.5/6.10).
- **Ch4:** five parts per v1.6 §7.3 (Energy Cell 2-4-1, Visor HEAR, Chest Plate 2&4/1&5, Ear Fins A/E, Music Box gift) with simulated waits; gate = all five built.
- **Ch5:** Bell desk thoughts (v1.6 §8.4), map-scrap route, stance door (ledger not ending) (v1.6 §8.5-8.6).
- **Ch6:** fog road 5 forks (v1.6 §9.1), restoration 3 slots + Sudalis interruption (v1.6 §9.6), maker-name unlock `SILAS CANTOR` (v1.6 §9.0/9.7), simulated 96h/Discord-ID vote, Help/Fight endings with 3 Fight layers (v1.6 §9.9-9.10).

Still not 1:1 with every v1.6 line: outside puzzles/shared state/real-time waits/Discord IDs/Botkisser are simulated; some room/object/dialogue text is compressed. No [Draft]/[Awaiting OK] answers were invented.

## Guide modes (patch 3.30)

- **Guide** (direction/objective): shows an on-screen arrow to the next target and the current objective. Can be toggled during normal play.
- **Watch: Fight / Watch: Help**: auto-play demos that follow the v1.6-aligned structure (simulated outside/shared steps) to the corresponding ending.

## How it follows AGENTS.md and v1.6

- **No tokens and no errands.** v1.6 section 5.8 says the tokens were removed
  in v1.1. The market gate now needs the shop reopened and all three stall
  puzzles solved, with one memory file per stallholder. The earlier token
  board in this prototype was removed.
- **Wrong guesses change nothing and reveal nothing.** The chapter 0 gateway
  still gives only two knocks and a fading `X`. A wrong tune or stall answer is
  written down neutrally; there is no "right" or "close" feedback and no
  lockout. A Node harness checks that a wrong stall guess leaves state intact
  and shows no `X`.
- **Hint UI and ladders are present from chapter 0.** The `? Stuck` button
  opens a three-step ladder for the current chapter; asking costs nothing and
  the objective line stays current. The demo ladders are adapted from the
  v1.6 ladders, not invented answers. There is no fallback poster because no
  shared step can stall in this all-local simulation.
- **No new real names.** Simulated Den members are generic and labelled
  `(Simulated)`. No new in-jokes or member names were added.
- **Nothing depends on one named person being online.** All shared actions are
  scripted, labelled simulations. In the shipped game they come from Botkisser
  and the shared store.
- **Outside puzzles stay outside.** The three memory files are simulated here
  as in-scene finds reached by holding the hum, because this file has no
  outside platforms. In the real game they are a website image, an email
  attachment and a Discord attachment (v1.6 section 5.8a).
- **No copyrighted lyrics.** Only song titles are used, plus the project's own
  original refrain, "Listen close, the room remembers." No arrangement was
  changed (OQ-17 untouched).
- **No answers in the page metadata or title.** The `description` meta tag has
  no pointer, key or answer. Answer strings do remain inside the page script,
  as they do in the archived prototypes, because a no-server demo cannot keep
  them elsewhere. The guided captions deliberately name puzzle answers because
  they are a walkthrough. **This file is a design prototype and must not be
  published as a player-facing page.** The shipped game keeps answers
  server-side and must not include these captions.
- **[Draft] flag.** The full text of N's letter is marked `[Draft]` in v1.6
  section 3.0; this demo reproduces it, so that wording is not settled. No
  other `[Draft]` or `[Awaiting OK]` item is depended on: the far-gate 72-hour
  fallback and the 5.8 dialogue are not used.
- **Open Questions checked.** OQ-15, OQ-16, OQ-17, OQ-20, OQ-29, OQ-34 and
  OQ-35 were read. No answer to an open question was invented. Stall answers
  follow OQ-20. The broadcast follows the OQ-34/35 decision: three airings a
  day at 05:00, 13:00 and 21:00 UTC, two versions alternating on every airing
  across days, with both versions archived. The compressed 48-second day maps
  one hour to two seconds; the first airing after the far gate opens is the
  next slot. The two broadcast texts are v1.6 §6.0 with only the decided
  timing changed.

## What was not verified

- Not tested in a real browser or on a phone or tablet, including the guided
  demo's moving camera and caption box. Touch controls and the viewport meta
  tag are present, but only the Node logic harness was run.
- Not tested inside a Discord Activity wrapper, or against Botkisser, Upstash
  Redis or the Pi. No Botkisser file was touched.
- The 18-second planter timer, airing countdowns and other waits were stepped
  by the harness, not timed in a browser.
- Audio now points at local repo files under `Arc 2 package/Audio/` (ambience
  loops, chime/door, broadcast, closing song) with synth fallback. Not
  browser-auditioned; confirm paths/load behavior in a real browser.
- No CSV rows, `README.md`, `README_FILE_INDEX.md` or Build Plan entry were
  changed. The index remains stale for this new folder, deliberately, because
  existing files were out of scope. The two prototype commits are on
  `feat/full-arc-demo`; the working tree was clean at hand-back.

## Checks that were run

- `node --check` on the extracted script: clean.
- Node DOM-shim playthroughs for both endings: `errors: 0` each.
  Fight: `path fight, layers 3, gates 1/1/1/1/1/1, over 1`.
  Help: `path help, layers 0, gates 1/1/1/1/1/1, over 1`.
- Wrong stall guess: no state change, no `X`.
- Hint sheet opens, advances one rung and records the chapter level, then
  closes without changing game state.
- Broadcast: first airing at the next slot is version 1; the following airing
  is version 2; the archive then shows both versions and the gate opens.
- Guided self-playing runs for both paths: `over 1, gates 1/1/1/1/1/1`,
  Fight finishes with 3 layers restored and Help with 0. All 51 captions were
  reached and the guide stopped itself at the end. The guided run compresses
  waits and simulates other Den members; it is a demo aid, not a rules change.
- No external references in the HTML.

## What only the creator can do next

- Audition the demo in a browser on a phone-sized screen.
- Confirm the `[Draft]` letter wording and replace placeholder demo dialogue
  with final story text.
- Nothing is waiting on the OQ-34/35 timing any more: v1.7 §6.0 carries it
  (patch 3.35). The real Botkisser scheduler can be built from v1.7.
- Decide whether this prototype stays in the public index. It is listed in
  `README_FILE_INDEX.md` as a design prototype, not a player page.

## Document conflict, now resolved

OQ-34 and OQ-35 record a creator decision of 18 December 2026 for **three**
daily broadcasts at 05:00, 13:00 and 21:00 UTC, alternating versions across
days. Gameplay progression v1.6 §6.0 still described two airings, so the demo
followed the creator decision instead. Patch 3.35 carried the decision into
v1.7 §6.0, so the demo and the script now agree.

## Audio audit and repair (patch 3.33, 21 December 2026)

Run in a real browser. The page could not start after patches 3.29 to 3.32. Fixed:

- `const G` was defined after `fresh()` used it, so the script died at load.
- The terrace lamp sprite read `S.tl`; the state is `S.lit`.
- `any()` (is a sheet open) had been deleted but was still called.
- The hum ring had no position, which threw in the lighting pass.
- The Fight ending could not be reached by hand: the song layers were matched by `id` instead of `k`.
- The guided Watch modes stalled on a read card and on the last song layer.

Audio now follows v1.6 sections 1.6 and 5.7:

- N's hum is the only ambient sound in every room, a little quieter in each chapter. The five music-page tracks are no longer played in the game (they are the chapter 2 outside puzzle).
- The chime stops at chapter 4.
- The door-unlatch sound plays once, when the shop appears.
- The closing song plays once when the shop reopens, with its lines on screen one at a time and the hum ducked. The endings use the hum.

Checks: `run_demo_browser.mjs` (Playwright, fake clock). `run_demo_tests.mjs` is the older DOM-shim harness from patch 3.28; it no longer matches the page and should not be relied on.

Not done: the counter bell and trapdoor sounds are still unused; nobody has listened to the demo with sound; touch controls and phone screens are untested.
