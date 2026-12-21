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
- Put the OQ-34/35 timing into v1.7, replacing the `[Draft]` two-airing line
  in v1.6 §6.0, before the real Botkisser scheduler is built.
- Update the README and file index if this prototype is to be kept in the
  public index.

## Document conflict, resolved for the demo only

OQ-34 and OQ-35 record a creator decision of 18 December 2026 for **three**
daily broadcasts at 05:00, 13:00 and 21:00 UTC, alternating versions across
days, while v1.6 §6.0 still describes two airings marked `[Draft]`. The demo
follows the creator decision, not the stale script line. The script itself is
still unchanged and needs v1.7 before the real scheduler is built.
