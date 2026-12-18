# Musical Memories Arc 2: progress, plan and thought process

> Updated 18 Dec 2026: the story outline v4.0 (17 Dec 2026) is now the current Arc 2 story. Where this document disagrees with it, the outline wins.

16 December 2026 · Package v4 · Working document, not canon · Contains spoilers

## 1. The reframe, in one paragraph

Until now I treated Arc 2 as a game you play and finish. That was the wrong target. Arc 2 is a **supporting and facilitating environment for an ARG**. The real puzzles live all over the internet, outside the environment, and players solve them together in the Den. The environment is where they bring what they find: it holds lore, characters, clues, logic puzzles and ciphers, and it gives the search a home. It is never "done in half an hour". It grows over weeks, a little at a time, alongside the hunt.

Everything below follows from that sentence.

## 2. Where things stand

| Item | State | Notes |
| --- | --- | --- |
| Design v3 | Written, needs a pass | Still describes a stand-alone open-world game. Its pillars (forgetting, music as language, environment tells the story, no single point of failure, choices react) mostly survive. Its phase table and "complete the phase" structure need rewriting around external puzzles. |
| Demo 1 (old HTML) | Built, set aside | A checklist of mechanics. You called it shallow, and you were right. Kept in the zip for reference only. |
| The Back Door slice (new HTML) | Built, tested with a scripted run, not played in a browser | Two rooms, one song puzzle, a journal that is edited overnight, a second copy that catches the edit. Good as a **scene module** prototype. It is not the product. |
| Planning workbook (Google Sheets) | Next deliverable | Comes right after this zip. It holds the full lore, ledger and Arc 2 and Arc 3 scaffolds. |
| ARG puzzle chain for Arc 2 | Not designed | The single biggest gap. See section 5. |
| Companion hub (the real environment) | Not built | Planned in section 6. |

I did not change the HTML slice in this round. This round is the reset, the zip and the plan.

## 3. Why the earlier builds felt shallow (thought process)

1. I designed around mechanics, not around what a player is doing with their day. A player in an ARG is mostly **away from the environment**, reading a stranger's website, cutting audio, decoding a string. The environment's job is to make that effort feel connected, rewarded and remembered.
2. I made every beat self-contained (collect three things, a door opens). An ARG beat has a different shape: an outside discovery produces a key, the key is spent inside, and the reward points back outside.
3. I let the story arrive as text boxes. In an ARG the story should arrive as **artefacts**: a note in someone's handwriting, an audio file, a page with a time stamp, a terminal log.
4. I kept simulating other players. A companion environment does not need to fake a community. The community is already in `heart`.

What survived the rethink and is worth keeping: the journal as the one thing that stays true, the quiet edit that only a second copy catches, original in-fiction songs, N as a presence through notes, and Sudalis as a hand that edits kindly.

## 4. What the companion environment is for

It does five jobs. Every feature should serve at least one.

1. **A home for the hunt.** Players always know where to bring a finding. No "where do I put this?"
2. **A lock for external keys.** Codewords, hex strings and decoded phrases found outside are entered here and unlock the next piece of story.
3. **A lore store.** Characters, rooms and artefacts that give the outside clues meaning once you understand them.
4. **A place for small puzzles that need the environment.** Logic puzzles, in-fiction ciphers, an object that must be examined, a song that must be matched to a scene.
5. **A pointer back out.** Each reward should name the next place to look, usually obliquely.

It should also be easy to run: static pages, no required accounts, nothing that breaks when Aspen is asleep.

## 5. The puzzle model

Every external puzzle gets five fields. This is the template used in the planning workbook.

| Field | Meaning | Arc 1 example |
| --- | --- | --- |
| Pointer | The first trace a player can find | `echoes.wav` posted in the channel |
| Key | What solving yields | The task text in the spectrogram |
| Lock | Where the key is used | The `/heart` command, or a URL path |
| Reward | Lore, a character beat or a file | The finale at `/009BCE` |
| Next pointer | Where it sends players next | The Weezer clip and its hidden frame |

Three layers:

- **Layer A, outside.** Websites, audio, images, music pages, QR codes, social posts, timed broadcasts. These produce keys. This layer does not exist yet for Arc 2 and is the real design work.
- **Layer B, inside the environment.** Terminals, doors, journal pages, a cipher bench, characters who answer only the right phrase. This is where the prototype slice belongs.
- **Layer C, community.** Discord (`heart`, Botkisser commands, the Den bot), shared notes, comparing journals.

Hint ladder (from Aspen's rule of giving a pointer when someone is stuck and nobody objects): a nudge, then a direction, then a near-answer. Each puzzle should have all three written down in advance.

## 6. Proposed architecture (nothing here is built yet)

A small static site, hosted like the Arc 1 finale (the-fur-den.vercel.app), with the existing slice as one room inside it.

- **The Back Door (hub).** A map of rooms, each one a chapter. Rooms open on codewords and on dates, never on a single player.
- **Evidence journal.** Keeps what a player deliberately pins. Each page carries a short checksum so players can compare copies in `heart` and catch an edit. This is the slice's idea made into a real tool, and it echoes the `browns` hash.
- **Cipher bench.** Small tools, each introduced by a story reason: the encoding Aspen used to hide "Nyvix" (Base64 then raw DEFLATE), hex to ASCII (the Arc 1 trick), a hash look-up, a simple substitution. Early ones are tutorials the story needs.
- **Terminals and a radio.** Audio and text artefacts, some on a real-time schedule (the radio from the design). Audio is where spectrogram and layered-sound puzzles live.
- **Characters.** N through notes and hums, Bell (the caretaker), R-45 (called Botkisser by the Den), the maker through letters, Sudalis through small kind edits. Characters answer codewords and phrases, so talking to them is a way to spend a key.
- **Codeword gateway.** One field that accepts keys from outside, in the spirit of Arc 1's `/heart` code.
- **Schedule.** Three gate types from design v3 still apply: real-time waits, thresholds scaled to active players, and evidence gates where journals agree.
- **Shared state.** The least fragile option is the Den bot as source of truth, with the site reading a small JSON file. Needs your decision (section 9).

## 7. Roadmap

| Step | Output | Depends on |
| --- | --- | --- |
| 1. This zip | Package, progress doc, file index | Done |
| 2. Planning workbook | Lore, ledger, Arc 2 and Arc 3 scaffolds in Google Sheets | Step 1 |
| 3. Pick the launch hook and the first outside chain | Written puzzle cards using the template | Step 2, your decisions |
| 4. Hub shell | Rooms, codeword gateway, journal with checksums | Step 3 |
| 5. First rooms | The slice reworked as a room, plus one new room for the first outside chain | Step 4 |
| 6. Playtest in `heart` | A small group, hint ladder tested | Step 5 |
| 7. Grow | One new chain and room every few weeks, tied to the Caretaker stages | Step 6 |

Hearthwild gives a natural launch hook. The Winter Signal's final reveal is set for 24 December 13:00 UTC (25 December in Sydney), after N.'s farewell. Arc 2 could begin as a quiet door that appears afterwards. That is a proposal for you to accept or change.

## 8. Principles to keep

- No player is a single point of failure. No gate needs a specific person online.
- Answers are spread across the world, not handed over. Outside clues should be findable by people who never open the environment.
- Every outside puzzle needs a way in for newcomers (a briefing built from earlier players' notes, not an exposition dump).
- Forgiveness never requires returning to harm. Keep abuse and self-harm references at the level Arc 1 used, non-graphic. The server has younger members.
- Dementia imagery needs care. Stages are portrayed gently, and the arc stops before the final stages.
- Do not reproduce song lyrics. Link out by title and artist. In-fiction songs use original lyrics.
- Every choice stays open, and a forceful route costs something later, never ends the run.

## 9. Decisions I need from you

1. **Hosting and shared state.** Static site on Vercel with state read from a bot-written JSON file, or a small backend? The first is simpler and survives your absence.
2. **`browns`.** The 24 December 2025 hex string is the SHA-1 hash of `browns`. Design v3 says Browns is dropped. Do you want it retired quietly, repurposed as a decoy, or given a real answer?
3. **Launch hook.** Tie the start of Arc 2 to the Winter Signal finale, or start separately?
4. **Where outside puzzles live.** Which real sites, platforms or accounts are you willing to use for Layer A? That decides what kinds of clues are possible.
5. **Sudalis.** The synopsis says "sudalis comes later". Should he appear before the bunker, as quiet edits, or stay absent until late?

## 10. Caveats

- The Back Door slice was rebuilt from a truncated export, so it is a reconstruction, tested by a scripted run and not played in a browser.
- Several facts in the synopsis are inferences (for example that N. is Nyvix, and that Aspen is called Kousei in chat). The planning workbook marks these as inferred.
- The Winter Signal details come from the synopsis. I did not have the game's own source files, only the description of them.
