# Arc 2 Planning

Snapshot, success criteria, decisions and risks. Tick the checkboxes as criteria are met.


## Snapshot

| Field | Value | Certainty | Source |
| --- | --- | --- | --- |
| Working title | Sudalis and The Back Door | Proposed | Design v3; this project |
| Story source | Story and progression v4.0 (17 Dec 2026) is the current Arc 2 outline, with seven chapters (0 to 6). Where older documents disagree, it wins. Not canon. | Proposed | Story outline v4.0 |
| Format | A companion environment that supports an ARG. Real puzzles live across the internet. Players bring findings back here. | Canon (your brief) | Chat, 16 Dec 2026 |
| Core choice | Preservation/control vs autonomy: Help Sudalis or Fight. | Proposed | Story and progression v4.0 |
| Underlying question | Can you trust what you remember? Changing the world can look like caring for it. | Proposed | Story and progression v4.0 |
| Pivot character | Sudalis, the puppeteer. “Never left.” | Canon | Announcement, 15 Dec 2025 |
| Central object | The journal. The writing on the page does not change, you do. | Canon + Proposed | DM, 21 Dec 2025; design v3 |
| Motifs | Doors, patience, rain, lanterns and lamps, music as language, the Caretaker stages 1 to 3, birds and foxes. | Canon / design motif | Synopsis; v4.0 |
| Starting state | Arc 2 stalled on 6 Jan 2026 (“sudalis comes later”). The Hearthwild micro-plot runs 13 to 24 Dec 2026. | Canon | Synopsis |
| Launch | N.’s letter opens Arc 2 after the Winter Signal finale on 24 Dec 2026 13:00 UTC, with one hidden pointer to the Arrival room. | Proposed (decided 17 Dec 2026, D-03) | Story outline v4.0 |
| Run length | Open. The outline has seven chapters. Design v3 estimated 3 to 4 weeks for a server, tune after playtest. | Proposed | Design v3; story outline v4.0 |
| Capacity | Creator expects to be around fairly often at present, but routine progression should require little intervention and work when the creator is absent. | Current production direction | Creator clarification, 18 Dec 2026 |
| Hosting | Vercel through Kousei-Uchu/Botkisser and its arcade system, following the general Winter Signal approach. Concrete shared-state details remain an implementation task. | Decided direction | Creator clarification, 18 Dec 2026 |
| Outside-puzzle map | A chapter-by-chapter visual map is required before implementation. v4’s platform suggestions are a starting point, not final assignments. | Required production task | Creator clarification, 18 Dec 2026 |
| Music | More original songs are wanted across the project, not only the closing song. | Creative direction | Creator clarification, 18 Dec 2026 |
| Ending states | Help Sudalis and Fight. Underneath both, Sudalis may be allowed to exist without controlling anyone’s memories. This is not a third vote option. | Proposed (decided 17 Dec 2026, D-04) | Story outline v4.0 |
| Door left open | The maker’s letter, from Dr. Silas Cantor, stays as a thread for Arc 3. | Proposed (decided 17 Dec 2026) | Story outline v4.0 |


## Success criteria for a good storyline

| Area | Criterion | How to tell | Done |
| --- | --- | --- | --- |
| Story | The central choice is settled: preservation/control versus autonomy (Help Sudalis or Fight). | A player can say in one sentence what the arc concluded. | FALSE |
| Story | Nyvix and Sudalis reach a real resting point. | Neither is left as a cliffhanger. | FALSE |
| Story | One natural door is left open, and the ending does not depend on it. | The arc can be read as finished without it. | FALSE |
| Story | Permanent closure is avoided: no one dies, the world is not deleted, not every mystery is explained. | A list of at least three mysteries still open. | FALSE |
| Story | Each server ending differs in tone, and each leaves a world a later arc can start from. | Arc 3 Planning can state a start condition for every ending. | FALSE |
| Story | Sudalis has a grievance that holds up, and is not simply a villain. | Playtesters can argue both sides. | FALSE |
| Story | Planted objects pay off (the tag, the music box, the scuffed radio dial). | Each planted object has a recorded payoff. | FALSE |
| Puzzle | Every outside puzzle has a pointer, key, lock, reward and next pointer. | Complete puzzle cards for every chapter. | FALSE |
| Puzzle | Every outside puzzle has a three-step hint ladder written in advance. | Hints 1 to 3 filled in on every card. | FALSE |
| Puzzle | Answers are spread across the world and not handed over. | No single place gives two consecutive keys. | FALSE |
| Puzzle | Puzzles can be solved by players who never open the environment. | At least one outside puzzle per chapter has no environment dependency. | FALSE |
| Puzzle | There is a mix of cipher, logic and music puzzles. | At least one of each across the arc. | FALSE |
| Puzzle | No puzzle can be broken by one wrong guess. Wrong answers are reversible. | Fail states audit. | FALSE |
| Companion | The environment holds lore, characters, clues and an environment, not just a menu. | Each chapter has at least one lore artefact. | FALSE |
| Companion | The journal works as an evidence store and a comparison tool between players. | Two players can compare pages and spot an edit. | FALSE |
| Companion | No gate requires a specific person, or the creator, to be online. | Each gate lists a fallback. | FALSE |
| Companion | Progress is shared, and a newcomer can join mid-arc with a short briefing. | Briefing exists for each chapter. | FALSE |
| Community | A quiet server keeps moving: thresholds drop with activity. | Thresholds scale with active players. | FALSE |
| Community | The Den’s history is remembered: the world recognises the Den even when players forget. | At least three callbacks to Arc 1. | FALSE |
| Care | Forgiveness never requires returning to someone who caused harm. | Ending text reviewed. | FALSE |
| Care | Content stays at Arc 1’s level of non-graphic treatment. | Content review before launch. | FALSE |
| Care | The dementia theme is portrayed gently and stops before the final stages. | Review of each stage’s text. | FALSE |
| Care | No copyrighted lyrics reproduced. Songs linked by title and artist. In-fiction songs original. | Lyric audit. | FALSE |
| Delivery | Routine progression works without the creator being online; upkeep remains low. | Routine gates and hints can run without live intervention. | FALSE |
| Delivery | A playtest in heart is done before each chapter ships. | Playtest notes recorded. | FALSE |
|  | Criteria met | 0 of 25 |  |


## Decision log

| ID | Decision | Options | Recommendation | Decided | Notes |
| --- | --- | --- | --- | --- | --- |
| D-01 | Hosting and shared state | Static site with bot-written JSON; small backend; Discord Activity only | Vercel through Kousei-Uchu/Botkisser and its arcade system | TRUE | Direction confirmed 18 Dec 2026, following the general Winter Signal approach. Concrete shared-state implementation remains open. |
| D-02 | browns | Retire quietly; decoy; give a real answer | Drop from Arc 2 | TRUE | Creator clarification, 18 Dec 2026. Preserve only as historical clue record. |
| D-03 | Launch hook | After the Hearthwild farewell; separate date | After the farewell | TRUE | N’s letter opens Arc 2 after the Winter Signal finale on 24 Dec 13:00 UTC, which keeps the Christmas letter promise. Decided 17 Dec 2026. |
| D-04 | Third ending (forgive, keep your own copy) | Add; leave out | Leave out as a vote option | TRUE | There are two vote outcomes only: Help Sudalis or Fight. The possibility that Sudalis exists without controlling anyone’s memories sits underneath both endings; it is not a third option. Decided 17 Dec 2026. |
| D-05 | Sudalis presence before the bunker | Quiet edits throughout; absent until late | Quiet edits throughout | TRUE | Quiet edits throughout. His voice is unnamed in chapter 1 and he is named in chapter 4. Decided 17 Dec 2026. |
| D-06 | Maker’s status | Dead; imprisoned in N; alive elsewhere | Imprisoned in N, with N’s belief that the maker died explained | TRUE | Imprisoned inside N. N never knew the maker. Check how the finale’s line about the maker dying fits. Decided 17 Dec 2026. |
| D-07 | Fight restoration mechanism | Songs, lanterns, notes from the Den | Songs, one layer at a time | TRUE | Players restore colour, music and memories one returned song at a time. Decided 17 Dec 2026. |
| D-08 | Available outside platforms | List available platforms | Game world, server website, YouTube, Discord, Botkisser Arcade, Nyvix account and server voice channels | TRUE | Platform availability is established; chapter-by-chapter assignments are not. OQ-10 requires a visual map before implementation. |
| D-09 | The curse | N forgets N’s own purpose and identity; N forgets what Sudalis means | N forgets N’s own purpose and identity | TRUE | Arc 1 recovered N’s past but not who N is or who made them. Decided 17 Dec 2026. |
| D-10 | Who Sudalis is | Jealous precursor; stranger; the maker’s earlier self | Jealous precursor, made to hold memories, originally Cantor One, who renamed himself after sudo | TRUE | Revenge on the maker, with kind deeds as an offset. Decided 17 Dec 2026. |
| D-11 | The maker’s name | Open | Dr. Silas Cantor, a PhD scientist and electrical engineer fascinated by music and memory | TRUE | It is the final key at the bunker. Decided 17 Dec 2026. |
| D-12 | Memory slots and true or false | Fixed slots; no slots | 3 slots growing to 5. A memory is true with one environment trace plus one outside source | TRUE | Players are never told the rule or given a verdict. Decided 17 Dec 2026. |
| D-13 | Bell’s deal | Open | Sudalis removed her childhood memory if she kept his pages without question | TRUE | She does not recall the deal. Decided 17 Dec 2026. |
| D-14 | Bunker restoration | Open | Players restore N with three memories: N’s purpose, the maker and Sudalis | TRUE | A planted, tidy version of N’s purpose restores N wrongly. Decided 17 Dec 2026. |
| D-15 | Closing song | Link an existing song; write an original | Original lyrics and a draft MIDI melody, adopted | TRUE | Final arrangement pending. Decided 17 Dec 2026. |
| D-16 | Easter eggs and in-jokes | Include; leave out | Include, after each named member agrees | TRUE | All five named members (Silverpaw, Luka (Kitty), Angelo, Kumik and Difty) agreed, reported 17 Dec 2026. Keep every gag affectionate. Ask again before adding a gag or naming anyone else. |
| D-17 | Platform map for outside puzzles | Accept the story outline’s chapter map; change it | Review the proposed map before implementation | FALSE | v4.0 gives a proposed chapter map across the Nyvix account, website, YouTube, server voice channels and Botkisser Arcade. It is not yet accepted as a final implementation plan. |


## Follow-up decisions — 18 Dec 2026

| Topic | Direction | Notes |
| --- | --- | --- |
| browns (OQ-02) | Drop | Do not carry into Arc 2. Preserve only as historical material. |
| The Ms (OQ-03) | Decoy | They do not mean anything further. |
| “Nuclear fusion” (OQ-04) | Retire | No invented explanation. |
| N’s awareness (OQ-05) | Aware it happened; uncertain whether it continues | Preserve the unease and ambiguity. |
| Nyvix’s body (OQ-06) | Damaged; missing parts taken by scavengers | Avoid inventing who the scavengers were. |
| Outside-puzzle map (OQ-10) | Must be mapped | Create a chapter/platform/pointer/return-path map before implementation. |
| Hosting (OQ-11) | Vercel via Kousei-Uchu/Botkisser arcade system | Follow the general Winter Signal approach; document implementation details. |
| Game-running (OQ-13) | Creator available, but low-intervention progression preferred | Routine progress should not depend on the creator being online. |
| Rebirth (OQ-14) | Bridge between arcs | Alludes to restoration of Nyvix’s physical form. |
| Original music (OQ-15) | More original songs | Expand original in-world music beyond the closing song. |
| Closing song (OQ-17) | Current draft accepted for now | May change if pacing needs to slow players down; retest the puzzle after changes. |

## Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| The hunt feels like a stand-alone game again. | Medium | High | Every room must reward an outside discovery and point back out. |
| Routine progress depends on the creator being present. | Medium | High | Pre-write hint ladders, use shared-state gates and automate ordinary progression; keep creator intervention available for exceptions. |
| Hearthwild fatigue. | Medium | Medium | Gap of a few days, and a different form of clue. |
| Contradicting canon (Ms, browns, the maker). | High | Medium | Resolve each in Open Questions before it appears in a clue. The maker is settled (D-06, D-11), but the finale’s line about him dying still needs checking (OQ-07). |
| Content care slips. | Low | High | Review each chapter against the care rules. |
| Players leave an unsolved arc unfinished. | Medium | High | Short chapters. Catch-up briefings. Visible progress. |
| The memory rules are never explained, so players may feel they are arbitrary. | Medium | Medium | The environment is the reference. Playtest chapter 2 with players who have not read the outline. |
| Real members are named in the in-jokes. | Low | Medium | All five agreed (OQ-16). Keep every gag affectionate and ask again before adding one. |
