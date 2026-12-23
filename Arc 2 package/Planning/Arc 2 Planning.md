# Arc 2 Planning

Snapshot, success criteria, decisions and risks. Tick the checkboxes as criteria are met.


## Snapshot

| Field | Value | Certainty | Source |
| --- | --- | --- | --- |
| Working title | Sudalis and The Back Door | Proposed | Design v3; this project |
| Story source | Gameplay progression v1.7 (23 Dec 2026) is the current Arc 2 script and takes precedence over story and progression v4.0 (17 Dec 2026) where they differ. v4.0 stays the story-level outline where v1.7 is silent. Seven chapters (0 to 6). Items marked Draft or Awaiting OK in v1.7 are not settled. Not canon. | Proposed | Gameplay progression v1.7 (earlier versions archived); creator clarification, 18 Dec 2026 |
| Format | A companion environment that supports an ARG. Real puzzles live across the internet. Players bring findings back here. | Canon (your brief) | Chat, 16 Dec 2026 |
| Core choice | Preservation/control vs autonomy: Help Sudalis or Fight. | Proposed | Story and progression v4.0 |
| Underlying question | Can you trust what you remember? Changing the world can look like caring for it. | Proposed | Story and progression v4.0 |
| Pivot character | Sudalis, the puppeteer. “Never left.” | Canon | Announcement, 15 Dec 2025 |
| Central object | The journal. The writing on the page does not change, you do. | Canon + Proposed | DM, 21 Dec 2025; design v3 |
| Motifs | Doors, patience, rain, lanterns and lamps, music as language, the Caretaker stages 1 to 3, birds and foxes. | Canon / design motif | Synopsis; v4.0 |
| Starting state | Arc 2 stalled on 6 Jan 2026 (“sudalis comes later”). The Hearthwild micro-plot runs 13 to 24 Dec 2026. | Canon | Synopsis |
| Launch | N.’s letter opens Arc 2 after the Winter Signal finale on 24 Dec 2026 13:00 UTC, with one hidden pointer to the Arrival room. | Proposed (decided 17 Dec 2026, D-03) | Story outline v4.0 |
| Run length | About 5 weeks at a typical pace (about 3 fast, about 6 slow) and 4 to 6 hours of play per player. The draft calendar runs from Thu 24 Dec 2026 13:00 UTC to the vote closing about 26 Jan 2027; the Fight epilogue, if chosen, runs to about 2 Feb. Real-time gates (24 h edit, 12 to 24 h part builds, 96 h vote) cannot be sped up, so a very fast server still needs about 3 weeks. Design v3 had estimated 3 to 4 weeks. Tune after playtest. | Proposed (draft calendar) | Gameplay progression v1.2, Part 2 and Appendix A |
| Capacity | Creator expects to be around fairly often at present, but routine progression should require little intervention and work when the creator is absent. | Current production direction | Creator clarification, 18 Dec 2026 |
| Hosting | Vercel through Kousei-Uchu/Botkisser and its arcade system, following the general Winter Signal approach. Shared state is Botkisser’s existing Upstash Redis store (see Shared state below). | Decided | Creator clarification, 18 Dec 2026 |
| Outside-puzzle map | The chapter-by-chapter platform map in Outside Puzzle Platform Map is accepted as drafted. | Decided | Creator, 18 Dec 2026 |
| Music | More original songs are wanted across the project, not only the closing song. | Creative direction | Creator clarification, 18 Dec 2026 |
| Runtime | The game is a Discord Activity, so the Discord User ID is available to the game and to Botkisser (Kousei-Uchu/Botkisser). Votes and restoration offers are counted once per User ID. | Decided direction | Gameplay progression v1.2, Part 11 and 9.9 |
| Window protections | In the game window, text cannot be selected, images cannot be dragged or saved and the right-click menu is off. Share codes and typed terminal and Talk text stay copyable. No hidden prompt text or image instructions aimed at AI assistants. | Decided (confirmed in v1.2) | Gameplay progression v1.2, 1.11 and Part 11 |
| Ending states | Help Sudalis and Fight. Underneath both, Sudalis may be allowed to exist without controlling anyone’s memories. This is not a third vote option. | Proposed (decided 17 Dec 2026, D-04) | Story outline v4.0 |
| Door left open | The maker’s letter, from Dr. Silas Cantor, stays as a thread for Arc 3. In both endings a sixth, locked drawer appears in the maker’s cabinet and carries Arc 3’s starting question. | Proposed (decided 17 Dec 2026; drawer added in v1.2) | Story outline v4.0; gameplay progression v1.2, 9.10 |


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
| D-01 | Hosting and shared state | Static site with bot-written JSON; small backend; Discord Activity only | Vercel through Kousei-Uchu/Botkisser and its arcade system | TRUE | Direction confirmed 18 Dec 2026, following the general Winter Signal approach. Shared state is Botkisser’s existing Upstash Redis store, shared by the bot and the Vercel pages (see Shared state below). |
| D-02 | browns | Retire quietly; decoy; give a real answer | Drop from Arc 2 | TRUE | Creator clarification, 18 Dec 2026. Preserve only as historical clue record. |
| D-03 | Launch hook | After the Hearthwild farewell; separate date | After the farewell | TRUE | N’s letter opens Arc 2 after the Winter Signal finale on 24 Dec 13:00 UTC, which keeps the Christmas letter promise. Decided 17 Dec 2026. |
| D-04 | Third ending (forgive, keep your own copy) | Add; leave out | Leave out as a vote option | TRUE | There are two vote outcomes only: Help Sudalis or Fight. The possibility that Sudalis exists without controlling anyone’s memories sits underneath both endings; it is not a third option. Decided 17 Dec 2026. |
| D-05 | Sudalis presence before the bunker | Quiet edits throughout; absent until late | Quiet edits throughout | TRUE | Quiet edits throughout. His voice is unnamed in chapter 1 and he is named in chapter 4. Decided 17 Dec 2026. Refined in v1.2: the chapter 4 message names only Sudalis; from chapter 3 his notes read as if written to the maker, without a name; he says “Silas” only in chapter 6. Notes `SUD-021` to `SUD-023` are drafts. |
| D-06 | Maker’s status | Dead; imprisoned in N; alive elsewhere | Imprisoned in N, with N’s belief that the maker died explained | TRUE | Imprisoned inside N. N never knew the maker. The finale line “I never knew my maker, they died when I was very young.” stands: Sudalis crafted that memory (confirmed 18 Dec 2026), so N’s belief that the maker died is false. Decided 17 Dec 2026. Revised in v1.2: the reveal moves from the chapter 4 messages to the end of chapter 6. In both endings, just after N wakes, a second hum sounds beneath N’s own from the music box in N’s throat, with `N-024` “There are two of us in here. There always were.” The line and the second hum are drafts (OQ-23). Decided 18 Dec 2026: players get one small early clue that the finale line is off (not an explanation), and the chapter 6 letter confirms that Sudalis planted the memory. The clue’s scene is chosen in v1.7. |
| D-07 | Fight restoration mechanism | Songs, lanterns, notes from the Den | Three layers (colour, sound, memory), two small puzzles each | TRUE | Decided 17 Dec 2026 as colour, music and memories restored one layer at a time. Specified in v1.2 (9.11): each puzzle is a conversation with a distressed character, six in all, one layer opening per day (at least 3 days), with fallback hints at 72 hours and automatic return after 7 days. The song search is dropped, so Spotify is no longer used. Confirmed in v1.3: Dill, Fen and Ember, the colour answers Droplet and Routine, a two-octave keyboard, and note lengths do not matter (OQ-18, OQ-19, OQ-25). |
| D-08 | Available outside platforms | List available platforms | Game world, server website, YouTube, Discord, Botkisser Arcade, Nyvix account and server voice channels | TRUE | Platform availability is established, and the chapter-by-chapter assignments were accepted on 18 Dec 2026 (OQ-10, D-17). |
| D-09 | The curse | N forgets N’s own purpose and identity; N forgets what Sudalis means | N forgets N’s own purpose and identity | TRUE | Arc 1 recovered N’s past but not who N is or who made them. Decided 17 Dec 2026. |
| D-10 | Who Sudalis is | Jealous precursor; stranger; the maker’s earlier self | Jealous precursor, made to hold memories, originally Cantor One, who renamed himself after sudo | TRUE | Revenge on the maker, with kind deeds as an offset. Decided 17 Dec 2026. |
| D-11 | The maker’s name | Open | Dr. Silas Cantor, a PhD scientist and electrical engineer fascinated by music and memory | TRUE | It is the final key at the bunker. Decided 17 Dec 2026. In v1.4 players assemble it from the lab ID card, Sudalis’s “Silas” and the Cantor One traces, not from an acrostic. |
| D-12 | Memory slots and true or false | Fixed slots; no slots | 3 slots growing to 5. A memory is true with one environment trace plus one outside source | TRUE | Players are never told the rule or given a verdict. Decided 17 Dec 2026. |
| D-13 | Bell’s deal | Open | Sudalis removed her childhood memory if she kept his pages without question | TRUE | She does not recall the deal. Decided 17 Dec 2026. |
| D-14 | Bunker restoration | Open | Players restore N with three memories: N’s purpose, the maker and Sudalis | TRUE | A planted, tidy version of N’s purpose restores N wrongly. Decided 17 Dec 2026. Specified in v1.2 (9.6): a 24-hour restoration session; for each slot the version offered by the most players wins; one offer per player per slot, by Discord User ID. A wrong N shows a symptom (a planted purpose offers to tidy journals; a planted maker hums an entirely wrong tune; a planted Sudalis says he “knows best”) and players fix it by reopening the session and offering the true version. |
| D-15 | Closing song | Link an existing song; write an original | Original lyrics and a draft MIDI melody, adopted | TRUE | Final arrangement pending. Decided 17 Dec 2026. |
| D-16 | Easter eggs and in-jokes | Include; leave out | Include, after each named member agrees | TRUE | All five named members (Silverpaw, Luka (Kitty), Angelo, Kumik and Difty) agreed, reported 17 Dec 2026. Keep every gag affectionate. Ask again before adding a gag or naming anyone else. Difty also agreed to his puzzle role and to `DIF-006` (reported 18 Dec 2026). |
| D-17 | Platform map for outside puzzles | Accept the story outline’s chapter map; change it | Accept the map as drafted | TRUE | Accepted by the creator on 18 Dec 2026. Each chapter’s outside puzzle, platform, pointer, key, lock and return path stand as set out in the Outside Puzzle Platform Map (v1.7 placements). Revisit a row only if a platform falls through. |
| D-18 | Glyph decoding | Give players a glyph sheet or typesheet; make them build their own table | No sheet. Players build their own substitution table by letter frequency | TRUE | Confirmed in v1.1 and kept in v1.2 (3.4a). N’s letter carries a page of about 143 glyphs with no key; the alley door and plaque give K, N, O and C. Every glyph message later in the arc uses only letters already available. All glyph text is an image, never typed text. |
| D-19 | Chapter 2 far gate | Three stall tokens; three stall puzzles | Three stall puzzles plus the reopened shop | TRUE | Confirmed in v1.2 (5.8, 5.10). Mox, Ines and Difty each hold one piece of knowledge that comes back when someone presents their hidden memory file. Fallback: after 72 hours Botkisser posts the stall hint ladders and the gate needs two of the three. Answers confirmed in v1.3: WICK, TIE, SALT THE WATER THEN SALT, with Ines’s folded picture designed in 5.8 (OQ-20). |
| D-20 | Memory files | Where the three hidden images live | Mox’s on the Den’s website, Ines’s attached to an ARG email, Difty’s attached to a Discord message | TRUE | Confirmed in v1.2 (5.8a). Each image carries a UUID in a DWT watermark that the game reads when a player uploads it in the Activity or attaches it to a bot command. Each needs a clue to find (OQ-22). YouTube is not used because it recompresses images. |
| D-21 | Lamp relay | Random waits; lamps in a fixed order from a hidden line | Ten lamps with glyph letters, lit in the order given by the broadcast’s hidden line | TRUE | Revised in v1.2 (6.2). The relay completes when N lamps are lit, N scaling from 3 to 10 with recent activity and never shown. No daily limit and no waiting time. Fallback: hint 2 at 72 hours after the second airing, the lamp order at 96 hours. |
| D-22 | Broadcast timing | Random second airing; fixed hours | Two fixed airings at 13:00 UTC and 01:00 UTC, both archived within the hour | TRUE | Confirmed in v1.2 (6.0). Nothing depends on being in the live channel. First airing on Sat 2 Jan 2027 13:00 UTC, second on Sun 3 Jan 01:00 UTC in the draft calendar. Revised 18 Dec 2026: the creator wants three airings a day instead of two, so that everyone hears it. Still fixed hours, not random. Airings at 05:00, 13:00 and 21:00 UTC (OQ-34). |
| D-23 | Chapter 4 body parts | Kind-act errands with a quality score; puzzles with no quality score | One small puzzle per part, no quality score, no errands | TRUE | Revised in v1.2 (7.3). Parts: Energy Cell (Brass, 12 h wait), Visor (Lissa, 24 h wait), Chest Plate (Hobb), Ear Fins (Cog, replacing the Left Arm) and Music Box (Bell, a gift). Fallback: after 48 hours any player can fill any remaining slot. The ending’s tone now follows the memories the Den kept (Appendix D), not part quality. Visor words RAEH, NOTP and DELG confirmed in v1.3 (OQ-21). |
| D-24 | The vote | Several days; a fixed length | 96 hours, counted once per Discord User ID, changeable until close; a tie extends by 24 hours | TRUE | Confirmed in v1.2 (9.9). Votes can be cast in the terminal or in Botkisser’s Discord poll. |
| D-25 | Window protections | None; light protection | No selecting text, no dragging or saving images, no right-click menu in the game window | TRUE | Confirmed in v1.2 (1.11). It only stops casual copying, so no puzzle relies on it alone. |


## Follow-up decisions — 18 Dec 2026

| Topic | Direction | Notes |
| --- | --- | --- |
| browns (OQ-02) | Drop | Do not carry into Arc 2. Preserve only as historical material. |
| The Ms (OQ-03) | Decoy | They do not mean anything further. |
| “Nuclear fusion” (OQ-04) | Retire | No invented explanation. |
| N’s awareness (OQ-05) | Aware it happened; uncertain whether it continues | Preserve the unease and ambiguity. |
| Nyvix’s body (OQ-06) | Damaged; missing parts taken by scavengers | Avoid inventing who the scavengers were. |
| Outside-puzzle map (OQ-10) | Accepted as drafted | The platform assignments in the Outside Puzzle Platform Map stand. |
| Hosting (OQ-11) | Vercel via Kousei-Uchu/Botkisser arcade system | Follow the general Winter Signal approach. Shared state is Botkisser’s Upstash Redis store (see Shared state below). |
| Game-running (OQ-13) | Creator available, but low-intervention progression preferred | Routine progress should not depend on the creator being online. |
| Rebirth (OQ-14) | Bridge between arcs | Alludes to restoration of Nyvix’s physical form. |
| Original music (OQ-15) | More original songs | Expand original in-world music beyond the closing song. |
| Closing song (OQ-17) | Current draft accepted for now | May change if pacing needs to slow players down; retest the puzzle after changes. |

## Follow-up decisions — gameplay progression v1.2 (18 Dec 2026)

Status of the items v1.2 lists in its Appendix F and Part 11. Updated for v1.7 (23 Dec 2026). Items marked Confirmed were answered by the creator.

| Topic | Status | Notes |
| --- | --- | --- |
| Letter and ALLEY pointer (chapter 0) | Confirmed | The first letter of each paragraph spells ALLEY. N’s Winter Signal finale message is recorded in 3.0 and needs no change. |
| Tag line THE ROOM REMEMBERS (chapter 1) | Confirmed | LISTEN arrives in the chapter 2 song, so the two halves of the refrain meet. |
| Pegs: 3 until chapter 5, then 5 | Confirmed | Same as v4.0. |
| Tuning fork, five hooks and note order A C E E D C B A (chapter 2) | Confirmed | The `Music/` folder is being filled in. |
| Stall answers WICK, TIE, SALT THE WATER THEN SALT | Confirmed (v1.3) | The creator left the choice to me. Ines’s folded picture is designed in 5.8 (OQ-20). |
| Memory-file clues for the three hidden images | Confirmed (v1.4) | One clue per file is in 5.8a (OQ-22). |
| Visor words RAEH, NOTP, DELG | Confirmed (v1.3) | OQ-21. |
| Maker’s cipher ciphertext (114 letters, key LISTEN) | Revised | Regenerated in v1.2; the message names only Sudalis. |
| Walking Map bearings and grid (chapter 5) | Confirmed | Archived set 127, 207 and 34 degrees cross at (60, 40); current page 121, 213 and 41. |
| Bell keeps a false page if she chooses to; the Den’s thoughts | Confirmed | N’s glyph letter (3.0) and Bell’s four replies (8.4) stay as drafted. |
| Restoration tally and a wrong N (chapter 6) | Confirmed | See D-14. |
| Lab ID card in place of the SILAS CANTOR acrostic | Confirmed (v1.5) | A card reading Dr. S. Cantor sits on the terminal-room desk; the name is assembled from five places (9.0, 9.5, OQ-24). |
| Maker’s letter wording | Left as it is (v1.5) | Its first letters still spell SILAS CANTOR, as a quiet bonus (OQ-30). |
| Ember’s two fill-in pages | Kept as they are (v1.6) | The lyric audit found both lines lyric-derived; the creator confirmed they come from N’s Arc 1 monologue and chose to keep them (OQ-28). |
| Maker reveal `N-024` and the second hum | Confirmed (v1.4) | OQ-23. |
| Colour clue names and the three epilogue characters | Confirmed (v1.3) | Droplet and Routine; Dill, Fen and Ember stay (OQ-18, OQ-19). |
| Sound clues keyboard | Confirmed (v1.3) | A two-octave in-game keyboard is fine and note lengths do not matter. Phone testing is still needed at build (OQ-25). |
| Where N ends up in each ending | Deferred to Arc 3 planning | v1.2 drafts a closing position for each ending; see Arc 3 Planning. |
| N’s hum | Confirmed (v1.4) | It is the chorus of the Listen Close tune, already in `Attachments/` (OQ-26). |

## Shared state: how Botkisser already does it

Read from Kousei-Uchu/Botkisser on 18 Dec 2026 (`utils/arcade/store.py`, `utils/arcade/winter.py`, `utils/arcade/web.py`, `cogs/arcade.py`). Arc 2 reuses this, so nothing new has to be chosen (OQ-11, D-01). Arc 2 gets its own key prefix, as Winter Signal uses `ws:`.

| Piece | How it works today | What it fits in Arc 2 |
| --- | --- | --- |
| Store | Upstash Redis over HTTPS, reached by both the bot and the Vercel pages | The one shared memory for the whole arc |
| Server-wide records | A whole record stored as JSON under an `arc:<name>` key | Chapter state and other things the whole server shares |
| Per-player records | One key per Discord user, such as Winter Signal’s `ws:p:<user id>` | Memory slots, pinned pages, one offer per slot and one vote per player, counted by Discord User ID |
| Timers | Keys that expire on their own | Waits and windows such as the 12 h, 24 h and 96 h gates |
| Locking | A lock helper, so two players acting at once do not overwrite each other | Tallies: the vote, restoration offers and the lamp relay |
| Web to bot | The web side pushes jobs onto a `queue` list and the bot picks them up and posts in Discord | Announcements, hint posts and share-code posts |

Note: the game pages and the shared store do not need the bot to be running. Bot-run events (the two broadcasts, hint posts and the Botkisser poll) do. The bot runs on the Pi, which the creator confirmed on 18 Dec 2026 will stay on and online around the clock through January 2027.

## The radio broadcast: production plan (18 Dec 2026)

From the creator. The audio does not exist yet.

- **Voice channel:** Botkisser stays in the voice channel playing looping radio static. At each airing it plays the broadcast over the top, through a radio filter, with the static still underneath.
- **In the game:** the same broadcast plays at the radio on the top terrace (6.6).
- **Schedule:** three airings a day at 05:00, 13:00 and 21:00 UTC (16:00, 00:00 and 08:00 Sydney time in January), decided in OQ-34. It runs every day until the creator stops it with a command (OQ-35). The static loop and the airings stay off until chapter 3 opens. It opens at the earliest on the draft date (1 Jan) and only once players have finished chapter 2, and the first airing is the next slot after it opens. Both archives within the hour stay.
- **Versions:** the two versions (the banister line and the window line) alternate on every airing, and the alternation continues across days. One day reads 1, 2, 1 and the next 2, 1, 2, not one fixed version per time slot (decided 18 Dec 2026).
- **Voice:** an optional text-to-speech voice can stand in until the real recording exists.

Notes:

- Botkisser has to read the shared progress record to know chapter 2 is finished, and start the loop and airings itself (new work, needs a clear “chapter 2 done” flag in the shared store).
- The stop command is new work: an admin-only Botkisser command that ends the daily airings and the static loop.
- Botkisser has no voice code yet (no voice library in its requirements, no voice client in its cogs). Playing audio in a voice channel is new work on the Pi, and so is the static loop.
- Players decode the hidden line (SECOND BENCH GREEN LIGHT) from the archive file, not from the live channel, because Discord compresses live voice. Static under the pauses can hide the glyphs, so decide whether the archive is the clean broadcast or the filtered one, and check the spectrogram after the filter is applied.

## Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| The hunt feels like a stand-alone game again. | Medium | High | Every room must reward an outside discovery and point back out. |
| Routine progress depends on the creator being present. | Medium | High | Pre-write hint ladders, use shared-state gates and automate ordinary progression; keep creator intervention available for exceptions. |
| Hearthwild fatigue. | Medium | Medium | Gap of a few days, and a different form of clue. |
| Contradicting canon (Ms, browns, the maker). | High | Medium | Resolve each in Open Questions before it appears in a clue. The maker is settled (D-06, D-11), and the finale’s line about him dying is explained as a memory Sudalis planted (OQ-07). |
| Content care slips. | Low | High | Review each chapter against the care rules. |
| Players leave an unsolved arc unfinished. | Medium | High | Short chapters. Catch-up briefings. Visible progress. |
| The memory rules are never explained, so players may feel they are arbitrary. | Medium | Medium | The environment is the reference. Playtest chapter 2 with players who have not read the outline. |
| Real members are named in the in-jokes. | Low | Medium | All five agreed (OQ-16). Keep every gag affectionate and ask again before adding one. |
| Memory-file watermarks do not survive the Discord upload path or light compression, and the far gate stalls. | Medium | High | Test the watermark through Discord and light compression before build. The UUID is not in the file name or page text. After 72 hours with no progress Botkisser posts a hint to each file’s location, and the gate then needs two of the three puzzles. |
| A real member is named in a gag or given a puzzle role without their yes. | Low | Medium | D-16 covers the pasta-stall gag, and Difty also agreed to his puzzle role and to `DIF-006` (reported 18 Dec 2026, OQ-27). Ask again before naming anyone else. |
| The Ember epilogue page uses fill-in lines taken from Arc 1’s memory lines, which are lyric phrases. | Medium | Low | Audit done. The creator confirmed on 18 Dec 2026 that the lines come from N’s Arc 1 monologue and stay as they are (OQ-28). |
| Fixed real-time waits make a quick server wait anyway, and a quiet one stalls. | Medium | Medium | Fixed waits are short (12 h, 24 h, 96 h) and every gate has a fallback. Thresholds scale with activity (lamp relay 3 to 10, pinned journals 2 to 5). |
| The bot host (the Pi) is offline during a timed event: a broadcast, a hint post or the vote poll. | Low | High | The creator confirmed the Pi will be on around the clock through January 2027. Every timed event still has an archive and a fallback (D-22, fallback poster), and the game pages and shared store keep working without the bot. |
