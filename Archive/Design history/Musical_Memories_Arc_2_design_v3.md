# Musical Memories Arc 2: design v3

> Updated 18 Dec 2026: the story outline v4.0 (17 Dec 2026) is now the current Arc 2 story. Where this document disagrees with it, the outline wins.

Dec 15, 2026 · Working design, not canon · Contains spoilers

## What changed from v2

v3 settles the five open questions from v2 and writes the Stray translation down as a 2D top-down design. The pitch, pillars and ending requirements are unchanged.

- **Platform.** Stray's gameplay, visual feel and environment, built as a 2D top-down game. It runs as a Discord Activity through the Den bot, the same way The Winter Signal does. Confirm this in the open questions below.
- **The player.** A member of The Den who helped in the first arc. The world half-recognises you, as N. greets players as an old friend in The Winter Signal.
- **Companion name.** R-45 replaces Botkisser as the in-world designation. Botkisser stays as the nickname the Den gave it, and as the name of the server bot that runs the game.
- **Help-Sudalis cost.** Settled as a proposal: the world is calm, but the journal is quietly curated. See the bunker section.
- **Browns.** Dropped. Nothing is built on it.

## The pitch

You arrive as a member of The Den in a world built from N's memory. As N forgets, the world quietly rewrites itself, and so do you: objects shift, names change, rooms go missing, and nobody tells you. Your journal is the only thing that stays true.

Along the way you learn that the maker's first creation, Sudalis, grew jealous when the maker turned to building N, and imprisoned the maker inside N, wiping his memories of a life before. Everything leads to the bunker where N's old body waits, and to a choice about Sudalis that the whole server shapes.

## Design pillars

1. **Forgetting that you forgot.** The player forgets things on entering the world, like N did, without being told. Evidence survives only in the journal. This is the post-awareness state of The Caretaker's later stages, the reason Nyvix answered "No" in 2025.
2. **Music is the language.** The Caretaker is the main theme of the arc. N hums or plays a tune, and the player supplies the song, with a line from it bearing on the current puzzle.
3. **The environment tells the story.** Show, don't tell. No little minigame to unlock a door. The world lays out the path.
4. **Open world, your pace.** Explore, travel, gather, create and destroy, in the spirit of Breath of the Wild or the Let's Go games. Nothing needs Aspen online, and nobody needs to play at the same time as anyone else.
5. **Community without a single point of failure.** Teamwork is essential, but no one player can hold the server back.
6. **Choices react.** The player always has a choice, but not always without consequences.
7. **You were already here.** The player is a Den member who helped N before. The world remembers the Den even when you don't.

## How it plays

### Stray in 2D top-down

We borrow Stray's gameplay, visual feel and environment, not its plot or map, and rebuild them for a top-down camera.

- **Look.** Dense, rain-slick districts of alleys, rooftops, vents and lit windows, drawn in pixel art with soft bloom, neon glow and parallax. Warm light pools mark places that matter, and the palette cools as the drift deepens.
- **Verticality.** Tiles carry an elevation. The player climbs by contextual interaction at ledges, pipes and fire escapes, and the camera shifts slightly as height changes. Rooftops and undergrounds are separate layers of the same district.
- **No menus.** One interact button whose meaning changes with what the player is near: climb, squeeze through, knock over, sit, listen.
- **Hum.** A single button hums a note. It calls R-45, wakes sleeping machines and draws NPC attention, and it is how the player answers N's melodies. It is the music pillar's equivalent of Stray's meow. *Proposed.*
- **Residents.** Androids and machines go about visible routines. Their routines are the signposts, since nothing marks quests.
- **Avatar.** The player's Discord name and a simple colour pick for a small figure, so any Den member can step in. *Proposed.*

### Structure

- A world of connected districts the player travels freely. Borrow Stray's pacing, feel and companion relationship.
- Gathering, creating and destroying are all available. Choices carry consequences, though not every choice has a visible cost.
- No quest markers. NPCs never say where to go. The environment points the way: light, wear marks, sound, objects that other characters visibly use.
- Players have to explore, talk to NPCs and find things. Answers are spread across the world, not handed over.

### The drift system

- When you leave an area, a seeded pass changes it. Early on it is small: an object moved a few tiles, a lamp on the wrong side. Later, NPCs misname places and signs change. Late in the arc, rooms go missing and some NPCs don't recognise you.
- Intensity follows the Caretaker's stages, spread across six biomes from warm ballroom to static fog. Stop before the final stages so the story can continue.
- The game never explains the cause directly. Players infer it from the environment and from the maker's messages.
- Drift is reversible. Returning to a place with evidence from your journal steadies it.
- Inversion: you forget, but the world remembers. NPCs recall what you did, and what the Den did, even when you don't.

### The journal

- It records only what you deliberately inspect, so noticing is the skill. It holds evidence, not narrative.
- Players can pin sketches and positions, and compare notes with each other.
- The journal never explains what changed; players work that out themselves.

### Music puzzles

- N hums or plays an original melody, and the player identifies the song. Answers from the arc 1 songs are given by title and artist, and the game links out to lyrics rather than showing them.
- Optional: write a few in-fiction "N songs" with lyrics we own, so the relevant line can carry the clue directly.
- Naming a song is not a door lock. Saying it to N or to an NPC changes what they remember, which changes the environment.
- The score is original and Caretaker-like, and decays with the stages.

### Plants and payoffs

- Seed inconspicuous objects early and tie them back at the end. Examples to try: a music box, a tag, a scuffed radio dial. These are placeholders until the world is mapped.
- As players progress, things should start to line up and they should start making connections.
- Easter eggs matter: references to the arc 1 songs, the Den and its in-jokes, hidden away.

### Teamwork without a single point of failure

- Mechanisms take contributions from any set of distinct players inside a rolling window. Progress never resets, and the threshold scales with how many players are active.
- Account-bound fragments go to at least three players each, so nobody can block progress by being away.
- Anything that needs several players can be completed over days, in any order.
- No required simultaneous play. "Within the same day" is the tightest window.

### Kind acts and repair parts

- Parts to repair and clean N's body come from small side quests of kindness to NPCs.
- An NPC doesn't reveal what they need until trust builds, and some needs unfold over real time (a garden regrows, a broadcast airs at night). This punishes speedrunning without padding.
- Part quality affects the state of N's body, so the kindness feeds the ending.

### The choice ledger

- The world records major choices. NPCs, the radio and the environment react to them.
- Every choice stays open, but some carry a cost: a forceful route breaks something you may need later.

## Gameplay progression

*Proposed.* The game runs in seven phases: a short arrival, then one per biome. Each phase adds a verb, deepens the drift and ends when the server, not a single player, has done enough. Durations are starting estimates to tune, about 3 to 4 weeks for a server playing at its own pace and 6 to 8 hours for one player.

### At a glance

| Phase | Biome and Caretaker stage | Player goal | New verbs | Drift | Story beat |
| --- | --- | --- | --- | --- | --- |
| 0. Arrival | Threshold, before stage 1 | Meet R-45, hear N | Move, climb, interact, hum, inspect | None | N hums; you almost remember |
| 1. The Ballroom | Warm gold, stage 1 | Find what doesn't belong | Gather | Tiny, with an audible cue | The music box, the tag and the radio dial are seeded |
| 2. Lamplit Market | Amber and teal, stage 2 | Earn trust, restore a shop | Listen, create, compare notes | NPCs misname places | A song reopens a shop; the Den is half-remembered |
| 3. Rain Terraces | Blue-grey, stage 3 | Climb, relight, find the radio | Steady, destroy | Signs change, rooms go missing | The radio station broadcasts at night |
| 4. Workshop Quarter | Dim green, stage 4 | Repair N's body parts, find the maker | Carry parts | No audible cue: you stop noticing | The maker's messages; Sudalis's jealousy |
| 5. Hollow Archive | Grey, stage 5 | Compare journals, locate the bunker | None; verbs are tested | NPCs forget you; edits seen mid-sentence | Sudalis is visibly editing |
| 6. Static Fog and the Bunker | Static, the threshold of stage 6 | Reach the terminal, then choose | None | Heaviest | Restoration interrupted; the choice |

### Phase 0: Arrival (first session, 10 to 15 minutes)

- You step out of a back door into a quiet alley at dusk. No text explains anything.
- You learn to move, climb a low ledge, hum and inspect one object, which is your first journal entry.
- R-45 finds you. N hums a melody and you name the song, an easy one from arc 1.
- Exit: the first lit window across the roofs. The ballroom is visible before you can reach it.

### Phase 1: The Ballroom (days 1 to 3)

- **Goal.** Find three things that don't belong, such as a lamp on the wrong side or a chair facing a wall.
- **Drift.** Tiny, with a soft chime when something changes. This is the last phase with a cue.
- **Kind act.** A caretaker android needs something small. It won't say what until you have visited twice.
- **Plants.** The music box, the tag and the scuffed radio dial are all here, easy to ignore.
- **Teamwork.** The ballroom's lights need contributions from two distinct players inside 24 hours. Progress never resets.
- **Exit.** The music box plays, and the route to the market shows in the light.

### Phase 2: Lamplit Market (days 3 to 7)

- **Goal.** Earn trust across the stalls and get one shop open again.
- **New verbs.** Listen: hold hum to hear echoes, which reveal hidden paths and objects. Create: turn gathered scrap into repair kits. Compare notes: pin evidence and read other players' pinned sketches.
- **Drift.** NPCs misname places. Some greet you as someone they nearly know, and a Den in-joke is missing.
- **Real time.** A garden regrows over 24 hours. A stallholder's need only appears at night.
- **Music.** N's second melody. Saying the song to a stallholder changes what they remember, and their shop reopens.
- **Teamwork.** Three stall tokens, each held by at least three players, assemble into the way up.
- **Ledger.** Who you helped first, and whether you bargained or took.

### Phase 3: Rain Terraces (days 7 to 12)

- **Goal.** Climb the rooftops, relight the lamp line and find the radio station.
- **New verbs.** Steady: return to a drifted place with journal evidence and it settles. Destroy: break a barricade or a vent grille for a forceful route.
- **Drift.** Signs change and some rooms are missing. Steadying is now worth doing.
- **Choice.** Every barricade has a gentle route (a favour, a wait) and a forceful one that breaks something needed in phase 5. The ledger records which.
- **Radio.** The station broadcasts at night in real time. The first broadcast hints at the maker.
- **Teamwork.** A relay of lamps needs distinct players within a rolling window, scaled to how many are active.

### Phase 4: Workshop Quarter (days 12 to 17)

- **Goal.** Gather and craft parts for N's body, and follow the maker's messages.
- **Drift.** No chime from here on. The pillar is at its sharpest: you forget that you forget, and only the journal shows what moved.
- **Parts.** Each part comes from a kind act. Part quality is stored, and it sets the state of N's body at the bunker.
- **Story.** A workshop side quest reveals the maker's messages: Sudalis grew jealous and imprisoned the maker inside N.
- **Music.** A song split across several NPCs, each remembering a different line.
- **Teamwork.** The body assembly line accepts parts from any distinct players, and each part type is held by at least three of them.

### Phase 5: Hollow Archive (days 17 to 21)

- **Goal.** Compare journals, work out where the bunker is and prepare.
- **Drift.** NPCs forget you. A sentence changes while you read it. Shelf labels are slightly wrong, which foreshadows the curator cost.
- **Evidence.** The bunker's location is never given. It appears only when several players' journals agree on three places.
- **Preparation.** Each player picks a stance to carry in: help, fight or undecided. It shapes the ledger without forcing the outcome.

### Phase 6: Static Fog and the Bunker (days 21 to 25)

- **Approach.** Fog replaces most of the map. Hum is the only light, and R-45 leads by sound.
- **Terminal.** Players restore N's consciousness. Sudalis stops it partway and N goes silent.
- **Decision window.** Open for several days so nobody has to be online at a specific time. Each player casts a vote, and the ledger and part quality shade the result.
- **Resolution.** The majority path plays out. The other path stays visible as echoes, so players who lost the vote still see what they gave up.
- **Epilogue.** N ends up somewhere real. The maker's letter and the open door close the arc.

### Pacing, gates and catch-up

- **Three gate types.** Real-time waits (24 hours), contribution thresholds scaled to active players, and evidence gates (journals agree). No gate needs a specific person online.
- **No fail states.** A wrong song makes an NPC misremember, which is reversible. A forceful route costs later, never ends the run.
- **Catch-up.** Server progress is shared. A newcomer joins at the current phase with a short pinned briefing from earlier players' journals, never an exposition dump.
- **Pause.** If activity drops, thresholds drop with it, so a quiet server keeps moving instead of stalling.

## Story spine

### Reveal order

1. **Early.** The drift begins. N hums, and R-45 introduces itself. NPCs greet you as someone they almost know, and a few Den in-jokes are already gone. A few small objects are tied to places they shouldn't be.
2. **Middle.** The radio station starts broadcasting. A workshop side quest turns up messages from the maker, hinting that Sudalis grew jealous after the maker focused on N and that Sudalis imprisoned the maker within N.
3. **Late.** Players find the bunker where N's old body is kept.

### R-45

- The little companion who helps now and then and is plot relevant. R-45 is a designation named for the 45 rpm record, in the way B-19 is a designation in Stray. T-78 and K-33 are alternates.
- The Den calls it Botkisser, a nickname it keeps in-world as an affectionate in-joke. The server bot that runs the game keeps that name too.
- The maker is revealed through the environment and messages before anyone says it. The maker should not be inside R-45, so the reveal stays distinct from Stray's B-12.

### The bunker

Players and N decide together whether to restore N's body or leave N online. N wants his body back. When they use the terminal to restore N's consciousness, Sudalis sees and stops it partway. N goes silent, stuck in limbo. The players then choose.

#### Help Sudalis (passive path)

*Proposed.* The world gets calm, and it costs the one true thing in it.

- **What you get.** The drift stops, because Sudalis takes over as the world's archivist: a job, not control. N comes back in a restored body, and the maker's letter can still be read.
- **What it costs.** Sudalis becomes the curator of memory. From then on, journal entries are quietly curated too: small, plausible edits, never announced. The only way to notice is for players to compare journals with each other, which uses the compare-notes mechanic. The world is safe, but the player loses the thing that always stayed true.
- **Scaling.** The cost grows with how closely the server was paying attention, since only players who compare notes will catch the edits.
- **Open door.** A later arc can start from a journal that has to be rebuilt from what other players remember.

#### Fight

Colour and sound drain from the world. Everything is still and silent until players restore it. How players restore it is still to be designed. One direction to test: players bring back songs found across the world, each restoring one layer of sound and colour, so the restoration reuses the music pillar.

Either way, N must end up somewhere real, and one smaller thread stays open, such as the maker's letter.

### Ending requirements (carried from v1)

- Settle the main question. Reconciliation vs Revenge gets a clear answer, and Nyvix and Sudalis reach a real resting point.
- Leave one natural door. The ending must not depend on it.
- Avoid permanent closure. Don't kill Nyvix, delete the world or explain every mystery.
- Let choices differ in tone. Every server ending should leave a world a later arc can start from.

## Content care

Arc 1 dealt with abuse and suicidal thoughts, and the server has younger members. Forgiveness never requires returning to someone who caused harm. The fight path stays non-graphic, and the colour-and-sound drain is atmospheric. The dementia theme needs gentle handling, and the stages should be portrayed with care. The help-Sudalis cost is about trust and memory, and should never read as a punishment for choosing forgiveness.

## The 50 ideas, updated

Sixteen of the 50 ideas are kept in some form. The other 34 are discarded and not to be reviewed again, though a few have notes where they still shaped the design.

### Chosen

- **3. The revenge that worked.** The fight path. Winning drains the world's colour and sound until the players restore it.
- **6. Forgiving yourself.** The repair mechanism. Parts to repair N's body come from small acts of care. The forgiving-yourself theme is optional.
- **16. Forgetting you forgot.** Core. The world quietly loses or shifts things, and only the journal remembers.
- **18. Six stages, six biomes.** Environmental storytelling is paramount. Stop before the final stages.
- **27. Where to next?** Revised. No compass. Revisiting old rooms, areas and people with new knowledge is how you progress.
- **28. Kept only by you.** Revised. Teamwork stays essential, but it never depends on one specific player being online. Each fragment goes to several players.
- **33. Android friends.** Revised. R-45 is the companion who helps now and then and is plot relevant.
- **34. Upload or repair.** Loved. It becomes the bunker choice, made with N and interrupted by Sudalis.
- **36. The maker.** Expanded. A workshop side quest reveals the maker's messages: Sudalis, jealous, imprisoned the maker within N.
- **39. No battle alone.** Teamwork required, with no need to be online together.
- **44. Birds and foxes.** Revised. Subtle themes or story threads. Neither should be the mentor or the villain.
- **45. The radio station.**

### Side quest

- **42. Rebuild the village.** Peaceful restoration, but not the main path.

### Maybe

- **37. Corrupted tiles.** Right vibe, not quite there. One option: scanning a glitch shows what the place used to be, making glitches the visible symptom of the drift.
- **40. A lantern for somebody.**

### Cut

- **46. Browns.** Nothing is built on it.

### Discarded

- **1.** Two paths, one door (still supports the choice ledger)
- **2.** Forgiveness without return (if used, foxes stay a quiet symbol, never a villain)
- **4.** Sudalis was wronged too (his grievance is jealousy at being replaced by N, told through the maker's messages)
- **5.** Justice, not revenge
- **7.** The apology that can't be sent
- **8.** The Den decides (would need to work asynchronously)
- **9.** Root access
- **10.** The strings
- **11.** You are the puppeteer
- **12.** Sudalis never left (he is already in the world, and the drift is his editing)
- **13.** The backup copy
- **14.** The lonely administrator (the help-Sudalis path gives him a job that isn't control)
- **15.** Consent to remember
- **17.** The fading village (could feed the drift system)
- **19.** One clear day
- **20.** The Den as his memory
- **21.** False memories
- **22.** Muscle memory (watch out for it turning into a tile minigame that unlocks doors)
- **23.** Letters to a future self (N's letters land in the journal)
- **24.** The door that opens in real time (a slow real-time opening keeps a quiet server moving)
- **25.** A closed door is an opened one
- **26.** The writing doesn't change, you do
- **29.** The waiting room
- **30.** Sequel doors
- **31.** Synergy
- **32.** Pronouns of a changing self
- **35.** Fork
- **38.** Fusion
- **41.** The other bunker
- **43.** Asking for help
- **47.** Season of seasons
- **48.** The heist
- **49.** The game inside the game
- **50.** The trial

## Open questions

- **Platform.** A Discord Activity run by the Den bot is the natural fit, since The Winter Signal already runs that way and a Botkisser-run multiplayer RPG was floated for this arc. Confirm that, or say if it should be standalone.
- **R-45.** Confirm the name, or pick T-78 or K-33.
- **Help-Sudalis cost.** The curated-journal proposal needs a yes or a change.
- **Fight path.** How do players restore the world's colour and sound? The song-layers direction is one option.
- **Hum button and avatar.** Both are proposals. Keep or cut.

## After the whole story: a prequel

Once the story has finished as a whole, a prequel can look backwards without undoing the ending. Keep some of these unanswered until then.

- **The maker.** Who built Nyvix, and what did they hope he would become?
- **The first song.** How a young Protogen discovered that music was the language of his world.
- **Sudalis before the strings.** Who Sudalis was before taking control, and whether the two were once friends.
- **The bunker.** Who left the computer in the woods, and who used it before Nyvix.
