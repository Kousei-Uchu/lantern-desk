# Arc 2 package — file index

**Updated:** 18 December 2026. Contains spoilers.

## Active story and reference

| Resource | Location | Purpose / authority |
|---|---|---|
| Gameplay progression v1.6 | `Story/` | Newest Arc 2 script (18 Dec 2026): rooms, puzzles, dialogue, timings, calendar, decision status. Wins over v4.0 where they differ. A proposal, not player-facing canon. Earlier versions are archived. |
| Story and progression v4.0 | `Story/` | Arc 2 story-level outline. Carries a banner listing what the gameplay progression changes; otherwise kept unchanged. |
| ARG synopsis and timeline | `Story/History/` | Historical record of Arc 1, epilogue, pause and The Hearthwild. |
| Sudalis Tracker | `Story/References/` | Historical clue log plus current interpretations; does not replace v1.6 or v4.0. |
| Full storyline, in detail | `Story/Retellings/` | Arc 1 to Arc 3 retold in order, with the puzzles and people kept in (23 Dec 2026). Derived from v1.6, v4.0, the synopsis and the Arc 3 note; v1.6 wins where they differ. Ends with what is decided and what is open. |
| Lore, told in-universe | `Story/Retellings/` | The same story as the world might tell it, as a lamplighters' handover. Connecting scenes are invented and not canon; both Arc 2 endings are told. |
| Arc 2 Planning | `Planning/` | Production decisions, risks, hosting, autonomy and build requirements. |
| Open Questions | `Planning/` | Current decision register. The outside-puzzle map (OQ-10) is accepted. |
| Outside Puzzle Platform Map | `Planning/` | The accepted chapter-by-chapter map (18 Dec 2026). |
| Build Plan | `Planning/` | Draft sequencing of the build against the chapter calendar, with a cut line. A proposal, not a decision. |
| Arc 3 Planning | `Planning/Future Arcs/` | Scaffold only; follows the two Arc 2 vote outcomes. |
| Character sheets | `Characters/` | Derived profiles, with unresolved facts kept explicit. |
| Tables and ledgers | `Project Data/` | Plotline, timeline, gameplay, puzzle, memory, player and companion data. |
| Fonts and typesheet | `Fonts/` | Five font designs, typesheet and original font import JSONs. |
| Listen Close MIDI | `../Attachments/` | `Listen Close draft.mid`: the working melody draft, kept as drafted. `Listen Close arrangement.mid`: the draft retimed for pacing by `Audio/make_arrangement.py`; the audio is built from this one. |
| Music page tracks | `Audio/` | The five chapter 2 tracks and `make_music.py`, which renders them (track 4 from the MIDI). Re-run and retest the note-order puzzle if the melody changes. |
| Closing song | `Audio/Closing Song/` | "Listen Close" (sung by the eSpeak robot voice over the piano; plus an instrumental to sing over) and the lyric timing for the on-screen lines. Rendered by `Audio/make_song.py`; the sung stem comes from `Audio/make_vocal_espeak.py`. |
| Game sounds | `Audio/Game Sounds/` | The short sounds v1.6 lists: N's six hum phrasings, the chime, the music box and Bell's hum, the hooks and tuning fork, R-45's tones, the static loop. `manifest.json` lists each with its spec section. |
| Radio broadcast | `Audio/Broadcast/` | `make_broadcast.py` builds both versions, with the hidden line in the pauses. Needs the six voice lines (see the README there). |
| The Back Door slice | `Prototypes/The Back Door/` | Active playable prototype; not the final product. |
| Full Arc Demo | `Prototypes/Full Arc Demo/` | One-file playable walk through all six chapters and both endings, with guided Watch modes. A design prototype with answers in its source: never publish it as a player page. `run_demo_browser.mjs` checks it in Chromium; `DEMO_NOTES.md` says what is simulated. |

## Archive

- `Archive/Design history/`: design v2, design v3, the 50-theme brainstorm and gameplay progression v1.2 to v1.5 (superseded by v1.6).
- `Archive/Planning history/`: superseded planning, previous progress notes and superseded Open Questions snapshots (17 Dec, and 18 Dec before v1.2), plus the Arc 2 Planning snapshot from before v1.2.
- `Archive/Prototypes/`: first demo.
- `Archive/Source Backups/`: original uploaded backup, retained unchanged for provenance.

## Rules

- v1.6 is the newest Arc 2 document and wins over v4.0 where they differ; v4.0 stands where v1.6 is silent. Derived sheets follow v1.6 first, then v4.0.
- Historical facts stay historical; proposals do not become canon merely by appearing in a table.
- The ending has two vote outcomes: Help Sudalis or Fight. The possibility of Sudalis existing without control is underneath both, not a third ending.
- “browns” is dropped, the Ms are a decoy, and “nuclear fusion” is retired. Preserve these only in historical records.
- Do not invent answers for open questions. Anything marked [Draft] or [Awaiting OK] in v1.6 stays open until the creator answers (Open Questions OQ-29, deferred to Arc 3 planning).
