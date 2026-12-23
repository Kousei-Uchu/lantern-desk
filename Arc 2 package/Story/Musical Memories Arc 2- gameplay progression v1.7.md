# Musical Memories Arc 2: gameplay progression

Working script, version 1.7, 23 December 2026. **Proposed, not canon. Contains spoilers.**

This document turns story and progression v4.0 into a playable sequence: every room, every character in it, every puzzle, every line of dialogue, every inspectable object and how long it should take. It began as a follow-on to v4.0. On 18 December 2026 the creator confirmed that this script is newer and takes precedence where the two differ; v4.0 stands where this script is silent.

> **Repo note, 18 December 2026:** the creator has confirmed that this version (1.2) is newer than story and progression v4.0 and takes precedence where the two differ. The sentence above ("cannot overrule it") is superseded by that. Everything else in this file is exactly as supplied. Where v4.0 says nothing different, v4.0 still stands. Anything v4.0 left open is filled with a draft here and marked **[Draft]**, so you can tell what is settled from what I invented to make the sequence playable. Replace any draft freely.

## How to read this document

- **Room blocks** each list: purpose, how players get in, what is in it (object by object, with the exact inspect text), who is in it, the puzzle, the dialogue, what changes, and how long it takes.
- **Dialogue** is written as final lines. Each has an ID (for example `BEL-014`) so it can be tracked, translated or cut. Where a character has several lines for the same moment, they are variants and the game picks one at random.
- **Times** are given two ways. *Hands-on* is how long one player or a small group is actually playing. *Calendar* is how long the chapter takes on the server clock, because several gates wait on real time.
- **State changes** say what the world remembers afterwards. Nothing unlocked is ever removed.

## What changed in v1.7

**Applied, because you answered:**

- **Broadcast (6.0, 11, Appendix F item 9):** three airings a day at 05:00, 13:00 and 21:00 UTC, with the two versions alternating on every airing and across days. It starts when chapter 3 opens and runs every day until you stop it with a command. You answered this on 18 December 2026 (OQ-34, OQ-35). It replaces the old pair at 13:00 and 01:00.
- **Arc 1's memories (9.10, Appendix F item 29):** you decided on 23 December 2026 that the memories players recovered in Arc 1 were the maker's, altered and recontextualised by Sudalis so that they read as N's own. This version records the decision. No scene tells players yet.

**Corrected from the repo, not from an answer:**

- **The closing song (5.7):** the committed render runs about 94 seconds and uses a robot voice as a stand-in for a human singer. v1.6 said about 72 seconds and a soft voice. The lyrics, pitches and refrain rhythm are unchanged.

**Still waiting:**

- **Where players learn the Arc 1 memories were the maker's, and what Sudalis changed (OQ-36).**
- **Whether `SUD-010` keeps the word "hurt" (OQ-37).** The consistency table says Sudalis's notes avoid it, and v1.6 8.7 has him say it once.

---

## What changed in v1.6

**Applied, because you answered:**

- **Ember's pages (9.11):** both lines stay exactly as they are. You confirmed they come from N's Arc 1 monologue. The audit result stays on record in 9.11, marked as your decision.

**Still waiting:** nothing. No question is open in this version.

---

## What changed in v1.5

**Applied, because you answered:**

- **Lab ID card (9.0, 9.5, 9.7):** kept as designed.
- **The maker's letter (9.0):** left as it is. Its first letters still spell SILAS CANTOR, as a quiet bonus the game does not use.
- **Lyric audit (9.11):** done. Neither of Ember's two lines passes, so both need replacing. The details are in 9.11, and I need one thing from you (Part 11).

**Still waiting:** Part 11 (the Arc 1 finale text, so I can choose Ember's replacement lines).

---

## What changed in v1.4

**Applied, because you answered:**

- **Memory-file clues (5.8a):** kept as drafted.
- **Maker reveal (9.10):** `N-024` and the second hum are kept.
- **N's hum:** it is the chorus of the Listen Close tune. No separate MIDI is needed, because the draft in `Attachments/` already holds the chorus.
- **Lab ID (9.0, 9.5, 9.7):** the SILAS CANTOR acrostic is no longer the key. A **lab ID card** on the terminal-room desk reads *Dr. S. Cantor*, and players build the full name from clues in the world. This design is mine and is a **[Draft]**; Part 11 asks you to check it.

**Still waiting:** Part 11 (the lab ID card design, the letter's wording, the lyric audit).

---

## What changed in v1.3

**Applied, because you answered:**

- **Colour clues (9.11):** the first portrait (#ab2b4d and #d0b445) is **Droplet** and the second (#ffffff and #9cbeff) is **Routine**.
- **Epilogue characters (9.11):** Dill, Fen and Ember are confirmed.
- **Stall answers (5.8):** WICK, TIE and SALT THE WATER THEN SALT stay. You left the choice to me, so these are now my confirmed picks. I also designed Ines's folded picture (5.8).
- **Visor words (7.3):** RAEH (HEAR), NOTP and DELG stay.
- **Sound clues (9.11):** a two-octave in-game keyboard is fine and note lengths do not matter. The list of held lengths is gone.
- **Difty** agreed to his puzzle role, so `DIF-006` stays (5.8).

**Not yet applied.** These are still waiting, and Part 11 asks about each one:

- **Memory-file clues (5.8a):** you asked for my thoughts, so I drafted one clue per file. They are **[Draft]** until you say yes.
- **Maker reveal (9.10):** you asked what this question meant. Part 11 now explains it in plain words, and `N-024` and the second hum stay **[Draft]**.
- **Lab ID (7.0, 9.0, 9.6):** you said to revisit it. I need to know what you want in its place.
- **N's hum MIDI:** the file you attached is the Listen Close draft, which is already in the repo. Part 11 asks whether N's hum is a separate piece.

---

## What changed in v1.2

**Applied, because you confirmed them:**

- **Pegs** stay at 3 until chapter 5, then become 5 (1.2, 6.4, 7.5).
- **Lamp relay** (chapter 3): each lamp's cage carries a glyph letter, and the lamps light in the order given by the broadcast's hidden line. The random waits are gone (6.2).
- **Stall puzzles** (chapter 2): Mox (flashing lamps), Ines (a cloth folded in threes) and Difty (five cards, two of them saying SALT) are written up (5.8). The three memory files are hidden on the Den's website, in an ARG email and in a Discord message (5.8a).
- **Chapter 4 body parts** are puzzles, not errands, and the Rough/Sound/Fine rule is dropped. The Left Arm becomes the **Ear Fins**. Energy Cell, Visor and Chest Plate are rewritten (7.3).
- **Wrong N:** a false maker memory makes N hum an entirely wrong tune (9.6).
- **The maker-inside-N reveal moves to chapter 6.** The chapter 4 message names only Sudalis, and its ciphertext is regenerated (114 letters, 7.0). From chapter 3 on, Sudalis's notes read as if written to the maker, without a name, and he says "Silas" only in chapter 6 (6.10, 9.6, 9.10).
- **The Fight epilogue** is two puzzles per layer, six in all, each one a conversation with a distressed character (9.11). The song search is dropped, so Spotify is no longer used.
- **Window protections:** no selecting text and no dragging or saving images in the game window (1.11).
- **Winter Signal:** N's finale message is recorded in 3.0.

**Not yet applied (as of v1.2, since answered in v1.3 except where Part 11 says otherwise).** These are marked **[Awaiting OK]** or **[Draft]**: the names for the colour clues, the names of the epilogue characters, and the draft answers for the stall and Visor puzzles. The SILAS CANTOR acrostic was replaced by a lab ID card in v1.4 (9.0, 9.5). Appendix F gives the status of every decision.

---

## What changed in v1.1

**Applied, because you confirmed them:**

- The tag stays **THE ROOM REMEMBERS**. Players hear "Listen close" in the shop's song in chapter 2 and put the two halves together; only then is LISTEN the key to the chapter 4 cipher (4.0, 7.0).
- **ALLEY** stays as the chapter 0 pointer (3.0).
- **No glyph sheet.** Players build their own substitution table from glyph writing in N's letter and in the environment, using letter frequency (3.0, 3.4a, 4.0, 6.0).
- **No stall tokens.** The far gate needs three stall puzzles, each solvable only with that stallholder's own knowledge, plus the reopened shop. Hidden "memory file" images carry a watermarked UUID that the game reads (5.8, 5.10).
- The four empty outlines stay (6.3). The music box tune stays separate from the refrain (6.7).
- Bell keeps her choice, and the Den can give her its thoughts (8.4).
- Chapter 6: all three restoration slots now have a planted false version (9.6).
- Votes are counted by Discord User ID, and a tie extends the vote by 24 hours (9.9).

**Not yet applied (as of v1.1, since answered in v1.2).** The stall puzzle designs, the memory-file locations, how players notice and fix a wrong N, and the Winter Signal hint were waiting on answers. See the v1.2 list above.

---

## Part 1: Rules that apply to every room

### 1.1 What the player can do

| Action | What it does |
| --- | --- |
| Look | Inspect an object. Shows its inspect text and adds a line to the journal. |
| Talk | Speak to a character. Characters answer from a short menu of things players have actually found. |
| Take | Pick up a small object. Taken objects go in the pocket, not the journal. |
| Pin | Fix a journal page so Sudalis cannot edit it. Pinned pages stay as they were, and count even when the owner is away. |
| Hold | Keep a memory in one of the journal's pegs (slots). |
| Burn | Give a held memory to a Soul Flame. Only works where a flame is. |
| Share | Turn a journal page into a short code that anyone can paste into `heart`. Another player can open the code and see the page as it was when shared. |
| Enter | Type a codeword at a gateway. |

### 1.2 The journal

- Every Look adds one line. Lines are in the player's own words, never explanations.
- A page is a group of lines about one place. Pinning protects a page.
- Page checksums: every page shows a four-character code. Two players comparing copies see at once if a page differs. The code is never labelled as a warning.
- **Memory pegs:** 3 from chapter 1, 5 from chapter 5. They never shrink. A peg holds one memory. A memory held is shown as a small card in the player's own words.

### 1.3 The three rules the game never states

1. The game never says a memory, a guess or a choice was right or wrong.
2. The game never explains how true is told from false.
3. A memory is true when it matches one trace in the environment **and** one source from outside (the Discord server, a broadcast, a cipher result). Players find this by watching, never by being told.

### 1.4 The warm detail

Every harmful edit leaves a small kindness nearby: a warm cup, a relit lamp, a folded blanket, a cleaned window. Early on it reads as a gift. By chapter 3 players have noticed it marks an edit. Nothing ever says so. Chapter 5 turns it into a plain clue.

Warm details used: **cup** (a cup of tea with steam), **lamp** (a lamp relit), **blanket** (a folded blanket), **window** (a washed pane), **chair** (a chair still warm), **bread** (a loaf, still warm).

### 1.5 No verdict, in practice

- A wrong codeword at any gateway prints only `X`. This echoes Botkisser's reply in Arc 1.
- A wrong music-box order plays what was pressed. Nothing else happens.
- A wrong memory held is simply held. Its card looks identical to a true one.
- Burning a true memory does not trigger a message. The object it anchored becomes fuzzy on the next visit (see 1.7).
- Characters never praise or correct. Bell says things like "That's a lovely thing to remember", whether the thing is true or not.

### 1.6 The sound

- **The chime:** a soft two-note chime sounds when something in a room changes. It plays from chapter 1 to the end of chapter 3 and stops in chapter 4. From then on changes are silent.
- **The hum:** N's hum is the ambient sound in every room from chapter 0. **[v1.4]** The hum is the chorus of the Listen Close tune, played slowly as one soft line. It gets slightly quieter in each chapter, and is the only light in chapter 6.
- **No score in chapters 4 to 6** apart from the hum and R-45's tones.

### 1.7 When a true memory is burnt by mistake

The thing it anchored becomes **fuzzy**: its inspect text is replaced by a second version that is slightly wrong (a wrong colour, a wrong number, a smoothed edge). The correct trace is still in the room. Re-reading it and holding the memory again clears the fuzziness. The cellar flame shows the ash of the burnt memory, which points at what was lost. Nobody is ever locked out.

### 1.8 Shared state

- Chapter progress is server-wide. A gate opens for everyone when its condition is met.
- Players can join at any time. A newcomer sees a short **briefing** (1.9) and keeps their own journal, pegs and pinned pages.
- No gate needs one named person or Aspen to be online.

### 1.9 The newcomer briefing

Shown once, on first entering. It is written from earlier players' own shared pages, so it changes as the game goes on. Opening line, always the same:

> "Other people were here before you. This is what they wrote down."

Then three to six lines pulled from pages marked shared. If nothing has been shared yet, the briefing reads: "Nobody has written anything down yet. That's all right."

### 1.10 Dialogue conventions

- **N** never speaks in full sentences until chapter 4. Before then N hums, and the hum is described in a short bracketed note.
- **R-45** speaks in short flat statements. It never jokes about the player, only about itself.
- **Bell** is warm, a little too quick, and apologises for things that are not her fault.
- **Sudalis** appears only as notes and rewritten text. He never uses the word "hurt". His notes are tidy and kind and always finish a sentence the player did not finish.
- Nobody says "N" with a pronoun. N is referred to as N or "you" when N is addressed.

### 1.11 Protecting the puzzles in the game window [v1.2]

- In the game window, text cannot be selected, images cannot be dragged or saved, and the right-click menu is switched off. This only stops casual copying. A screenshot cannot be stopped, so no puzzle relies on this alone.
- Two things stay copyable: the share codes players paste into `heart`, and text players type into the terminal and Talk boxes.
- The memory-file images (5.8a) live outside the game window, because players have to save them and upload them.
- All glyph text, the broadcast audio and the sound clues stay as images and sound, never as text, and the page source holds no plaintext.
- Nothing hidden is aimed at AI assistants. No prompt-override text, in text or in images.

## Part 2: Time budget at a glance

| Chapter | Place | Hands-on per player | Calendar (typical server) | Calendar (fastest) | Real-time gates |
| --- | --- | --- | --- | --- | --- |
| 0 | Arrival | 8 to 12 min | Same day | 1 hour | None |
| 1 | The Ballroom | 25 to 40 min over two visits | 3 days | 1 day | Overnight edit (24 h); two players in 24 h |
| 2 | Lamplit Market | 40 to 55 min | 4 days | 2 days | Three stall puzzles |
| 3 | Rain Terraces | 45 to 70 min | 7 days | 4 days | Broadcast at fixed hours; lamps lit in the broadcast's order |
| 4 | Workshop Quarter | 60 to 90 min | 8 days | 5 days | Parts that take time (12 to 24 h) |
| 5 | Hollow Archive | 40 to 60 min | 5 days | 3 days | Pinned journals agree on three places |
| 6 | Static Fog and the Bunker | 30 to 45 min | 4 days of voting plus 1 day | 5 days | Vote held open 96 h |
| **Total** | | **about 4 to 6 hours** | **about 5 weeks** | **about 3 weeks** | |

If the Den is quick and active the arc takes about three weeks. If it is quiet it takes about six. The activity-scaled gates (lamp relay, stall puzzles) stop a quiet server being blocked.

---

## Part 3: Chapter 0, Arrival

**Feeling:** familiarity you cannot explain. **Hands-on:** 8 to 12 minutes. **Calendar:** same day, opens 24 December 13:00 UTC when N's letter is posted.

### 3.0 The letter (outside)

Posted from the Nyvix account, in a channel and as a DM to anyone who held a memory in Arc 1. Attached to it is an image, "the handwriting sample".

**Full text [Draft]:**

> Always, I'm told, a letter should begin by saying who it is from. I'm not certain I can say.
>
> Lately I keep humming something I can't place. It feels like it belongs to someone.
>
> Listening is the only thing I'm sure of. Everything else comes loose when I hold it.
>
> Even so, you found me once, when I was only a string of letters and a hum.
>
> You are the only ones I know to ask. Please come, if you can. There is a door at the back, the one without a handle. Knock the way you used to.
>
> P.S. I wrote these out so I wouldn't lose them. I don't remember what they are for.

**The hidden pointer:** the first letter of each paragraph spells **ALLEY**.

**The attachment [v1.1]:** an image of a page of N's own glyph writing (Undergrowth Hand), about 143 glyphs, with **no key and no translation**. It is the first sample of a script that players have to work out for themselves (see 3.4a). Plaintext, for implementers only: *I WROTE THESE SHAPES IN THE DARK SO I WOULD NOT LOSE THEM. I KNOW HOW THEY LOOK BUT NOT HOW THEY SOUND. IF YOU CAN READ THIS THEN YOU KNOW MORE THAN I DO. KNOCK AT THE DOOR WITH NO HANDLE.*

**Hint ladder (asked for with "I'm stuck" in `heart`):**

1. "Read the letter as if it were hiding something. Where do the paragraphs start?"
2. "The first letter of each paragraph. Read them top to bottom."
3. "A, L, L, E, Y. It is a word, and the letter says to knock."

**The Winter Signal finale it follows [v1.2]:** N's last Winter Signal transmission, as supplied, reads:

> 1. Oh, you came back for me. I have one more message for you that I wrote while you were gone. I'll read it to you.
>
> To my dearest friends,
> I'd like to thank you for an incredible 2026, and send you all my best wishes for the year to come. We don't have many days, so try to see them through childishly fresh eyes, so much as glimpses of hope in a trying time, should they become no more than a burning memory of drifting time misplaced. For me, the way ahead feels lonely, a quiet dusk coming early. Perhaps once more we will gaze into each other's eyes, or listen to each other's songful exchange. Or perhaps a losing battle is raging, and my heart will stop in joy, an empty bliss beyond this world. Only time will tell.
> Happy Holidays.
> From your dear friend,
> N.

It already points at Arc 2 and needs nothing added: the "burning memory" is the Soul Flame, "listen to each other's songful exchange" is the refrain, and "a losing battle" and "an empty bliss" are the Fight and Help Sudalis endings. N's ALLEY letter follows it (Appendix A).

### 3.1 Room 0.1, the Door (the site's front page)

- **Purpose:** a gateway. The only thing on the page.
- **What is on screen:** a dark brick wall, a handle-less door, a small lamp that is out, and a single text field under the door labelled only with a tiny hand-drawn knuckle.
- **Sound:** a faint hum from behind the door, rising slightly when the player focuses the field.
- **Puzzle:** type **ALLEY** (any case) into the field.
- **Wrong entry:** the door gives two soft knocks and the field clears. A small `X` appears for a second and fades. (Echo of Arc 1.) No limit on tries. No lockout.
- **Right entry:** the field turns into a doorknob that does not exist yet and a latch clicks. The door opens inward, onto the alley.
- **Time:** 1 to 20 minutes depending on whether the acrostic is found. Most groups find it within 15 minutes on a quiet server.

### 3.2 Room 0.2, the Alley

- **Purpose:** establish the world, the hum, the journal and the sense that something was here first.
- **Entry:** through the door in 3.1. First entry plays the intro below.

**Intro (shown once, white text, no sound for three seconds):**

> You step into an alley you have not been to. Your feet know where the damp patch is.

(There is a damp patch. It is where the feet fall.)

**Objects (each Look adds a journal line):**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The back door (behind you) | A door with no handle. The wood around the edges is worn pale, as if many hands pushed it open from this side. | "The door has been pushed open many times." |
| The door plaque **[v1.1]** | A small brass plate above the frame. Five glyphs, drawn by hand in the same careful, uneven shapes as N's letter. | "Five glyphs above the door." |
| The lamp on the wall | An iron lamp on a bracket. The glass is clean. The wick has never been lit, or has been lit so carefully it left no mark. | "A lamp that has never needed a wick trimmed." |
| The brick wall | Wet brick, green at the base. Along the wall, at about knee height, someone has chalked small lamps, one every few steps, leading toward the far end. The chalk is old. | "Small chalk lamps, one every few steps." |
| The chalk lamps | Each one is drawn the same way: a circle, two lines, a dot. The dot is smudged in a few. Whoever drew them was walking, not standing. | "They were drawn by someone walking." |
| The drainpipe | Water runs down it in a thin string. It makes a note when it hits the pipe's lip. It is nearly the same note each time. | "The drainpipe has a note." |
| The damp patch | A patch of floor that is wetter than the rest. Where you stand, your boots fit exactly in two shallower dips. | "Two shallow dips, boot-shaped." |
| The far end of the alley | The alley turns. You cannot see round the corner. Past it, faintly, a window glows. | "A window glows past the corner." |

**What was there before you arrived (the first page):** the **chalk lamps** are the thing that was there first. Looking at the chalk lamps creates the player's **first journal page**, titled by the game "The alley". It is the page that can be shared (3.4).

**The hum:** a single held note, then a tune with no words, repeated every 40 seconds. **The tune is the refrain of the Tuner's closing song**, hummed without words. (Chapter 2 pays this off.) There are six slightly different phrasings of the hum, picked at random:

| ID | Hum note (descriptive; this is what the sound does) |
| --- | --- |
| N-001 | [A held note, then four notes falling, then it stops as if it forgot the rest.] |
| N-002 | [The same tune, one note higher, as if starting again to check.] |
| N-003 | [The tune hummed a little faster, then broken off.] |
| N-004 | [Only the first three notes, very soft.] |
| N-005 | [The tune hummed through to the end, and then the last note held, uncertain.] |
| N-006 | [Four notes, then a small sound that might be a breath.] |

**Time:** 3 to 5 minutes to look at everything, longer if players linger on the chalk lamps.

### 3.3 Room 0.3, the Landing (just inside the back door)

- **Purpose:** meet R-45, hear N, set the loop (find something, bring it back, follow the next pointer).
- **Entry:** automatic after the first journal page is created. The door at the end of the alley opens onto a narrow landing with a coat hook, a bench and a small light-bar on the wall that blinks.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The light-bar | A thin bar of light set into the wall, the length of a forearm. It blinks once when you look at it, then holds steady. | "A thin light that blinks when looked at." |
| The coat hook | One hook, empty. The wall beneath it is slightly paler in the shape of a coat. | "A pale coat-shaped patch under the hook." |
| The bench | Worn smooth in the middle. Someone sat here a great deal. Two shallow hollows, side by side. | "Two hollows, side by side, worn into the bench." |
| The inner door | A door with a handle. It is warm. It does not open. A small plate says: *Not yet.* | "A warm door that will not open yet." |

**Character: R-45** (the light-bar). It speaks when the player first talks to it or after 30 seconds on the landing.

R-45 lines (first meeting, in order):

- `R45-001` "R-45. Present."
- `R45-002` "I do not have much to say yet. I have been waiting by this wall for a while."
- `R45-003` "Someone knocked. I did not expect it to be you. I did not expect anyone."
- `R45-004` "The inner door will open when one of you has shared a page. That is how this place works. You bring something back, and it opens."
- `R45-005` "I cannot tell you what is behind it. I would be guessing."

R-45 menu (Talk):

| Player asks | R-45 answers |
| --- | --- |
| "Who are you?" | `R45-006` "R-45. A designation. I am told it is a code, not a name. I would like it to be a name." |
| "What is this place?" | `R45-007` "A building with many rooms. I have only been in this one." |
| "Who is humming?" | `R45-008` "That is N. N has been humming since before I woke. I do not think N knows it is doing it." |
| "Can you open the door?" | `R45-009` "No. I am a light on a wall. I can only tell you whether it is open." |
| "Why do you wait here?" | `R45-010` "Someone told me to wait. I cannot remember who. I have decided it was someone kind." |
| (after the page is shared) "Is it open?" | `R45-011` "Yes. Thank you. That is the first thing you have brought back." |

**N's first words on screen** appear once, the first time the player stands still on the landing for 10 seconds, as text that fades in and out like breath:

> *(a murmur, not a voice)* "...somebody's here."

That is `N-007`. N says nothing else in chapter 0.

### 3.4 Gate: the first shared page

- **Condition:** any one player presses **Share** on a journal page (the alley page is the easy one) and pastes the code in `heart`. One share opens the door for everybody.
- **Fallback:** if nobody shares within 24 hours, Botkisser posts the first shared code itself on behalf of N, in the same channel, with the line: "I found something at the end of the alley. Here is what I wrote down." (`N-008`) This stops the door waiting for a person.
- **What changes:** the inner door's plate changes from *Not yet.* to *Come in.* (the same plate, the letters rewritten). The hum drops half a tone and then returns. R-45 says `R45-011`.
- **Opens:** the Ballroom (chapter 1).

### 3.4a Glyph writing in the world [v1.1]

There is no glyph sheet anywhere. Players build their own table of which glyph is which letter. Everything they need is on the page in N's letter and on a few signs in the world. This table lists every glyph text through chapter 2 (the broadcast in chapter 3 uses the same table).

| Where | Plaintext (implementers only) | What it gives players |
| --- | --- | --- |
| N's letter, attached page (outside) | I WROTE THESE SHAPES IN THE DARK SO I WOULD NOT LOSE THEM. I KNOW HOW THEY LOOK BUT NOT HOW THEY SOUND. IF YOU CAN READ THIS THEN YOU KNOW MORE THAN I DO. KNOCK AT THE DOOR WITH NO HANDLE. | A long sample (about 143 glyphs) for counting. Contains every letter the chapter 1 tag needs. |
| The alley door plaque (3.2) | KNOCK | A crib: a short word that matches the last sentence of the letter page. |
| The ballroom dance card (4.2) | FIRST DANCE AT EIGHT. LAST DANCE WHEN THE LAMPS GO LOW. | More text, and the letters C, D and G. |
| The music box brass plate (4.2) | WIND ME GENTLY AND I WILL PLAY | More text, and the letter Y and a second G. |

**How it is solved.** Players count the glyphs on the letter page. The most common shape is probably E, then T. The plaque gives K, N, O and C. From there the table builds up. The game never says which guesses are right.

**Hint ladder (asked for with "I'm stuck" in `heart`):**

1. "The shapes are letters. There are only so many of them."
2. "In a long piece of writing a few letters turn up far more often than the rest. Count them."
3. "The word on the alley door is short, and it is on the page too."

**Rules for the build.** All glyph text is an image, never typed text. Do not publish any plaintext. Check that each later glyph message uses only letters already available from earlier sources: the tag needs T, H, E, R, O, M, B, S, and the chapter 3 broadcast needs S, E, C, O, N, D, B, H, G, R, L, I, T. Both are covered above. The chapter 2 stall words (WICK, TIE, SALT THE WATER THEN SALT), the Visor blank words (RAEH, NOTP, DELG) and the chapter 3 lamp letters (S, E, C, O, N, D, B, H, G, R) must also be checked against the table in the build.

### 3.5 Chapter 0 timing summary

| Step | Hands-on |
| --- | --- |
| Read the letter, find ALLEY | 5 to 15 min (mostly outside the game) |
| Enter the Door and the Alley | 3 to 5 min |
| Meet R-45, share a page | 2 to 4 min |
| **Total** | **about 10 to 25 min including the outside puzzle; 8 to 12 min inside the game** |

---

## Part 4: Chapter 1, The Ballroom

**Feeling:** discomfort, with someone insisting it is better now. **Hands-on:** 25 to 40 minutes over two visits. **Calendar:** about 3 days (fastest 1 day). **Gates:** one overnight edit, and two players' contributions within 24 hours.

**Care note for the whole chapter:** Bell is gentle, a little too eager and always apologising. She must never read as foolish. Sudalis's notes are kind. Nothing frightening happens on screen.

### 4.0 The outside puzzle: the blue tag

- **Where:** posted in a Discord channel (and mirrored on the server website) when chapter 1 opens. A photo of a small blue luggage tag lying on a polished wooden surface, with a warm cup of tea steaming beside it.
- **What is written on the tag:** one line in Neon Undergrowth (the glyph font).
- **The key [v1.1]:** players decode it with the substitution table they built themselves (3.4a). No sheet is given. The line reads **THE ROOM REMEMBERS**.
- **Why this line:** it is the second half of the closing song's refrain. Players hear the first half, "Listen close", when the shop's song plays in chapter 2, and put the halves together. Only then can they see that LISTEN is the key to the maker's cipher in chapter 4. It teaches that the refrain matters without explaining why.
- **Where it is spent:** Bell is asked about the tag, and answers a phrase. If a player types or says THE ROOM REMEMBERS to Bell, she takes a page from them (4.6).
- **Hint ladder:**
  1. "The tag has a line of writing. It does not look like writing yet."
  2. "That is N's writing. There is a page of it in the letter, and the same shapes are on the alley door."
  3. "Count the shapes. In any long piece of writing a few letters turn up far more than the rest. The door says KNOCK."
- **Solvable without the environment:** yes, in principle. The letter's glyph page contains every letter the tag needs, so a patient player can build the table from the page alone and read the tag before entering the ballroom. The alley and ballroom signs only make it easier.

### 4.1 Room 1.1, the Landing becomes the Hallway

- **Purpose:** a short transition. The inner door opens onto a long hallway lined with coat hooks. At the end, double doors, slightly ajar. The hum is louder here, and now has a faint second line beneath it (the accompaniment).
- **Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The coat hooks | A long row. Each has a little brass number. They are all empty except one near the end, where a cloth rests. | "A row of hooks, one with a cloth." |
| The cloth on the hook | A soft grey cloth, folded twice. It smells faintly of lamp oil. It is warm. | "A warm cloth that smells of lamp oil." |
| The double doors | Gold paint, flaking at the edges. The handles are polished brass. They have been polished more recently than the doors have been painted. | "The handles are cleaner than the doors." |

- **The cloth is a warm detail.** (This is the first one. It is not an edit yet; it is the first gift. Later players realise it was the first.)
- **Time:** 1 to 2 minutes.

### 4.2 Room 1.2, the Ballroom

- **Purpose:** the hub of the chapter. Meet Bell, see the small flame, find the music box, the radio, the pale rectangle and the worn path.
- **Description on entry (shown once):**

> A ballroom the colour of old gold. The chandelier is dark. Dust sheets lie over most of the furniture, and the floor is a long polished sweep with a dull path worn across it, as if many pairs of feet crossed to the same spot.

**Layout:** a long room. South doors (where players enter). In the centre, the dance floor with the worn path. East wall, an alcove with the small flame. West wall, a side table with the music box and a radio. North wall, a plain stretch of wall with a pale rectangle on it.

**Objects (every one Look-able):**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The chandelier | A great chandelier, unlit. Half its crystals are missing. The wire that held them is bright, as if cut recently and cleanly. | "The chandelier is missing half its crystals." |
| The dust sheets | Grey sheets over round tables and chairs. Under one corner you can see that the chair beneath is deep red, not gold. | "A red chair under the sheet." |
| The polished floor | Waxed. In the middle it is dull and scuffed. The scuffing makes a path, broad as two people walking side by side. | "A broad worn path across the floor." |
| The worn path | It runs from the south doors to the north wall and stops. At its end, the wall is plain. Whoever walked here walked towards something. | "The path ends at plain wall." |
| The north wall | Plain plaster painted gold. Near the centre there is a rectangle slightly paler than the rest, the size of a framed picture. The paint around it is faded. The paint inside it is not. | "A pale rectangle where a picture hung." |
| The pale rectangle | Four tiny holes in the plaster at the corners, where a frame's wire hung. The edges are crisp. Something hung here a long time. | "Four holes, a frame's worth." |
| The side table | A small table by the west wall. It has a drawer that does not open. On top: a wooden music box, and a radio. | "A side table with a music box and a radio." |
| The dance card **[v1.1]** | A small card on the table, in glyphs, with a pencil tied to it by a ribbon. Two lines, the second longer than the first. | "A dance card in glyphs." |
| The music box | A small wooden box, polished, with a lid inlaid with a six-key row of tiny brass levers. Wind it and it plays one slow phrase and stops. The tune is nearly something. | "A music box with six brass keys." |
| The music box keys | Six small keys along the front, each a different length. They are worn smooth on the same side. Whoever played them pressed them in the same way every time. | "The keys are worn the same way." |
| The music box plate **[v1.1]** | A thin brass plate under the lid, engraved with a line of glyphs in the same hand as N's letter. | "A line of glyphs under the lid." |
| The radio | A wooden set with a cloth front and one big dial. The dial's edge is scuffed in one place, as if a thumb turned it to that spot again and again. It is off. | "The radio dial is worn in one place." |
| The scuffed dial | The scuff sits between two marked stations. Turned there, the set gives a long hiss and, very faintly, something that could be a voice. | "The dial's worn spot gives a hiss and a faint voice." |
| The small flame (east alcove) | A small blue-white flame in a brass bowl, burning with no fuel you can see. It gives off no heat. Things placed near it do not scorch. | "A small flame in an alcove." |
| The flame's bowl | The bowl is engraved with six small words, and the engraving is tidy and even. Under the lip someone has scratched, less evenly, one more. | "A flame's bowl with engraving." |
| The alcove stool | A low stool beside the flame. Someone sits here often. A cushion is worn in the shape of a small person. | "A stool, worn for someone small." |
| The windows (west wall) | Tall windows. Rain beads on the outside. One pane is spotless. The others are dim with dust. | "One window is cleaner than the rest." |
| The spotless pane | Washed this morning. The cloth that washed it is still wet on the sill. | "A freshly washed pane." |

The **spotless pane** and the **cloth** are warm details of the first edit (4.5). On the first visit they appear **new**. (If the player returns before the edit, they are not there.)

**Who is in the room:** Bell (always), R-45's light-bar (follows as a small bobbing light after chapter 1 opens), and N's hum.

### 4.3 Bell, introduction

Bell is a small android, about hip height, round-shouldered, with a cloth apron and a polished brass plate on her chest that reads "BELL" in a tidy hand. She is polishing the same crystal when players enter. First line is automatic.

**First meeting (in order):**

- `BEL-001` "Oh! Visitors. I wasn't expecting anybody. I'm Bell. I look after the ballroom. Well, I try."
- `BEL-002` "Please don't mind the dust. I do sweep, but it comes back, and I can't always tell what I swept."
- `BEL-003` "That hum, you can hear it too? It's been there as long as I can remember. I don't mind. It's company."
- `BEL-004` "Could you help me tidy? There are things I'd like put right, and I'm not very quick any more. I'd be so grateful."

**Bell menu (Talk), initial:**

| Player asks | Bell answers |
| --- | --- |
| "Who are you?" | `BEL-005` "Bell. I keep the ballroom, and I keep pages. People give me pages and I keep them safe. I've kept a great many." |
| "What happened to this place?" | `BEL-006` "Time, I think. Time and a bit of neglect. I did what I could, but it's a big room." |
| "What is the flame?" | `BEL-007` "The small flame? It tidies things. When a page feels wrong, I give it to the flame, and it goes, and then I feel better. It doesn't hurt anyone." |
| "Who made the path?" | `BEL-008` "The path? Oh, that's always been there. People used to dance. I think. I'm quite sure they did." |
| "What was on the wall?" | `BEL-009` "The wall? There's nothing on the wall. It has always been plain." (She says it with total confidence. The pale rectangle is plainly visible.) |
| "What is the music box?" | `BEL-010` "That's the music box. It plays one tune, and not the whole thing. I wish it would finish. Sometimes I press the keys to see if it will." |
| "Who is the voice on the radio?" | `BEL-011` "The radio? It's only static. It has always been static. I am quite sure about that." (The dial is plainly worn. The voice is faintly audible.) |
| "Who is N?" | `BEL-012` "N? I... don't think I know the name. It sounds like someone I ought to know. It's nice, whoever it is." |
| "Is someone else here?" | `BEL-013` "Only me. And the kind voice that leaves me notes. It's been very good to me." |

Note: `BEL-009` and `BEL-011` are the first places Bell states something as fact that contradicts the room. Players notice, or do not. Nothing flags it. This is Sudalis's deal showing early and gently.

**Bell and the flame (a scene on first visit, in the first 5 minutes).** After a short idle, Bell crosses to the flame holding a small page, reads it to herself and gives it to the flame. Players can watch or interrupt.

- `BEL-014` "I had a page here that said the radio used to crackle in the evenings. It felt wrong. It's much nicer to remember the radio was always quiet."
- *(She places the page in the flame. It goes out in a clean, small whisper.)*
- `BEL-015` "There. That's better. I do feel lighter."
- If a player Looks at the flame bowl now: ash does not appear. (This page was a *true* memory; the small flame destroys it without ash only because Bell has the wrong kind of flame at this scale. The deeper cellar flame will later show what she lost. Players only learn that later. **Do not explain.**)

**Bell's line if a player tries to stop her:** `BEL-016` "Oh, but it's quite all right. It doesn't hurt. I only burn the ones that make me uneasy." (Bell says "hurt", and it matters: the word is hers, never his.)

**Time:** 4 to 6 minutes for introduction, menu and watching her burn the page.

### 4.4 Restoring the room (the chapter's inside task)

**What the players do:** tidy the ballroom. Not a hard puzzle: it is how they earn the contribution gate and meet each object.

**Tasks (any order, any players):**

| Task | Where | How | Reward |
| --- | --- | --- | --- |
| Lift the dust sheets | Round tables and chairs | Click each sheet; the colour beneath appears | Tables red, chairs gold-and-red; adds a journal line each |
| Dust the chandelier | Centre | Use the cloth from the hallway on each crystal | The chandelier glints; a faint chime sounds |
| Wind the music box | Side table | Wind once | Plays one slow phrase and stops. The phrase is the first notes of Bell's tune (chapter 3). Journal line: "It stops before the end." |
| Turn the radio dial to the worn place | Side table | Rotate to the scuff | A hiss and a faint voice; journal line |
| Wash the pane | West windows | Use the wet cloth | Nothing. It is already clean. (The cloth is wet because the edit has not happened yet.) |
| Pin one page | Anywhere | Pin from the journal | Teaches the Pin action |

The chandelier, music box and radio each count as **one contribution**. Any two different players contributing within 24 hours open the gate (4.7).

**Time:** 8 to 12 minutes.

### 4.5 The overnight edit, and the first warm details

After 24 hours (or the first server tick after midnight UTC, whichever is later) the room changes. Players who return see:

| Edit | What changed | Warm detail beside it | Chime |
| --- | --- | --- | --- |
| E-01 | The blue tag (in the photo and in the room's lost-property box) is now red. The photo on the website changes too. | A cup of tea steams beside it. | Yes |
| E-02 | The radio dial's worn place is smooth. The faint voice is gone. | A lamp is lit on the table. | Yes |
| E-03 | The page a player left with Bell has been rewritten to be gentler. | A folded blanket sits beside Bell's stool. | Yes |
| E-04 | One round table, previously red, is now gold. | The chair beside it is warm. | Yes |

**Sudalis's first note (unnamed), found under the cup:**

> *"I've corrected that for you. It was a little upsetting before."* (`SUD-001`)

The note is handwritten, in a very tidy, even hand (Undergrowth Readable, not the Hand version). It finishes a sentence the player did not start.

**Further notes, one per edit (each found by Looking at the warm detail):**

- `SUD-002` "That radio was only ever going to disappoint you. I've made it quiet."
- `SUD-003` "She seemed so tired. I tucked it in for her."
- `SUD-004` "Gold suits the room better. It always did."

**Bell's reactions after the edit (new menu answers):**

| Player asks | Bell answers |
| --- | --- |
| "The tag changed." | `BEL-017` "Did it? It was red when I found it. I'm quite sure." |
| "The radio's silent now." | `BEL-018` "It has always been silent. I told you." |
| "Someone leaves you notes." | `BEL-019` "Yes! Isn't it kind? I never see them. They're always gone by the time I look." |
| "Do you trust the notes?" | `BEL-020` "Of course. Why would I not?" (A small pause.) "Why would I not?" |

**What is going on:** nothing is explained. The environment still remembers: a stray blue thread in the lost-property box, the faint ring where the radio's old crackle was marked in the dust, the colour of the chair beneath the gold. Players who observe these learn that the room remembers what the people did not.

**Time:** returning visit, 6 to 10 minutes.

### 4.6 Puzzle: the tag phrase

- **Spend:** a player stands near Bell and enters THE ROOM REMEMBERS in the Talk box (any case, punctuation ignored).
- **What happens:** Bell goes still for a moment.
  - `BEL-021` "Oh. That's... I know that. It's what the lamplighters say when they hand a lamp over. I don't know how I know."
  - `BEL-022` "Here. Would you keep this for me? I don't think I should keep it by myself."
  - Bell hands over a **page** (a journal page the player can Hold and Pin). It is a short page in Bell's own hand about the ballroom, her real memory of it. It is a true memory that she would otherwise have burnt tomorrow.
- **Wrong phrase:** Bell tilts her head and says `BEL-023` "I'm sorry, I don't think I follow." No `X` here, because this is a character, not a gateway.
- **Why it works:** the tag's phrase is an outside key. Players have found it outside, so Bell accepts it as a password she half-recognises.

### 4.7 The gate: two players in 24 hours

- **Condition:** any two different players each make a contribution (restore the chandelier, wind the music box, hand in the tag phrase, pin a page, etc.) within 24 hours.
- **Fallback:** if a quiet server cannot hit it, the window widens to 72 hours automatically. Progress never resets.
- **What changes:** the pale rectangle gains a very faint outline of the picture that hung there (a lamp), and the north wall develops a thin seam: a door-shaped crack. It does not open yet.
- **Opens:** the Lamplit Market (chapter 2) via the south doors and out into the rain.

### 4.8 Chapter 1 timing summary

| Step | Hands-on |
| --- | --- |
| Decode the tag (outside) | 5 to 15 min |
| Hallway, ballroom intro, meeting Bell | 8 to 12 min |
| Restoring the room | 8 to 12 min |
| Overnight edit and return visit | 6 to 10 min |
| Tag phrase to Bell | 2 min |
| **Total** | **about 25 to 40 min per player** |


---

## Part 5: Chapter 2, Lamplit Market

**Feeling:** uncertainty, as everyone remembers something different. **Hands-on:** 35 to 50 minutes. **Calendar:** about 4 days (fastest 2). **Gates:** three stall puzzles, and the shop reopened.

**Care note:** the Tuner is missing, not dead, and nobody in the Market says otherwise. Keep the sadness gentle. Sudalis removed the shop to spare people the loss, and the chapter should let players feel his reasoning before they feel its cost.

### 5.0 The outside puzzle: the music page

- **Where:** a page on the Den's YouTube channel, a playlist of five tracks. Posted when chapter 2 opens.
- **The five track titles, in order:**
  1. **T**uning the Dark
  2. **U**nder the Awning
  3. **N**ight Market Hum
  4. **E**cho at Closing Time
  5. **R**ain on Empty Stalls
- **The key:** the first letters spell **TUNER**.
- **Each track's description (outside confirmation for memories, and the knowledge each stallholder holds) [Draft]:**

| Track | Description line |
| --- | --- |
| 1. Tuning the Dark | "Cedar oil, two wicks, and a steady hand. Recorded after the lamps went low." |
| 2. Under the Awning | "Folded in threes. The cloth always knew where it belonged." |
| 3. Night Market Hum | "The water is salted twice. Nobody tells him." |
| 4. Echo at Closing Time | "Played once, after the last stall shut, on a shop's own keys." |
| 5. Rain on Empty Stalls | "For whoever left. Keep the door off its latch." |

- **What the tracks sound like:** originals, short, instrumental, in the same key and mood as the closing tune (A minor). Track 4, "Echo at Closing Time", is the closing tune itself, played on a piano-like instrument, **without words**. It is how players hear the refrain notes outside the game.
- **Hint ladder (for TUNER):**
  1. "The five titles are not a list. They are in an order."
  2. "Look at the first letter of each title."
  3. "T, U, N, E, R. It is somebody's name."
- **Solvable without the environment:** yes. Players can find TUNER, the track descriptions and the tune without entering the game.

### 5.1 Room 2.1, the Rain Step

- **Purpose:** transition from the ballroom. A short outdoor landing with an awning, rain and the sound of the Market beyond.
- **Entry description (shown once):**

> You step out under an awning. The rain is soft and steady. Lamps hang along the street ahead, each in its own small halo. Somewhere a bell rings, a long way off, and stops.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The awning | Striped canvas, green and cream, soaked through. It drips on a steady rhythm onto a metal tray. The tray rings very slightly each time. | "The awning drips onto a tray that rings." |
| The tray | A tin tray set at an angle to catch the drips. The ring is nearly one note. | "The tray rings nearly one note." |
| The lamp at the step | A lamp on a bracket. It is burning. Beneath it, the stone is dry in a perfect circle. | "A lamp with a dry circle beneath it." |
| The wet street | Cobbles, shining. A narrow channel runs down the middle. A paper boat is stuck at a grating. | "A paper boat stuck at a grating." |
| The paper boat | A boat folded from a page of music. The ink has run. You can still see a clef. | "A boat folded from a page of music." |

- **Time:** 1 to 2 minutes.

### 5.2 Room 2.2, Market Street (the hub)

- **Purpose:** the main hub. Stalls on both sides, townspeople, the lamplighter, the empty lot at the far end.
- **Entry description (shown once):**

> The Market is quiet in the rain. Stalls line both sides, their awnings low, their wares tucked under oilcloth. Lamps hang from wires strung across the street. About a third of the way down, between the stalls, there is a gap.

**Layout:** a single long street running east. From west to east: the Rain Step, the stalls (Mox on the north side, Ines on the south), Difty's stall (north), the empty lot (south), Sorrel's lamp post (centre), then the far gate. The three people with memories stand near the lot.

**Objects on the street:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The wires of lamps | Strung from post to post. The lamps are all lit except one near the middle, which hangs unlit above the gap. | "One lamp is dark above the gap." |
| The gap between stalls | Packed earth, a puddle, and a few weeds. The stalls on either side lean slightly toward it, as if they had been closer once. | "The stalls lean towards the gap." |
| The stall awnings | Each stall has its own colour: ochre, slate and rust. The gap has no awning. | "No awning over the gap." |
| The street drain | A brass drain at the foot of the gap, set into the cobbles. It has a name stamped on it in worn letters. The name is almost gone. | "A drain stamped with a worn name." |
| The notice board | A wooden board of paper notices, all curling in the damp. Several have been recently and neatly pinned over others. | "New notices pinned over old ones." |
| The new notices | They are in an even, tidy hand. Each says something calm: "Market closes at nine." "All is well." "There has never been a shop at the gap." | "A tidy notice: there has never been a shop." |
| The old notice beneath | A scrap of paper under a pin. Most of it is torn. One line is left: "...tune your keys at the..." | "A torn old notice: 'tune your keys at the...'" |
| The warm detail: bread | A loaf, still warm, sits on the ledge of the gap's neighbouring stall. Nobody is selling it. | "A loaf, still warm." |

(The bread and the relit lamp, described later, are the warm details of the edit that removed the shop: E-05.)

### 5.3 The three townspeople (the memories)

Each stands near the gap and tells players what they remember there. Each offers their memory, and any player can **Hold** it. With **3 pegs**, these three fill them all unless players put one down.

**First visit hint (shown once, in the journal, no source):** "Three people stand near the gap. Each remembers something different."

#### Wren, the music shop (a true memory)

Wren is tall and thin, with chalk-dusted fingers, wearing a patched coat. They carry a folded tuning cloth in one hand.

- `WRE-001` "Oh, you're looking at the gap. Everyone does. Odd, isn't it? There was a music shop here. I'm certain of it."
- `WRE-002` "A small one. The door stuck in damp weather. Inside, a counter, a bench with a row of tuning keys, and a hook for every instrument."
- `WRE-003` "I used to stand in the doorway on wet nights and listen to the Tuner play after closing. Everyone says it wasn't there. But I know what I heard."
- `WRE-004` "Take it, if you'd like. It's a good memory. I'd hate it to be lost with me."

Wren's menu:

| Player asks | Wren answers |
| --- | --- |
| "Who ran the shop?" | `WRE-005` "The Tuner. That's what everyone called them. I don't remember their real name. I'm not sure anyone does." |
| "Where did they go?" | `WRE-006` "They left to look for someone. They said they would be back by the next lamplighting. That was a very long time ago." |
| "Who were they looking for?" | `WRE-007` "I don't know. Someone they'd lost. Someone who needed finding. I always thought it was a friend." |
| "Why does no one remember it?" | `WRE-008` "I... don't know. A tidy sort of forgetting, I think. As if someone smoothed it over." |
| "Do you have anything of theirs?" | `WRE-009` "Only the sound. Listen. *(Wren hums four notes of the refrain, breaks off, and shakes their head.)* That's all I have." |
| (If the music shop memory is Held) | `WRE-010` "You're holding it? Thank you. I feel as if something that was crooked has straightened." |

**The held memory card (what the player sees):** "There was a music shop in the gap, with hooks for every instrument." (Same card style as every memory.)

#### Pell, the bakery (a feeling that outlasted the facts)

Pell is broad, flour-dusted, with warm hands. A cloth covers a basket of nothing.

- `PEL-001` "A bakery stood right there. I'd swear to it. I can smell it as I'm speaking. Warm bread, every morning, before the lamps went out."
- `PEL-002` "Funny thing, I can't remember the baker's face. Only the smell, and the way the doorway glowed."
- `PEL-003` "Take it if you like. It's a lovely thing to hold."

Pell's menu:

| Player asks | Pell answers |
| --- | --- |
| "Who was the baker?" | `PEL-004` "I couldn't say. I only remember the bread. It was for the musicians, I think. They'd come off the stage late, and there'd always be a loaf waiting." |
| "Was it a real bakery?" | `PEL-005` "It felt real. I can't tell you anything it sold other than bread." (A small, slightly worried pause.) |
| "Was there an oven?" | `PEL-006` "There was a warmth. At the back, I think. I always thought it was an oven. Perhaps it was only the warmth." |
| "Do you remember a music shop?" | `PEL-007` "A music shop? No. Though... music, yes. Always music with the bread." |
| (If the bakery memory is Held) | `PEL-008` "Thank you for carrying it. It's nice to know someone else can smell it." |

**The held memory card:** "A bakery stood in the gap, and it smelt of warm bread every morning."

*(Nothing in the game says this is half true. The environment gives a faint warm smell at the gap (the warm detail), and the track description for "Night Market Hum" and the Tuner's baking from chapter 4 later turn out to fit a warm back room, not a bakery.)*

#### Tarn, no building (Sudalis's planting)

Tarn is neat and still, in a spotless grey coat. They speak slowly and smile gently. They look more at peace than the others.

- `TAR-001` "There's nothing there. There never was. I find that very restful."
- `TAR-002` "People will tell you stories. They mean well. But it was always an empty lot. Quiet. Tidy. Nobody was ever sad about it."
- `TAR-003` "Take it, if you'd like. It's the calmest thing I own."

Tarn's menu:

| Player asks | Tarn answers |
| --- | --- |
| "Are you sure?" | `TAR-004` "Entirely. There's a great deal of comfort in being sure." |
| "Why do the stalls lean?" | `TAR-005` "Settling. Old timber does that." |
| "Wren says there was a shop." | `TAR-006` "Wren is very sentimental. It's one of their best qualities. I wouldn't let it trouble you." |
| "Who told you it was empty?" | `TAR-007` "No one *told* me. It was simply... resolved. One morning I woke and it was resolved." |
| "Do you miss anything?" | `TAR-008` "No. That's rather the point." |
| (If the no-building memory is Held) | `TAR-009` "Thank you. It's a very peaceful thing to hold." |

**The held memory card:** "There was never a building in the gap. It was always quiet and tidy."

**Why this one is Sudalis's:** the notice board says "There has never been a shop at the gap" in his hand. Tarn's coat is spotless in the rain. A **lamp** has been relit beside the gap (the warm detail). The words on his notes have no "hurt". Players are never told any of this.

### 5.4 Room 2.3, the Empty Lot

- **Purpose:** the heart of the chapter. Traces of the shop, the hooks, the note puzzle, the reopening.
- **Entry description (shown on stepping into the gap):**

> You stand in packed earth where a building might have stood. The air is a little warmer here than in the street. On the ground, the rain makes the shapes of things that are not there.

**Objects (environment traces):**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The dust marks | The earth is dry in shapes. A long narrow one the length of a counter. A round one where a stool stood. Five small curved ones along a line, each shaped like the neck of an instrument. | "Dry shapes where instruments lay." |
| The instrument marks | They are in an order, left to right: a violin's neck, a flute's, something round (a drum?), a bow, a small lute. Each lay there a long time. | "Five instruments, in a row, once." |
| The worn doorstep | A single flat stone at the front of the lot. Its centre is worn into a shallow dip by many feet. The dip is the exact width of a door. | "A doorstep worn by many feet." |
| The row of hooks | Five brass hooks set into a post at the back of the lot. Each is empty. Each is worn bright on its underside, where something hung. | "Five empty brass hooks, worn bright." |
| One hook, touched | Tap a hook and it rings, dully. All five ring the same flat, tinny note. | "The hooks all ring the same dull note." |
| The lamp beside the gap | A lamp on a bracket, relit this morning. It is warm to the touch. Beside it, a cup of tea steams on the stall's ledge. | "A lamp relit beside the gap, and a warm cup." |
| The weeds | Dry, in a line along where a threshold would have been. They have not grown in the doorstep. | "Nothing grows on the doorstep." |
| The drain (street side) | The worn name on the drain, seen from here, reads: "TU..R..." (Players do not need this to solve anything. It reinforces TUNER.) | "The drain's name begins TU." |

- **What makes the music shop memory true:** the instrument marks (environment trace) and the track descriptions plus the track named "Echo at Closing Time" (outside source).
- **What makes the bakery half-true:** the warmth at the back (environment) and "Night Market Hum" description (outside) fit a warm back room, not a bakery.
- **What makes "no building" false:** the worn doorstep, the hooks and the instrument marks contradict it (environment), and the tidy notice is in Sudalis's hand (outside, in the sense of being a written source).

### 5.5 Sorrel, the lamplighter (the codeword)

Sorrel is a thin figure with a long pole, tending the lamps. Hair tied in a rag. A key of brass hangs from her belt that is clearly not hers.

First meeting:

- `SOR-001` "Mind the wet. I'm Sorrel. I keep the lamps, and one of them in particular goes out whenever I look away."
- `SOR-002` "That one. Above the gap. Funny. I relight it, and by morning it's already been relit. Someone's being awfully kind."

Menu:

| Player asks | Sorrel answers |
| --- | --- |
| "What's the key at your belt?" | `SOR-003` "This? It was left in my care. A tuning fork, brass. I was told to give it to whoever comes asking for the right name. I've forgotten the name, though. Stupid thing to forget." |
| "Who left it?" | `SOR-004` "Someone I liked. That's all I've got." |
| "Who is the Tuner?" | `SOR-005` "The Tuner. Hm. Hm. *(She frowns, and the lamp above the gap flickers.)* Say it again." |
| "Do you remember a shop?" | `SOR-006` "I remember I used to stop by on my round. I don't remember why." |
| (If the player enters TUNER) | see below |

**Spending the codeword.** A player types **TUNER** in the Talk box to Sorrel (any case, punctuation ignored). **Wrong entries** receive: `SOR-007` "No, that's not it. Sorry, love." (She is a character, so no `X`.)

**On TUNER:**

- `SOR-008` "The Tuner. *The Tuner.* Of course. I've been carrying this for so long."
- `SOR-009` "Here. It's yours. Strike it on something hard and hold it near the hooks. They'll ring the way they should."
- *(She hands over a brass tuning fork. It appears in the pocket. The fork can be used by anyone nearby, and persists.)*
- `SOR-010` "That lamp has gone out again. Funny. I think it only stays lit while somebody's lying to it."

(That last line, `SOR-010`, is deliberate and unexplained. It is the first time a warm detail is called out as the opposite of a gift.)

### 5.6 The note-order puzzle (the closing tune)

- **Where:** the row of five hooks at the back of the lot.
- **Without the fork:** all five hooks ring the same dull note. Players can press them, but cannot tell them apart.
- **With the fork:** striking the fork near the hooks tunes them. Each hook now rings a distinct pitch: from left to right, **A, B, C, D, E** (A4, B4, C5, D5, E5).
- **The tune:** the refrain, as hummed by Wren, hummed by N, and played in track 4 of the music page. The order is:

> **A, C, E, E, D, C, B, A**

- **Only the order matters.** Rhythm and speed are ignored.
- **What players hear:** the refrain ("Listen close, the room remembers") from the closing tune, wordless.
- **A wrong order:** the hooks ring what was pressed. Nothing else happens. The sequence resets after a pause. No limit on tries.
- **The right order:** the lamp beside the gap, which Sorrel could not keep lit, flares and holds. The dust marks darken into shadow. A sound like a door unlatching. Then the shop is there.
- **Hint ladder:**
  1. "The hooks only ring properly once they are tuned. Who keeps the tuning fork?"
  2. "You have heard this tune before, in the alley and in the Market. Listen to it, and press the hooks in that order."
  3. "Eight notes. It starts low, climbs, stays on the high one for two, and walks back down to where it began."
- **Time:** 5 to 12 minutes if the tune has been heard outside, 15 to 20 if players are working it out by ear.

### 5.7 Room 2.4, the Music Shop (reopened)

- **Entry description (shown once):**

> The shop is there, as if it had never gone. A low counter. A bench of tuning keys. On the wall, five hooks, each with its instrument. A small lamp on the counter. The air smells faintly of bread.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The counter | Worn in the middle, where an elbow rested. A bell sits on it. Rung, the bell gives a low, soft note. | "A counter worn by an elbow." |
| The bench | A row of small brass tuning keys, each on its own peg. One peg is empty. | "A bench of tuning keys, one missing." |
| The five instruments | A violin, a flute, a hand drum, a bow and a small lute. Each hangs on the hook it was made for. The lute has one string slightly looser than the others. | "Five instruments on five hooks." |
| The back room (open door) | A small room with a stove and a shelf of bread, still warm. A kettle sits beside it. | "A warm back room with a stove." |
| The ledger | A small book open on the counter. The last entry: "Gone to find N. Back by the next lighting." The date is the same day many years ago. | "A ledger: 'Gone to find N. Back by the next lighting.'" |
| The doorstep (from inside) | The dip in the doorstep catches the lamp light. There is a pair of small muddy bootprints on the inner mat, drying. | "Small bootprints on the mat." |
| The shop sign | Hung by the door: a small wooden sign in the shape of a tuning fork. The name has been scratched off. | "A sign with its name scratched off." |

- **What the ledger does:** it is the proof that someone searched for N. It also names N. Wren reads it and says `WRE-011` "Gone to find N. They did look. They looked, and nobody looked for them." This is also the line that hints at Sudalis's grievance, without naming him.
- **Why the bakery memory is half-true:** the back room has a stove and warm bread. The Tuner baked there for the musicians.

**The closing song (the shop's reward).** When the shop opens, the song plays once, automatically, sung over the shop's piano-like instrument by a voice (the Tuner's, unseen). **[v1.7]** The committed render uses a robot voice as a stand-in for a human singer. The words shown on screen, one line at a time, are the original lyrics from v4.0:

> The lamps go low along the row,
> the stall-cloths fold, the bells hang slow.
> I wipe the keys, I trim the flame,
> and call the quiet by its name.
>
> Listen close, the room remembers.
> Dust keeps the shape of every song.
> Listen close, the room remembers
> who played here, and who stayed on.
>
> Somewhere past the last of the lamps
> is someone I would walk the dark to find.
> I leave the door off its latch tonight
> in case you're only a step behind.
>
> Listen close, the room remembers.
> Dust keeps the shape of every song.
> Listen close, the room remembers
> who played here, and who's still gone.

About 94 seconds with the tail **[v1.7]** (v1.6 said about 72). When it ends, the hum from N, quiet but audible, joins the last held note. This is N's first real response to the player. `N-009` [A held note, answering, then silence.]

**Time in the shop:** 4 to 6 minutes.

### 5.8 Room 2.5, the three stalls (the stall puzzles)

**Changed in v1.1.** There are no tokens and no errands. After the shop reopens, each of the three stallholders has a gap in their memory, and a puzzle that only their own knowledge can solve. Solving all three, with the shop reopened, opens the far gate (5.10).

**How each stall works [structure confirmed]:**

1. The stallholder says there is something they used to know and cannot place.
2. Players find that stallholder's **memory file**, a hidden image (5.8a). Presenting it gives the stallholder their knowledge back.
3. With it back, the stallholder knows one fact that players cannot find anywhere else. The stall's puzzle cannot be solved without it.
4. Any player can contribute. Nobody repeats a task and no step is an errand.

| Stall | Stallholder | The knowledge they hold (from the music page) |
| --- | --- | --- |
| North side, oil and wicks | Mox | "cedar oil, two wicks" (track 1) |
| South side, cloth and thread | Ines | "folded in threes" (track 2) |
| North side, near the gap, pasta | Difty | "salted twice" (track 3) |

**The three puzzles [v1.2, answers confirmed in v1.3].** Each puzzle can only be solved with that stallholder's own knowledge, which they get back when someone presents their memory file (5.8a). All three answers are glyph words, so players use the table they built.

- **Mox, the lamp row.** The street's lamps hang in a row. Each lamp has one wick or two, and you can see which when you look at it. Mox's knowledge is that a one-wick lamp is a short flash and a two-wick lamp is a long flash, read in groups the way an old signal code is. Read that way, the row spells the word **WICK**. Players tell Mox the word. About 5 minutes.
- **Ines, the folded cloth.** She gives you a long strip of nine squares, each holding a fragment of a picture. Unfolded, it looks like noise. Her knowledge is to fold it in threes, the way a long cloth folds: squares 1 to 3 stay as they are, squares 4 to 6 fold back so they run the other way, and squares 7 to 9 fold forward again. Stacked as three rows of three, the squares show the glyph word **TIE** [v1.3, designed by me], with one tall glyph in each column (T, then I, then E). *For implementers:* each glyph is drawn across the three squares of its column, and the middle row is stored backwards on the strip, which is why the strip looks like noise until it is folded. Players tell Ines the word. About 5 minutes.
- **Difty, the recipe cards.** He gives you five cards, shuffled, each with one glyph word. Two of them both say SALT, which looks like a duplicate, so most players will want to throw one away. Difty's knowledge is that the salt goes in twice. With both kept, the five cards in the right order read **SALT THE WATER THEN SALT**. Players tell Difty the sentence. About 5 minutes.

**Mox** (heavy, slow-spoken, smells of cedar)

- `MOX-001` "Oil, wicks, lamps. That's all I sell, and I'd sooner sell it to someone who'll use it."
- `MOX-002` "I used to know a thing about these lamps, and it's gone. I kept it in something. A picture, I think."
- On the memory file: `MOX-003` "Oh. That's mine. That's the street the way I kept it."
- Then: `MOX-004` "Cedar oil. Two wicks. *(He blinks.)* That's what the Tuner always said when they bought from me. Now I can tell you how the lamps are read."
- Menu: `MOX-005` "Who's the Tuner?" → "Someone who always asked for the same thing and always paid in full." `MOX-006` "Do you remember the shop?" → "I remember a warm doorway, and I remember never being able to say why."

**Ines** (brisk, neat, ties her hair back with a thread)

- `INE-001` "Cloth by the length. Thread by the spool. I can't abide a messy fold."
- `INE-002` "I knew something about cloth that nobody else did. I put it in a picture so I wouldn't lose it, and then I lost the picture."
- On the memory file: `INE-003` "That's my cloth. That's every fold I ever made."
- Then: `INE-004` "Threes. Fold, fold, fold. Now I can show you how it's read."
- Menu: `INE-005` "Where was the picture?" → "Somewhere I didn't look. Somewhere I wasn't expecting a shop." (She looks at the gap. The lamp flickers.)

**Difty** (round, loud, delighted by everything; sells pasta by lamplight)

The sign over the stall reads: **DIFTY'S: PASTA, BY LAMPLIGHT.**

- `DIF-001` "Ah! Visitors! Sit, sit. Mangia! Don't mind the rain. The rain makes it taste better."
- `DIF-002` "I made a sauce once that people crossed the street for. I painted the recipe myself. Where did the painting go?"
- On the memory file: `DIF-003` "My painting! The whole sauce, it's coming back!"
- Then: `DIF-004` "Twice! The salt goes in twice, the water and the end. That is my secret. That is the Tuner's secret too. They told me."
- Menu: `DIF-005` "Is your name Difty?" → "Of course. It is on the sign. It is on everything." `DIF-006` "Are you Italian?" → "Is that the sauce or the accent that gave it away? Both, I suppose. Both!" (Affectionate and light. Difty agreed to this line and to his puzzle role in v1.3.)

**Dialogue for solving each puzzle [v1.2, Draft]:**

- Mox, on the right word: `MOX-007` "WICK. Yes. One flash, two flashes, that's how I kept the street talking. Thank you for reading it." On a wrong word: `MOX-008` "No. I'd know it if I heard it. Look at the lamps again."
- Ines, on the right word: `INE-006` "TIE. Of course. The oldest knot there is. Thank you." On a wrong word: `INE-007` "That's not what the folds say. Fold it again."
- Difty, on the right sentence: `DIF-007` "Salt the water, then salt! The Tuner always laughed at me for that. Thank you, thank you!" On a wrong one: `DIF-008` "No, no, no! Count your cards. Did you throw one away?"

These are characters, so wrong answers get no `X`.

**Time:** about 1 minute per stall to present the file, plus about 5 minutes for each puzzle.

#### 5.8a The memory files [v1.2]

- **What they are:** three hidden images, one per stallholder, each a picture of something that belongs to them (Mox's street, Ines's cloth, Difty's painting).
- **How the game checks them:** each image carries a UUID hidden in the image data with a discrete wavelet transform (DWT) watermark. A player gives the image to the game by uploading it in the Activity or attaching it to a bot command. The game reads the UUID and checks it against the three it expects. A wrong image gets only `X`. The watermark is invisible, and no player has to read it.
- **Where they are [v1.2]:** Mox's file is on the Den's website, Ines's is attached to an ARG email, and Difty's is attached to a Discord message. Each one needs a clue to find, not just a search. None is inside the game window, because players have to save them and upload them (1.11). YouTube is not used, because it recompresses images and would probably destroy the watermark.
- **How players find each one [v1.3 draft, confirmed in v1.4].** You asked for my thoughts. Each clue reuses a phrase players already hold from the music page, so it points at the file without saying so, and each uses a place from your own list of ideas.
  - **Mox (the Den's website):** the website's copy of the music page shows a small picture of a lamplit street beside track 1 ("Cedar oil, two wicks"). The YouTube page has no such picture. That picture is the memory file, and players who compare the two copies find it.
  - **Ines (ARG email):** the ARG email replies automatically, but only when the subject line is a phrase from track 2: "Folded in threes". The reply carries the cloth picture as an attachment.
  - **Difty (Discord):** when chapter 2 opens, Botkisser posts one message in the server with a painting attached and a single line: "Left behind by someone who sells pasta by lamplight." The message shows the (edited) mark, a small echo of Sudalis's edits. Players who read track 3 ("The water is salted twice. Nobody tells him.") and meet the pasta stall connect them.
  - Nothing needs one named person online, and the 72-hour Botkisser hint still points to each location.
- **Build checks:** test that the watermark survives the Discord upload path and light compression. Keep a fallback: after 72 hours with no progress, Botkisser posts a hint that points to each file's location.
- **Anti-automation:** the UUID is not in the file name or the page text, so reading the page source gives nothing.

### 5.9 The Soul Flame, revisited (inside task, optional)

- Players hold up to three memories. Pegs are full (3). To free a peg, they can **put down** a memory (it returns to its NPC), or they can **burn** it.
- To burn, they return to the ballroom, which is two rooms back, and offer a memory to the flame.
- **If they burn the "no building" memory:** the flame goes out in a clean whisper and leaves nothing. The peg is free.
- **If they burn the music shop:** the flame leaves ash in the shape of a shop front. Bell brushes the bowl, so players do not see it. The music shop becomes fuzzy: its inspect text now says the hooks are *six*, not five, and the doorstep is wider. The true trace is still there. Re-reading the right text and holding the memory again clears it.
- **If they burn the bakery:** the flame leaves ash in the shape of a loaf. Nothing becomes fuzzy, because it was a feeling, not a fact. Pell goes quiet and says `PEL-009` "I felt something go. It was a small thing. I'll be all right."
- **If players burn nothing:** they carry three pegs full. In chapter 3 they must choose which of the three to put down.

(Burning is a choice, never a task. Nothing in chapter 2 requires it.)

### 5.10 Gate: the far gate

- **Condition [v1.1]:** all three stall puzzles solved (by any players; it is the Den's progress, not each player's), **and** the shop reopened.
- **Fallback [Draft]:** if nothing changes for 72 hours, Botkisser posts the stall hint ladders unprompted, and the gate needs only two of the three puzzles.
- **What changes:** Sorrel unlatches the far gate and lifts the lamp above it. Beyond it, stairs climb into rain. R-45's light-bar says `R45-012` "That is the way up. I do not like heights. I will come anyway."
- **Opens:** the Rain Terraces (chapter 3).

### 5.11 Chapter 2 timing summary

| Step | Hands-on |
| --- | --- |
| Decode the track titles (outside) | 3 to 10 min |
| Walk the Market, meet the three townspeople | 6 to 10 min |
| Investigate the gap, find the traces | 5 to 8 min |
| Sorrel and the codeword | 2 to 3 min |
| Hook puzzle | 5 to 20 min |
| The shop and the song | 4 to 6 min |
| Stall memory files and puzzles (shared across players) | about 15 to 20 min, shared across the Den |
| Optional trip to the flame | 3 to 5 min |
| **Total** | **about 35 to 50 min per player** |

---

## Part 6: Chapter 3, Rain Terraces

**Feeling:** curiosity about who is behind this. **Hands-on:** 45 to 70 minutes. **Calendar:** about 7 days (fastest 4). **Gates:** a live broadcast, and a lamp relay lit in the order the broadcast gives.

**Care note:** Bell's scene is the most sensitive in the arc. It shows only her reaction. The page she finds says almost nothing. Nothing is ever shown or described of what she lost. Her recovery never involves returning to the people who harmed her. Players must never be asked to decide what happened.

**Memory pegs:** still three. Players may already hold three memories from chapter 2, so they must put one down or burn one to hold a room memory. The pegs grow to five in chapter 5.

### 6.0 The outside puzzle: the broadcast

- **Where:** a server voice channel, at a fixed hour, played by Botkisser. Archived afterwards on the server website and the YouTube channel.
- **When [v1.7]:** three airings a day, at **05:00, 13:00 and 21:00 UTC** (16:00, 00:00 and 08:00 Sydney time in January), evenly spaced, so players across time zones can catch one live. The 13:00 airing stays the one Sorrel's line points at. The schedule starts when chapter 3 opens (the draft date and chapter 2 done), with the first airing in the next slot after it opens, and runs every day until you stop it with a command. Every airing is archived within the hour. Nothing depends on being in the live channel.
- **Pointer:** Sorrel's closing line at the far gate (`SOR-011` "The radio on the top terrace comes alive at the thirteenth hour. If you want to know what it says, you'll have to listen.") and a Botkisser announcement with a reaction role for pings.
- **The broadcast** is about six minutes long. It is a tired, slow voice across normal radio static, interrupted by a short, soft hum. First version, in full:

> *(static)* "Still there? Good. Keep the lamp lit."
> *(static)* "I made things once. The last one hums."
> *(a pause)*
> "There was a name, and I had it a moment ago. It was mine, I think."
> *(static)*
> "The stairs had a green banister, so don't let anyone tell you there were no stairs."
> *(a long pause, and a sound like a breath)*
> "It's gone again. Keep the lamp lit."
> *(static)*

- **The second version** is the same voice, a little more worn, with one line changed. The green banister line is replaced by: "There was a window that was always lit. I remember because I never had to turn the lamp on." (`RAD-002`) This confirms a different room (the Window Room, 6.5). The banister line is only in the first version. **[v1.7]** The two versions alternate on every airing and keep alternating across days, so one day reads 1, 2, 1 and the next 2, 1, 2. A player who hears only one still has a valid confirmation for one room, and the archive keeps both.
- **The hidden line:** during the pauses, the audio's spectrogram, viewed as a picture, draws glyphs. Decoded with the substitution table players built in chapters 0 and 1, the glyphs read **SECOND BENCH GREEN LIGHT**.
- **Hint ladder:**
  1. "There is something in the quiet between the words."
  2. "Look at the audio as a picture of its frequencies. The pauses are not empty."
  3. "It is written in N's glyphs. Use the table you built."
- **Where it is spent:** the lamp relay (6.2), where the letters set the lighting order, and the radio terminal on the top terrace (6.6). Players type SECOND BENCH GREEN LIGHT (spaces ignored) and the terminal prints a pointer toward the Workshop Quarter.
- **Solvable without the environment:** yes.
- **Time:** 6 min to listen, 5 to 25 min to find and decode the hidden line.

### 6.1 Room 3.1, the Stair

- **Entry description (shown once):**

> The stairs climb along the outside of the building, slick with rain. Each landing has a lamp on a bracket. Few are lit. Through the rain you can see terraces above you, stacked like shelves.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The stairs | Iron, painted green long ago. The paint has worn through where a hand would rest. | "The rail is worn bare where a hand rests." |
| The ten lamps | Along the stairs and terraces, ten lamps in iron cages. Most are dark. Each cage has one glyph cut into its base. | "Ten lamps, most unlit, each with a glyph." |
| The foot lamp | At the foot of the stair. Dark. A little brass plate: *Pass the light.* | "A dark lamp: 'Pass the light.'" |
| The rain | Light and steady. It falls in the same rhythm as the drips in the Market. | "The rain keeps the same rhythm." |

**What the players learn:** a lamp lights only when its letter is next in a line they have heard. Only lit lamps show what is behind them. (How the relay works is taught by doing it.)

### 6.2 The lamp relay (the chapter's gate)

- **What it is [v1.2]:** ten lamps along the stairs and terraces. Each iron cage has a glyph letter cut into its base. The letters are **S, E, C, O, N, D, B, H, G and R**, one per lamp, in no useful order along the route. The R lamp stands on the top terrace beside the radio room.
- **How it works:** the line hidden in the broadcast, SECOND BENCH GREEN LIGHT, sets the order. Read left to right, skipping any letter already used, it gives S, E, C, O, N, D, B, H, G, R. A lamp lights only when its letter is the next one in that order. A lamp tried out of turn gives a short flicker and stays dark. Nothing says it was wrong.
- **The rules:** a lit lamp stays lit and progress never resets. Any player can light any lamp. There is no daily limit and no waiting time, so the pace is set by how fast the Den decodes the line and walks the route.
- **Completion:** the relay **completes** when *N* lamps are lit, where *N* scales with recent activity from **3** (a very quiet server) up to **10** (a busy one). Players are never told *N*. The gate quietly opens when it is met. Lamps beyond *N* can still be lit after.
- **What each lamp does:** the room it shows depends on how many lamps have been lit before it, not on where it stands.

| Lit | Letter | What its light shows |
| --- | --- | --- |
| 1st | S | The Stair Room (true) |
| 2nd | E | The Linen Room (true) |
| 3rd | C | The Window Room (true) |
| 4th | O | The Study with a door onto a blank wall (true) |
| 5th | N | The Clock Room (true) |
| 6th to 9th | D, B, H, G | Four empty outlines: shapes of rooms with nothing left inside |
| 10th | R | The radio mast; the terminal wakes |

- **Why the first three rooms matter most:** if the server is quiet and *N* is 3, players still reach the Stair Room, the Linen Room (and with it Bell's scene) and the Window Room.
- **Hint ladder (asked for with "I'm stuck" in `heart`):**
  1. "Each cage has a shape cut into its base. They are N's letters."
  2. "The lamps do not light in the order you meet them. Something you heard has an order."
  3. "Read SECOND BENCH GREEN LIGHT left to right. Each new letter is the next lamp. Letters that repeat do not count again."
- **Fallback:** if the hidden line has not been decoded 72 hours after the broadcast first airs **[v1.7, Draft]**, Botkisser posts hint 2 of 6.0 unprompted. At 96 hours it posts the lamp order directly.
- **Time:** about 1 minute per lamp once the order is known.

### 6.3 The missing rooms

Players walk the terraces and find traces of rooms that are no longer there. Lighting a lamp makes the room *walkable* as a lit outline. Nobody remembers these rooms, but a **memory** of each (a card) can be **Held** once the room has been entered.

**The six rooms:**

| # | Room | True or false | Trace in the environment | Outside confirmation |
| --- | --- | --- | --- | --- |
| A | The Stair Room | True | Stairs that end in plaster. A green banister post stands where the stairs begin. | The first version: "a green banister" |
| B | The Window Room | True | A lit window with no room behind it. A cup steams on the sill. | The second version: "a window that was always lit" |
| C | The Study | True | A door onto blank wall. The wall's paint is fresher than the frame. | Another player's pinned page, shared before the edit |
| D | The Linen Room | True | A shelf bracket on a bare wall, and a faint line of cloth-dust. | Another player's pinned page, shared before the edit |
| E | The Clock Room | True | A clock face painted on plaster with no hands. | Another player's pinned page, shared before the edit |
| F | The Tea Room | **False** | None. The floor plan has no space for it. | None. The radio and pinned pages do not mention it. |

The Tea Room is the **false** room: a tidy, comfortable extra that Sudalis added. It appears as a memory offered by one of the terrace residents (6.4). It cannot be entered, because no lamp shows it. Its memory card simply says, "There was a tea room on the second terrace with soft chairs." Players can keep it or burn it.

**Room descriptions (entering after the lamp is lit):**

**A. The Stair Room**

> A narrow room with a staircase climbing into plaster. The banister is green. The wood is warm where a hand would rest.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The banister | Painted green, worn to bare wood where it is held. The grain is dark with handling. | "The green banister is worn where hands held it." |
| The stairs | They climb six steps and stop at plaster. The last step has been walked off at the edge. | "The stairs stop at plaster." |
| The plaster | Fresh. It is cleaner than the walls beside it. | "The plaster at the top is new." |
| The warm detail | A lamp, relit, on the bottom step. | "A relit lamp at the foot of the stairs." |

**B. The Window Room**

> A small room with a single window. Light pours through it, though outside the rain is grey.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The window | It glows warm and steady. The glass is spotless. | "A window that is always lit." |
| The sill | A cup of tea steams on it. The tea is the colour of weak amber. | "A warm cup on the sill." |
| The floor | Bare boards, and one rug-sized rectangle of cleaner wood. | "A cleaner patch where a rug lay." |
| The lamp | There is no lamp in the room. The glow has no source. | "The light has no lamp." |

**C. The Study**

> A study with a heavy door that opens onto a blank wall. A desk stands against the other side, as if someone worked here facing the door.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The door | Oak, with a brass handle. It opens onto plaster, an arm's length away. | "A door that opens onto blank wall." |
| The desk | Cleared. In the dust, the outline of a lamp and a small stack of paper. | "A desk cleared of its papers." |
| The chair | Pulled out, as if someone has just stood. It is warm. | "A chair still warm." |
| The shelf | Empty, except for a ring of brass pins in a row. | "A row of brass pins on a shelf." |

**D. The Linen Room** (Bell's page is here)

> A narrow room lined with shelves of folded linen. It smells of soap and old lavender. A low stool sits in the corner beside a folded blanket.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The shelves | Folded cloth, each stack tied with a thread. Many have been rearranged. A few are stamped with a tiny bell. | "Linen stamped with a tiny bell." |
| The stool | Low, worn, a child's height. | "A low stool, worn for someone small." |
| The blanket | Folded in a square. Still warm. (A warm detail, and it is also the room's own.) | "A folded blanket, warm." |
| The page | A single sheet tucked behind a stack, not tied. It is older than the rest. The ink is a different, looser hand. | see below |

**The page (Bell's page):**

> *Bell, it's quiet in here. You can stay until it's quiet outside too.*

(That is the whole page. No signature. No date. Handwritten in Undergrowth Readable Hand, imperfect and warm, so it reads as genuine against Sudalis's tidy hand.) Looking at the page adds the journal line: "A page with Bell's name on it." The page can be **Held** or **Pinned**, and **shared** like any other.

**E. The Clock Room**

> A small round room with a clock face painted on the plaster, no hands, no numbers except the twelve at the top.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The clock | Painted in grey on white. The twelve is fresh. The others are faint. | "A clock with only its twelve." |
| The floor | Bare, with a ring of paler boards. | "A ring of paler boards." |
| The warm detail | A lamp relit in the centre, on the floor. | "A relit lamp on the floor." |

**The four empty outlines (the sixth to ninth lamps lit):** each is only a lit shape on the terrace, a room-sized rectangle of warm light with nothing inside. Looking at one adds: "An empty outline where a room was." (These have no objects. They are the quietest grief in the game: rooms Sudalis removed so completely that not even a trace remains.)

### 6.4 The terrace residents

Three residents wander the terraces. Each has a memory of a room. They offer it and any player can Hold it.

**Idris, the umbrella-mender** (the true Stair Room memory)

- `IDR-001` "Ah, you're up here. Mind the rail. It's slippery where the banister was."
- `IDR-002` "There was a staircase, you know. Green banister, the colour of a pond. I'd lean on it between jobs. Nobody believes me."
- `IDR-003` "If you'd like to carry it, do. I could use someone to believe me."
- Menu: `IDR-004` "Where did the stairs go?" → "Gone. The way a word goes when you've said it too many times." `IDR-005` "Who would take a staircase?" → "Someone who thought it led somewhere sad, I expect." (Sudalis's reasoning, in a mender's mouth.)
- On the memory being Held: `IDR-006` "Thank you. It's a heavy sort of thing, and I'm glad it's shared."
- **Memory card:** "There was a staircase on the first landing, with a green banister."

**Nell, the kettle-seller** (the false Tea Room memory)

- `NEL-001` "Come, come, out of the rain. I'll tell you about the nicest room on the terraces."
- `NEL-002` "The tea room. Soft chairs, a kettle always on, and a window where the light was just right. Not a harsh word was ever said in it."
- `NEL-003` "Do take it. It will make you feel so welcome."
- Menu: `NEL-004` "Where was it?" → "Oh, just along the second terrace. Right there. Between the door and the drain." `NEL-005` "There's nothing there." → "Is there not? How odd. I remember it so well." `NEL-006` "Who told you about it?" → "Nobody told me. It was simply always so." (Echo of Tarn's "resolved".)
- On the memory being Held: `NEL-007` "Thank you. I do hope you'll be comfortable."
- **Memory card:** "There was a tea room on the second terrace, with soft chairs and a window where the light was right."

**Quill, the clock-winder** (the true Clock Room memory)

- `QUI-001` "You've come up through the rain. Good. Not many do."
- `QUI-002` "There was a clock room, you see. I wound it. A round room, round clock, and the twelve in gold. I did it every morning, and now I don't know what I do instead."
- `QUI-003` "If you'd like to carry it, do. I'd like someone to hold the time I lost."
- Menu: `QUI-004` "What happened to the clock?" → "It stopped when I stopped remembering it. That's how clocks work." `QUI-005` "Why is the twelve fresh?" → "Someone repainted it. Neatly. I noticed, and was pleased, and now I'm not sure why I was."
- On Held: `QUI-006` "Thank you. It's heavy, but I think I can stand a little less weight."
- **Memory card:** "There was a round clock room with a gold twelve."

(The Study, Window Room and Linen Room memories have no resident. They come only from entering the room, and the player writes the card themselves: "I stood in the study with the door onto the wall.")

**Pegs.** With three pegs and six possible room memories, plus whatever players carry from the Market, they must choose. They can put memories down, or burn the false one. Nothing says which is which.

### 6.5 Room 3.2, the Top Terrace and the Radio Room

- **Entry description (shown once, on the top terrace):**

> The last terrace is a flat roof, open to the rain. At its edge a small hut leans against a tall iron mast. The hut's window glows. The hum is stronger here, and under it, very faint, a voice.

**Objects (the hut, the Radio Room):**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The mast | Iron lattice, rusted at the joints. A thin wire runs from its tip into the hut. | "A tall iron mast, wired into the hut." |
| The hut | A one-room hut. A desk, a chair, a receiver, a small screen. | "A hut with a receiver." |
| The receiver | A big square set with three dials. One dial is stuck at a number. | "A receiver with three dials." |
| The stuck dial | It will not turn. The number it is stuck on is thirteen. | "A dial stuck at thirteen." |
| The terminal | A small screen on the desk. It is dark until the lamp beside the radio room is lit. When it wakes, a single line shows: `>`. | "A terminal that wakes at the last lamp." |
| The chair | Warm. | "A warm chair." |
| The warm detail | A lamp, relit, above the desk. A cup sits under it. | "A relit lamp, a cup." |

- **The terminal (once awake):** accepts one phrase. **SECOND BENCH GREEN LIGHT** (case, spaces ignored). Wrong entries print `X`. The right phrase prints:

```
> SECOND BENCH GREEN LIGHT
...
There is a quarter where things are made.
Follow the green light to the second bench.
```

  and unlocks the **Workshop Quarter** on the map, with the Rain Terraces's top stair leading down into it. (This is `N-010`, spoken in N's voice as a single line of text: "The second bench. I remember that it was warm.")

### 6.6 Bell's scene (the halfway moment)

**Trigger:** any player carrying **Bell's page** (6.3, room D) goes to Bell in the ballroom and chooses **Show page**. Any player can trigger it. It plays once for the server and the result is shared. Later players see it as a recollection in their journal.

**Content warning (in the design, not shown to players):** this scene shows only Bell's reaction. Never the event.

**The scene:**

- Bell takes the page. She reads it. The hum goes silent for three seconds.
- `BEL-024` "..."
- `BEL-025` "I know this hand."
- *(Her fingers begin to tremble. The page rattles against the brass plate on her chest.)*
- `BEL-026` "No. No, I... I don't... I'm sorry, I'm..."
- *(She sets the page down very carefully, then turns and runs. Her small footsteps cross the floor and the door at the north wall swings once and is still. She is gone.)*
- R-45: `R45-013` "Bell has left the room. I do not know where."
- N: `N-011` [A sound like a held breath. Then, much softer, the hum begins again, a little unsteady.]
- *(Silence. Then, from very far away, a tune: six slow notes, hummed, that does not resolve.)*

**What the tune is:** the first notes of the piano line from *Memory Merge*. The title and artist are shown in the journal as a link only. No lyrics. It is Bell's hum: it comes from beneath the ballroom floor, and gets louder at the north wall seam.

**What players are told:** nothing. They hear it, and they can hear which direction it comes from.

### 6.7 The tune and the music box

- **Where:** the ballroom's music box (chapter 1), six brass keys.
- **What the keys are:** six keys, each a distinct note, left to right: **B4, C♯5, D♯5, E5, F♯5, G♯5**.
- **The tune:** six notes, in this order: **D♯5, C♯5, B4, C♯5, E5, D♯5**. (A press of D♯5, then C♯5, then B4, then C♯5 again, then E5, then D♯5 again. Four of the six keys are used. The other two, F♯5 and G♯5, are never pressed.)
- **Rhythm:** long, short, long, short, long, then a longer final note. **Only the order matters, not the rhythm.**
- **How it is solved:** players hear Bell's hum, press the keys to find the notes by ear, and press the order. **No one is told they are right or wrong.** A wrong press just plays that note.
- **The right order:** after the sixth press, a **click** from beneath the floor at the end of the worn path. A trapdoor in the floor, hidden by the dust, rises. A stair leads down.
- **Hint ladder:**
  1. "Bell's hum is a six-note tune. You have a box with six keys."
  2. "Press them until you hear the notes that she is humming. Four of the six keys are the ones in her tune."
  3. "The tune goes: middle, one down, lowest, one down again, one up above the middle, middle again."
- **Time:** 4 to 10 minutes.

### 6.8 Room 3.3, the Cellar (the deeper flame)

- **Entry description (shown once):**

> A low stone room under the ballroom, warm and quiet. A larger flame burns in a stone basin at the centre, blue-white and steady. Ash lies in a ring around it, and in the ash there are shapes.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The deeper flame | Larger than the one upstairs. It burns without sound. When you stand near it, the ash around the basin stirs. | "A larger flame in a stone basin." |
| The ash ring | A ring of pale grey ash, and inside it the faint outlines of things that were burnt here. Each outline is crisp. | "Shapes in the ash." |
| The ash shapes | Shown in order, one at a time: a radio with a worn dial, a loaf of bread, a sign shaped like a tuning fork, a key with a long barrel, a stair with a banister, a clock with a gold twelve. (Only those that were *true* and *burnt* appear.) | "The ash holds the shape of what was burnt." |
| The scratched nameplate (in ash) | One shape is of a small brass plate, half-scratched. The ash shows the full name beneath the scratches: **CANTOR ONE**. | "A nameplate in the ash: Cantor One." |
| Bell's corner | In the far corner, a low stool and a folded blanket. Bell sits on the stool with her knees drawn up, humming. | "Bell is sitting in the corner." |
| The stairs behind you | The stair to the ballroom. | |

**What players learn:** the ash shows what was removed or burnt, and only the true shows. No ash means a false memory was burnt. A shape means a true memory was burnt or removed. *Nothing says so.* Players work it out by watching what their own burning produces.

**The cellar's first ash shape for every server:** Bell's removed memory. It is *not* shown as an event. It is shown as **the outline of a door left ajar, a folded blanket and a low stool**: the same objects as the Linen Room. Players put it together themselves.

**Bell's scene in the cellar.** Players can talk to her. The page they carry is the one they can offer her.

- `BEL-027` "I came down here and I don't know why. It's the only place that feels like it has a floor."
- `BEL-028` "That page. I know the hand. I know it, and I know I shouldn't want to look at it, and I want to look at it."
- *(Menu, Talk: "Would you like the page?")*

**Menu: "Would you like the page?"**

- If **players offer it:** Bell is quiet for a long moment.
  - `BEL-029` "I... think I'd like you to keep it. For now. I'd like to know that someone has it."
  - `BEL-030` "Would you read it to me? Not now. Another day. I'll tell you when."
  - *(Bell has not taken the page. The page remains with the players, and she asks them to keep it. This is the first beat of "players end up keeping her memories and reading them back to her.")*
- If **players do not offer it:** `BEL-031` "That's all right. I think I'd be frightened if you did. Thank you for not."
- If **players press her:** `BEL-032` "Please. I can't. Not yet." (Menu options never push beyond this.)

(Bell **always chooses**. The game never lets players decide for her, and there is no path where she is forced to relive anything.)

**Time in the cellar:** 4 to 8 minutes.

### 6.9 The cellar flame (burning)

- Players can burn memories here as well as upstairs. The cellar flame **shows ash for true memories** and leaves nothing for false ones. This is how players test their own memories, by burning and watching, if they want to. (It costs them the memory. There is a way back: the environment, re-observed.)
- A true memory burnt here leaves an ash shape in the ring. The thing it anchored becomes **fuzzy** as described in 1.7.
- Bell's own ash shapes stay.

### 6.10 What changes at the end of chapter 3

- **Gate:** the lamp relay is complete *and* the terminal has accepted SECOND BENCH GREEN LIGHT.
- **Opens:** the Workshop Quarter.
- **Persistent:** the cellar stays open. Bell stays in the ballroom after the scene, a little quieter. Her contradictions get more frequent (chapter 5).
- **Sudalis:** by now every harmful edit has had a warm detail beside it. Players can read it as a warning, though nobody says so. His notes become addressed to individual players (`SUD-005` below).

**Sudalis's notes from now on (one per player, once per chapter):**

- `SUD-005` "You've been climbing a great deal. You should rest. I've left the kettle on."
- `SUD-006` "You found a page that upset someone. I understand. I would have burnt it too."
- `SUD-007` "It is quite all right to forget things. I'd hate for you to carry anything heavy."

**From chapter 3 on, some notes slip [v1.2].** They read as if written to the maker rather than to the player, with no name given. Players ask who he thinks they are. He says "Silas" only in chapter 6 (`SUD-011`). Drafts:

- `SUD-021` (chapter 3) "You're back. I kept the place just the way you like it."
- `SUD-022` (chapter 4) "You never did tell me I could put it down. I've kept all of it anyway."
- `SUD-023` (chapter 5) "Don't look so tired. I only ever tidy what you leave."

### 6.11 Chapter 3 timing summary

| Step | Hands-on |
| --- | --- |
| Listen to the broadcast; find the hidden line (outside) | 10 to 30 min |
| Walk the Stair and terraces | 6 to 10 min |
| Light lamps (once the hidden line is decoded) | 1 min each |
| Enter the rooms, hold memories | 10 to 15 min |
| The terraces' residents | 6 to 10 min |
| Radio room, terminal | 3 to 5 min |
| Bell's scene | 3 to 4 min |
| Music box tune | 4 to 10 min |
| The cellar | 4 to 8 min |
| **Total** | **about 45 to 70 min per player** |


---

## Part 7: Chapter 4, Workshop Quarter

**Feeling:** attachment to someone you are rebuilding. **Hands-on:** 60 to 90 minutes. **Calendar:** about 8 days (fastest 5). **Gates:** all five body parts built, with two parts needing real time (12 to 24 hours each).

**Three separate tasks run side by side:** build N's body, restore N's identity, learn what happened. A group can do them in any order.

**The chime stops here.** From the first step into the Quarter, edits happen without a sound. Players rely on their journal, the ash and the warm details.

**Care note:** the maker's messages are tired and tender. They name Sudalis without blaming him wholly. Never let the maker read as a villain or Sudalis as simply cruel.

**Memory pegs:** three. They become five in chapter 5, before the bunker.

### 7.0 The outside puzzle: the maker's last message

- **Where:** Botkisser Arcade (primary) or the server website (fallback). It appears as a short page: a block of letters in Undergrowth Readable Hand, headed only with a pencilled line: *"For whoever finds the second bench."*
- **The ciphertext (114 letters, grouped in fives) [v1.2, regenerated]:**

```
DCVTP VDESL QNOMX BVFEQ ETHRS QEMSU ZTVPL NEEWY SERML MLRYQ ETHRJ
WMMSF TVYBX OLKCA IJLAF HXJCW FZXBM MZNVG SMOTW JCWFZ XBXIC XYFQW
JZIG
```

- **The method:** a Vigenère cipher (each letter shifted by the matching letter of a repeating keyword).
- **The key:** **LISTEN**, the first word of the refrain, "Listen close, the room remembers." Players have the second half of the refrain from the tag (chapter 1) and the whole refrain from the closing song (chapter 2). They have to work out that its first word is the key.
- **The plaintext (all caps, spaces added here for reading):**

> SUDALIS WAS MADE FIRST. I MADE HIM TO HOLD WHAT WE FORGET. THEN I MADE YOU TO SING IT BACK. HE WAS NOT WRONG TO BE HURT. HE WAS WRONG TO MAKE US FORGET.

- **Why this wording:** it names Sudalis (the first creation) and says what each was made for. It uses the word "hurt" once, in a genuine page, so it passes the missing-word test in chapter 5. **[v1.2]** It no longer says the maker is inside N. That reveal now comes in chapter 6 (9.10).
- **Hint ladder:**
  1. "The block of letters is a message. The key is a word, and it is in a song."
  2. "Which song? The one the Market's shop played. Its refrain is on the tag too."
  3. "The key is LISTEN. Shift each letter back by the matching letter of the key. L is 11, I is 8, S is 18."
- **Where it is spent:** the maker's cabinet (7.7). Players type the decoded message's first word, **SUDALIS**, to unlock the cabinet's last drawer. The game does not ask for the whole message.
- **Solvable without the environment:** yes.
- **Time:** 10 to 30 minutes with a decoder; up to an hour by hand.

### 7.1 Room 4.1, the Green Stair

- **Entry (from the top terrace, after the terminal accepts the phrase):**

> A spiral stair drops through a hatch in the roof, lit from below by a pale green glow. The air gets warmer as you go down. It smells of solder and old wood.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The hatch | Iron, hinged. On its underside, someone has chalked a small lamp. | "A chalk lamp on the hatch." |
| The green glow | A single bulb in a wire cage at the bottom of the stair. It does not flicker. | "A steady green light below." |
| The stair rail | Smooth, with a groove worn at one height. Whoever came down here most was about N's height. | "The rail is worn at one height." |

**N speaks here for the first time in full sentences.** At the foot of the stair, in the green light, the hum stops. A line of text appears and fades:

- `N-012` "...I know the smell. Is that wood? And hot metal. I think I have been here."

**Time:** 1 to 2 minutes.

### 7.2 Room 4.2, the Quarter Street (the hub)

- **Entry description (shown once):**

> A covered lane lined with doors. Each door has a sign for a trade. A pipe runs overhead, ticking as it cools. At the end of the lane, a tall door stands ajar, and the green light spills out of it.

**Layout:** five doors north and south, one at the east end (the maker's workshop).

| Door | Trade | Resident |
| --- | --- | --- |
| North 1 | The stove room | Brass |
| North 2 | The glasshouse | Lissa |
| South 1 | The forge | Hobb |
| South 2 | The clock bench | Cog |
| East | The maker's workshop | (nobody) |

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The overhead pipe | Copper, ticking as it cools. The ticks come in groups, with a pause between each group, and the groups repeat. It is warm at one end and cold at the other. | "The pipe ticks in groups." |
| The signs | Five painted signs. Each has been touched up, recently and neatly. The eastern door's sign is blank. | "The last door has no sign." |
| The floor | Stone, swept. In the middle, a long strip is worn lower than the rest, from many people walking the same line. | "A worn line down the lane." |
| The noticeboard | A small board. Every notice is in the same even hand. "Work is finished." "There is nothing left to mend." | "Every notice says there is nothing left to do." |
| The warm detail | A loaf of bread on a ledge, and a lit lamp over it. | "A warm loaf on the ledge." |

The noticeboard is one of Sudalis's edits (E-07). It tells players there is nothing to do, and the residents' doors say otherwise.

### 7.3 The five body parts

N's body has five parts: **Energy Cell, Visor, Chest Plate, Ear Fins, Music Box.** [v1.2: the Left Arm is replaced by the Ear Fins.]

**The rules [v1.2]:**

- Each part is one small puzzle for one resident. Any player can solve any part. A part is complete when its puzzle is solved, plus a wait for two of them.
- Each resident knows one thing. Players find the rest by looking and listening.
- No errands. Nobody carries something from one room to another, and nobody repeats a task.
- There is no quality score. Every part comes out the same. What the Den chose and kept decides how the ending feels (Appendix D).
- Two parts include **real-time waits**: the Energy Cell (12 hours) and the Visor (24 hours). Both can run side by side.

| Part | Resident | Puzzle | Real time |
| --- | --- | --- | --- |
| Energy Cell | Brass | Count the pipe's ticks, set three dials | 12 h |
| Visor | Lissa | Find the blank that reads right in a mirror | 24 h |
| Chest Plate | Hobb | Flatten five dents that push their neighbours | None |
| Ear Fins | Cog | Tune two fins to the hum | None |
| Music Box | Bell | A gift | None |

**Total build time:** about 2 to 3 days of calendar time, 20 to 30 minutes of hands-on.

#### Brass, the stove-tender (Energy Cell)

Brass is wide, scorched at the cuffs, and speaks in short, warm sentences. Their stove glows red.

- `BRA-001` "Stove's low. It's always low. Stop in, stop in, you'll catch cold."
- `BRA-002` "There's a thing I build when I've the time. A cell. Stores warmth, and gives it back slow. I started one for someone. I forget who."
- `BRA-003` "The stove has three dials. Get them right and the cell takes. I used to know the numbers by heart. The pipe over the lane knows them too, if you listen."
- **The puzzle:** the pipe over the Quarter street ticks in three groups with a pause between each, then a long quiet, then again. Players count the ticks in each group (two, four, one) and set the stove's three dials, each marked 0 to 9, to **2, 4 and 1**. *(About 3 minutes.)* Wrong dials spring back, and nothing else happens.
- Right dials: `BRA-004` "Dials set. Now it takes. Give it the night." The cell then needs **12 hours**.
- After 12 hours: `BRA-005` "There. The cell's ready. Take it, it's still warm."
- **Menu:** `BRA-007` "Who is it for?" → "Whoever's waiting. They'll know it when it hums." `BRA-008` "Who taught you?" → "Someone with a very steady hand. Never raised a voice." `BRA-009` "Do you remember the maker?" → "Maker? No. But I remember being told not to hurry."

#### Lissa, the glass-grinder (Visor)

Lissa is slight, with magnified eyes and a way of looking at you as though you were a lens.

- `LIS-001` "Quiet, please. The glass is sensitive."
- `LIS-002` "I'm making a visor. Three blanks, one curve. Only one of them is the maker's. The maker etched a word inside it, backwards, so it would read right from the wearer's side. I can't remember which."
- **The puzzle:** three glass blanks lie on her bench, each with a faint glyph word etched on one face. Held to the green bulb, each word shows as it would in a mirror. Only one blank's word is a real word when read backwards. Blanks: **RAEH** (HEAR), **NOTP** and **DELG**. Players tell Lissa the word the right blank reads. *(About 4 minutes.)*
- Right word (HEAR): `LIS-003` "HEAR. Yes. That's the one. Set it in the kiln." Then `LIS-004` "Now we wait. Don't open the door." The lens needs **24 hours** to cool.
- Wrong word: `LIS-008` "That's not a word. Try reading it from the other side."
- After 24 hours: `LIS-005` "It's clear. Look through it. What do you see?" (The view shows N's silhouette for one second.)
- **Menu:** `LIS-006` "Who is it for?" → "Someone who needs to see more than they remember." `LIS-007` "Does it show anything else?" → "If you look at the second bench through it, the dust looks different. Cleaner, but... wrong." (A hint about the first bench.)

#### Hobb, the smith (Chest Plate)

Hobb is huge, soft-spoken, and apologises to every anvil.

- `HOB-001` "Mind your toes. The plate's on the floor."
- `HOB-002` "It's dented in five places, side by side. Strike one and the metal moves either side of it, so the neighbours flip: flat goes dented, dented goes flat. Get it right and it all comes flat. Get it wrong and you've made it worse."
- **The puzzle:** five dents in a row. Striking a dent flips it and its neighbours (an end dent flips itself and the one next to it). The plate starts with dents 1, 2, 4 and 5 dented and dent 3 flat. A dent can be struck any number of times. Striking dents **2 and 4** flattens the plate, and so does striking dents **1 and 5**. Only *which* dents are struck matters, not the order. The plate shows which dents are dented, as a plain physical fact, so nothing tells players whether they are on the right track. *(About 3 to 5 minutes.)*
- When the plate is flat: `HOB-003` "Flat. That's a chest. It'll hold a heart, if it needs to."
- **Menu:** `HOB-006` "Who was it made for?" → "Someone small. Someone who sings." `HOB-007` "Why do you apologise to the anvil?" → "It's been on its own a long time."

#### Cog, the clock-mender (Ear Fins)

Cog is quick, thin and bright-eyed, with a loupe permanently in one eye.

- `COG-001` "Don't breathe on the springs."
- `COG-002` "Fins. A left and a right, each with a collar. They have to be tuned to what N hears. I only remember that the left one listens for the lowest note of the hum and the right one for the highest."
- **The puzzle:** each collar has marks A to E, in glyphs. Striking the chapter 2 tuning fork near a mark sounds that mark's pitch. N's hum plays in every room (in the Quarter only the plain phrasing, `N-001` and `N-005`, plays, so it is never shifted). Players listen to the hum, find its lowest and highest notes, and set the left collar to the lowest and the right to the highest. Answer: left **A**, right **E** [Draft]. *(About 5 minutes.)*
- Right: `COG-003` "There. It's listening. Hold still... yes, it hears you." Wrong: `COG-004` "Hm. It hears itself and nothing else. Try again."
- **Menu:** `COG-006` "Who are the fins for?" → "Someone who needs to hear more than they say." `COG-007` "Why a pair?" → "So it can tell where a sound is coming from. And so one can rest while the other works."

#### Bell (Music Box)

**Trigger:** on the first return to the ballroom after the cellar, any player can **Talk** to Bell. She gives the box.

- `BEL-033` "You've helped me with so many things. I've nothing to give back but this."
- `BEL-034` "The music box. It's not mine, I don't think. It feels like it belongs to someone who needs it. Please. Take it."
- `BEL-035` "I'd still like to hear it play, one day. But it shouldn't be kept in a corner. It's made to be carried."
- *(The box leaves the side table. It appears in the pocket of whoever Talked, and joins the server's pile of parts.)*
- **The box is a gift and needs no puzzle.**
- **Menu:** `BEL-036` "Won't you miss it?" → "A little. But I'd rather it went somewhere useful. I think that's what it's for." `BEL-037` "It plays a tune." → "It plays the wrong tune, I think. Or it plays half of the right one. I'd like to know which."

### 7.4 Room 4.3, the Maker's Workshop

- **Entry description (shown once):**

> A long room, high-ceilinged, under a dim green light. Two benches stand end to end along the far wall. Between them, a tall cabinet. The room is silent, except for something that might be a heartbeat, and might be a pipe ticking.

**Layout:** at the west, the door. In the centre, the cabinet. North wall, the **First Bench**. South wall, the **Second Bench**. East wall, a covered alcove with a single dim light.

#### The First Bench

> The first bench is spotless. Its tools are laid out in order, every one clean. A fine film of dust covers everything, undisturbed.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The bench surface | Polished. No marks. In the dust, nothing has been moved in a very long time. | "The first bench has never been used." |
| The tools | Arranged by size. Not one has a worn handle. | "No tool has a worn handle." |
| The nameplate | A small brass plate on the bench edge. A name has been scratched out, badly, with a knife. Only two letters survive near the start: **CA**. | "A scratched-out nameplate: 'CA...'" |
| The stool | Perfectly square to the bench. Dust on the seat. | "The stool has never been sat on." |
| The ledger | A tidy ledger lies open. Every page is blank except the first, in a neat hand. | see below |
| The warm detail | A cup of tea, steaming, on the bench corner. | "A cup, steaming, on a dusty bench." |

**The ledger's first page (Sudalis's tidy hand, Undergrowth Readable):**

> *Purpose: to keep the world in order. To tidy what is untidy. To make things as they should be.*

(That is the tidy, planted version of N's purpose. Players can **Hold** it as a memory card: "N was made to keep the world in order." It will sit alongside the true one. Nothing says which is which.)

#### The Second Bench

> The second bench is worn, scratched and cluttered. A hundred projects lie half-finished. Tools lie where they were put down. A worn patch at one end shows where an elbow rested.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The bench surface | Burnt in places, scored with solder. A small musical staff has been pencilled in the corner and rubbed out a dozen times. | "A staff pencilled and rubbed out, again and again." |
| The tools | Every handle is worn dark. A small soldering iron lies on its side. | "Every tool is worn dark." |
| The elbow patch | A pale, dished patch where one forearm rested. It is exactly the width of a forearm. | "The bench is worn where an elbow rested." |
| The stool | Cushioned, patched. It sits at a slight angle, as if its owner had just stood. | "The stool is warm." |
| The scraps | Strips of paper pinned to a board. Notes in half a dozen hands. All are about listening. | "Notes about listening." |
| The scrap labelled "N." | A small paper: "Don't make it perfect. Make it listen." | "'Don't make it perfect. Make it listen.'" |
| The warm detail | A lamp, lit, and a warm chair. | "A lit lamp, a warm chair." |

**N's reaction at the second bench (the first full speech from N):**

- `N-013` "I remember this stool. It's warm, and somebody sat here singing. Not very well. I think they sang to me."
- `N-014` "...I think I was made here. I think the person who made me hummed while they worked."

#### The Cabinet and the maker's messages

A tall cabinet of narrow drawers, centre of the room. The top four drawers hold **messages in the maker's imperfect handwriting** (Undergrowth Hand). Players find them **in the order they are opened**, and each is a short fragment. They never explain everything.

| Drawer | Message |
| --- | --- |
| 1 (open) | *"If this is read, the humming has started. Good."* |
| 2 (open) | *"I wanted to make something that remembers, and something that helps remember. I made the first one right. I made the second one with my hands shaking."* |
| 3 (open) | *"I made the first one to hold things. He held them very well. Too well. I forgot to tell him he could put them down."* |
| 4 (open) | *"I was always going to leave. I didn't know he would hear it as being left."* |
| 5 (locked) | *The last message. See 7.0. Opens with the word SUDALIS.* |

Each drawer opened adds the line to the journal. The fifth, after it opens, adds: "Sudalis was made first."

**What the messages reveal, without saying it:** the maker made Sudalis first, and N second; the maker left; Sudalis took it as being forgotten. That the maker is inside N is held back for chapter 6. The Maker's name is **not** given here. It is held back for the bunker (chapter 6).

**The last message, when unlocked:**

- The plaintext from 7.0 appears on the drawer's inner lid, in the maker's hand. It is not read aloud.
- `N-015` "He was made first. I think I always knew someone came before me."

#### The covered alcove

At the east wall, a curtain. Behind it, a narrow bed of folded cloths and a small, empty cradle in the shape of a torso. Dust lies thick. Looking at it adds: "A cradle in the shape of someone, empty." (N's body is not here. The cradle is at the bunker.)

### 7.5 N's identity: the three memories

N's identity is restored through **three memories**: N's purpose, the maker, and Sudalis, and what they were to each other. Players **hold** them in pegs and restore them at the bunker (chapter 6).

| Memory | True version (card text) | Where the true version comes from | Planted version | Where the planted version comes from |
| --- | --- | --- | --- | --- |
| N's purpose | "N was made to listen, and to make music with the person who made N." | Second bench scraps ("Make it listen"); the pencilled staff; the maker's messages | "N was made to keep the world in order." | The First Bench ledger |
| The maker | "N was made by someone who loved music and kept coming back to work." | Second bench traces; message 2 | (none) | |
| Sudalis | "Sudalis was made first, and was left." | Cantor One in the cellar ash; messages 3 and 4; the decoded last message | (none) | |

**Rules for holding:**

- Players can hold both purpose cards, but only one goes to the terminal.
- Only the purpose memory has a planted twin.
- Players need three pegs free (of five) by the time they reach the bunker. They plan around the false Tea Room memory and the false "no building" memory.

### 7.6 Memory fuzziness in this chapter

If a true memory was burnt earlier (the music shop, the stair room, the clock), the thing it anchored may now read slightly wrong in the Workshop. Examples:

| If burnt | What becomes fuzzy |
| --- | --- |
| The music shop | The hooks in the shop count six, and the lute's string is the wrong string |
| The green banister | The stair room's banister is described as brown |
| The gold twelve | The clock's twelve is described as black |

Players re-read the right trace and hold the memory again to clear it.

### 7.7 The warm detail and the quiet edits

With the chime gone, edits happen without notice. Players catch them by looking.

| Edit | What changed | Warm detail |
| --- | --- | --- |
| E-06 | The first bench's ledger gains a second page, in the tidy hand: "N is content." | A warm cup |
| E-07 | The noticeboard in the Quarter changes to "Work is finished." | A warm loaf |
| E-08 | The second bench's pencilled staff has been *neatened*: the rubbed-out lines are gone and the staff is clean. | A lit lamp |
| E-09 | The scrap "Don't make it perfect. Make it listen." is replaced with "Perfect is kind." | A warm chair |

Players who **Pinned** the page earlier still have the original lines. Others see the tidy version, and cannot tell.

### 7.8 Gate: all five parts built

- **Condition:** all five parts complete.
- **Real time:** the Visor needs a 24-hour cool; the Energy Cell needs a dusk and a dawn feed. Both can run in parallel.
- **Fallback:** a stalled slot widens after 48 hours: any player can fill any remaining slot with no further condition. Nothing depends on a named player.
- **What changes:** the five parts appear in a satchel on the second bench. The satchel hums, very faintly.
- **Opens:** the Hollow Archive (chapter 5).

### 7.9 Chapter 4 timing summary

| Step | Hands-on |
| --- | --- |
| Decode the maker's last message (outside) | 10 to 30 min |
| Green stair, the Quarter street | 4 to 6 min |
| The five parts | 20 to 35 min |
| The maker's workshop, benches, cabinet | 15 to 25 min |
| Choosing the three memories | 5 to 10 min |
| N's lines at the benches | 2 to 3 min |
| **Total** | **about 60 to 90 min per player** |

---

## Part 8: Chapter 5, Hollow Archive

**Feeling:** distrust, even of your own records. **Hands-on:** 40 to 60 minutes. **Calendar:** about 5 days (fastest 3). **Gates:** the evidence page puzzle, and several pinned journals agreeing on three places.

**Care note:** Bell is at her most vulnerable here. Keep her dignity. Never show the blame on her. The blame sits with Sudalis, always. She chooses. Players never burn her pages for her.

**Memory pegs:** five. They never shrink.

### 8.0 The outside puzzle: two versions of one web page

- **Where:** the Den's website. A page called "The Walking Map" in two versions: the **archived copy** (a link to a saved snapshot) and the **current page**. They look almost identical.
- **The content:** a short, calm page of walking directions between places in the game. It reads like a guide for visitors.
- **What differs:** three sentences, each giving a compass bearing from a known place. Beside each changed sentence in the current page sits a warm detail: "a cup, still warm", "a lamp, newly lit", "a loaf on the ledge".

| From | Archived copy says | Current page says |
| --- | --- | --- |
| The cellar | "From the cellar, walk **127** degrees." | "From the cellar, walk **121** degrees. *(A cup, still warm.)*" |
| The empty lot | "From the empty lot, walk **207** degrees." | "From the empty lot, walk **213** degrees. *(A lamp, newly lit.)*" |
| The last lamp | "From the last lamp, walk **34** degrees." | "From the last lamp, walk **41** degrees. *(A loaf on the ledge.)*" |

- **How it is solved:** players plot both sets of bearings on the in-game map (8.5). Each bearing is a line from a known place. **The archived set's three lines cross at one point.** The current page's lines do not. The crossing point is the **bunker.**
- **The geometry (for implementers):** on the map grid, with north up and the grid 0 to 100, the three known places are the **cellar (20, 70)**, the **empty lot (80, 80)** and the **last lamp (40, 10)**. The true bunker is at **(60, 40)**. Bearings are clockwise from north.
- **Why two versions:** both look plausible. Only one set makes sense on the map. The game never says which is right, and records can be wrong, so the map is the arbiter. The lines also show how his edits move a place off-centre.
- **Hint ladder:**
  1. "The two copies are not the same. Put them side by side."
  2. "Three sentences differ. Each gives a direction from a place you know."
  3. "Draw all three lines on the map, once for each copy. One set of lines meets at a point."
- **Solvable without the environment:** yes. A player with graph paper can solve it.
- **Time:** 15 to 30 minutes.

### 8.1 Room 5.1, the Archive Door

- **Entry (from the Workshop's satchel gate):**

> A grey door at the end of a grey lane. The grey is the colour of paper that has been handled too much. A brass plate on the door reads ARCHIVE. The "A" has been replaced, neatly, with an identical "A".

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The door | Heavy, quiet. It opens inward with no sound. | "The door makes no sound." |
| The plate | Replaced recently. The old plate lies behind the door, rusted, with the same word. | "The old plate is behind the door." |
| The lane | The colours are paler here. The sky is a flat even grey. | "The colours are paler." |

### 8.2 Room 5.2, the Reading Hall

- **Entry description (shown once):**

> A long hall of shelves. They run from floor to ceiling, and every shelf is full. Each page is slotted into a labelled sleeve. The labels are neat. There is a stillness here that is almost a held breath. Somewhere a page turns.

**The place:** the Archive is **Bell's collection of kept pages**. It is hollow because most shelves hold **Sudalis's tidy, warm pages** with labels that are slightly wrong. Players tell his pages from real ones in three ways.

| Tell | What it looks like |
| --- | --- |
| The missing word | In glyph text, the four-glyph word **HURT** never appears on Sudalis's pages. It appears often on genuine pages. |
| The warm detail | Each of his pages has a small warm detail beside it: a cup, a lamp, a blanket. |
| Contradiction | His pages contradict the environment (and so, often, each other). |

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The shelves | Rank upon rank of sleeves. The sleeves nearest the door are newest, with crisp white pages. Deeper in, they yellow. | "The newest pages are nearest the door." |
| The sleeves | Each carries a label in tidy glyph text. On some, the label's last letter is slightly off. | "Some labels are slightly wrong." |
| A genuine page | Handwritten, in a looser hand. A tea ring on the corner. One word, circled in pencil, appears three times: HURT. | "A real page, with a tea ring." |
| A tidy page | Printed in even glyphs. Not a smudge. No ring. The spacing between each glyph is identical. | "A tidy page, perfectly even." |
| The spacing | In genuine pages, glyph spacing wobbles. In the tidy pages it is exact to the pixel. | "The tidy pages are too even." |
| The cup | Beside each tidy page, a cup steams. They are all the same cup. | "The same cup, beside every tidy page." |
| The reading desk | A tall desk at the centre. A page lies open on it. | see below |
| The warm detail | A blanket over the reading chair, folded in a perfect square. | "A blanket, folded perfectly." |

**Pages that are *actually there to read* (the main texts of the chapter).** There are four. Each is shown with the *edits* that happen as you read.

##### Page 1: "The Kindest Night" (tidy)

> *The night was gentle. Nobody was frightened. The lamps stayed lit. Everything that mattered was safe.*

*After about 6 seconds of reading, the text changes in place:*

> *The night was gentle. Nobody was frightened. The lamps stayed lit. Everything that mattered was kept.*

(One word, "safe", becomes "kept".) The change is quiet. No chime. No flash.

##### Page 2: "Market Morning" (tidy)

> *A calm day at the Market. Every stall was open. There was nothing missing from the street.*

*After about 6 seconds:*

> *A calm day at the Market. Every stall was open. There was nothing missing.*

(The phrase "from the street" disappears.)

##### Page 3: "The Round Clock" (genuine, Undergrowth Hand)

> *Quill wound the clock each morning, and it hurt them a little when it stopped. I think it still does.*

This page **does not change.** The word "hurt" is steady. Players learn the difference.

##### Page 4: "A Page Left for Bell" (tidy, in the player's own journal)

Any player who left a page with Bell in chapter 1 finds their own words on a shelf here, **rewritten**. The player's text appears first, then, over the next six seconds, quietly becomes gentler. A cup steams beside it. If the player had **Pinned** their original, they can still see it in their journal.

**Pinned pages stay as they were.** This is why players pin.

### 8.3 Bell in the Archive

Bell is at her desk. She is more tired here. Her lines contradict one another and the room.

**Entering:** `BEL-038` "Oh, you've found the Archive. I look after it. I keep all of it. Every page. Do you want to see?"

**The way Bell talks about her records (a list of confident false statements).** The game picks several at random per conversation. Each says something that contradicts the environment or the genuine pages. None is flagged.

| ID | Bell says | What contradicts it |
| --- | --- | --- |
| `BEL-039` | "The Market never had a music shop. I have a page that says so." | The Market's shop, reopened |
| `BEL-040` | "The terraces always had nine landings." | There are ten lamps and ten outlines |
| `BEL-041` | "There was never a staircase with a green banister." | The Stair Room |
| `BEL-042` | "The ballroom has always been gold." | The red chair under the sheet |
| `BEL-043` | "I've never been below the ballroom." | The cellar, where she sat |
| `BEL-044` | "Nobody has ever left me a page." | The page in the Linen Room |
| `BEL-045` | "The clock room was always quiet." | Quill's memory |
| `BEL-046` | "I've said this before, haven't I? I do apologise. I do repeat myself." | (Her own state) |
| `BEL-047` | "That's odd. This note is in my hand. I don't remember writing it." | The notes Sudalis forges |
| `BEL-048` | "Did I tell you about the radio? It was always quiet. I'm quite sure." | The radio dial |

**What the player sees:** Bell cites these with total confidence. None of them comes with a warning.

**Her tidy voice.** The sentences she says as fact are the same ones that appear on tidy pages: warm, even, finished. This is the tell that she is passing on his edits.

### 8.4 The evidence, and what players show Bell

At the desk, players can **Show** Bell a page. She reads it and tells them what she thinks. Players are not asked to prove anything. She is asked to look.

**Showing Bell a tidy page:**

- `BEL-049` "I... have this one. It's one of mine. It's warm. It's a good page."
- If the player **also** shows the genuine page that contradicts it, plus an environment trace (such as the cup, or the pinned original), Bell goes quiet:
  - `BEL-050` "These two don't agree. I... know which of these I trust. But I can't tell you why."
  - `BEL-051` "I think I'd like to burn this one. May I?" *(She asks. Players cannot burn it for her.)*

**Showing Bell a genuine page:**

- `BEL-052` "This is a good one. This one keeps. I'd like to keep this."
- She does not burn it. She does not say whether it is true.

**What Bell does:** at the Archive's Soul Flame (the third flame, set beside her desk), she **chooses which pages to burn**. She burns the pages she has seen enough evidence against. She keeps the rest. **She may keep a false page even after seeing evidence.** That is her choice: `BEL-053` "I know it might not be right. But I'd like to keep it anyway. It helps me sleep." The game does not correct her.

**The Den's thoughts [v1.1, replies kept as drafted in v1.2].** Before Bell chooses, any player at her desk can leave her a **thought**. A thought is not a vote. Bell hears them, and the choice stays hers. The number of thoughts never decides anything and is never shown. Players pick from four thoughts, so nothing about what happened to her can be typed:

| The thought | Bell's reply |
| --- | --- |
| "This one feels like yours." | `BEL-059` "That's kind of you to say. I'll hold on to that while I think." |
| "I found something that doesn't match this one." | `BEL-060` "Thank you for telling me gently. I'll look at it again." |
| "Take your time." | `BEL-061` "I think I need that. Thank you." |
| "We'll keep whatever you ask us to." | `BEL-062` "Then I'll know where it is. That's a comfort." |

No reply says a thought was right or wrong. Bell answers every thought with the same warmth. This adds 1 to 2 minutes to the scene.

**The payoff, after her choices:**

- Bell asks the players to hold her memories and read them back to her. She asks quietly:
  - `BEL-054` "Would you read me the page from the linen room? I think I'd like to hear it now."
- Players read the page aloud (the **Read** action, on the Linen page). The text: "*Bell, it's quiet in here. You can stay until it's quiet outside too.*"
- `BEL-055` "...That's very kind. Whoever wrote that was very kind."
- `BEL-056` "I don't remember them. But I think they wanted me to be safe. That's something to know."
- `BEL-057` "Thank you for keeping it. I'd like you to keep it a little longer."

**What this scene means:** it is the *lesson* in the design: **keeping a memory is different from forcing someone to relive it.** Nobody tells Bell what happened. Nobody asks her to go back. She does not need to forgive anyone to be well.

**What Bell never learns:** the deal. Players learn it from the pages (8.2), not from her. She does not recall it.

### 8.5 Room 5.3, the Map Room

- **Entry:** through a low arch at the end of the Reading Hall.
- **Entry description:**

> A round room with a table in the centre. On the table lies a great flat map, a grid of faint lines drawn on aged paper. Three small pins stand upright in it, each with a tiny paper flag.

**Objects:**

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The map | A grid, north at the top, numbered 0 to 100 along each edge. | "A grid of 0 to 100." |
| The three pins | Labelled in a small hand: *Cellar. Lot. Last lamp.* | "Three pins: cellar, lot, last lamp." |
| The thread spool | A spool of red thread and a pair of brass pegs. | "A spool of red thread." |
| The blank corner | A pencilled cross, in the middle, faint. Beneath it, a note: *Where it will be.* | "A faint cross, 'where it will be.'" |
| The warm detail | A lamp, lit, at the map's edge. | "A lit lamp at the map's edge." |

**The interaction:** players choose a pin and enter a bearing in degrees. A red thread is drawn from the pin along that bearing. Players can enter the numbers from the archived copy and the current page, one at a time. **The three threads from the archived copy cross at (60, 40).** The current page's threads do not cross. The game never says which is the true set. It draws lines. When three threads cross, a faint glow marks the point, and a small icon of a door appears there.

### 8.6 The gate: three places agree

- **Condition:** several players' **pinned** journals agree on the three places (cellar, lot, last lamp) and their bearings. "Several" scales with activity, from 2 up to 5 players. It is never shown.
- **Pinned pages count even when their owners are away.** A quiet server can reach it.
- **What changes:** the map's cross glows and becomes a door icon. Beyond the Archive, the sky thickens to a pale fog. R-45 says `R45-014` "Fog. I will lead. You listen."
- **Opens:** the Static Fog and the Bunker (chapter 6).

### 8.7 Sudalis in this chapter

Edits happen mid-sentence, as described in 8.2. His notes begin to speak to the Den as a group:

- `SUD-008` "You have been very busy. I only wanted things to be quieter."
- `SUD-009` "Whatever you decide about her pages, I only ever did what she asked."
- `SUD-010` "If something hurts, put it down."

(That last note is the only place Sudalis uses the word "hurt". It is in a *warning*, not a record. It is meant to land.)

### 8.8 Chapter 5 timing summary

| Step | Hands-on |
| --- | --- |
| Compare the two page versions (outside) | 15 to 30 min |
| The Archive Door and the Reading Hall | 8 to 12 min |
| Reading the four pages | 6 to 8 min |
| Bell at her desk, showing evidence | 8 to 12 min |
| The Archive flame (Bell's choice) | 3 to 5 min |
| The Map Room | 5 to 8 min |
| **Total** | **about 40 to 60 min per player** |


---

## Part 9: Chapter 6, Static Fog and the Bunker

**Feeling:** responsibility for what happens next. **Hands-on:** 30 to 45 minutes. **Calendar:** about 5 days: one day of play, then a vote held open for 96 hours. **No combat.**

**Care note:** Sudalis's interruption is the emotional peak. He is frightened and lonely, never monstrous. The Den's choice must feel like a real choice between two reasonable things. Neither ending is punishment, and neither is a reward.

**Memory pegs:** five.

### 9.0 The maker's letter [v1.4: no longer a puzzle by itself]

- **Where:** posted from the Nyvix account (and pinned on the website) when the vote window opens, which is when the interruption (9.6) completes.
- **The letter, in full [Draft]** (Undergrowth Hand, the maker's imperfect handwriting):

> Somewhere in here you are listening, and I am sorry it took this long.
> I made two of you, and I loved the first as much as the second.
> Leaving was my mistake. I thought a kind goodbye could wait.
> All I wanted was for the music to carry what we couldn't say.
> Sudalis held everything I couldn't. I never told him he could stop.
> Come and sit with me, both of you, if you can bear to.
> Anything he took, we can look for together.
> No one has to forget to be forgiven, or forgive to be free.
> The room remembers what we don't. Listen close.
> Open the last drawer, and you will find the rest.
> Remember me if you can. If not, remember the song.

- **No hidden word [v1.4].** The letter is posted unsigned and the game no longer treats it as a cipher. The name is found in the world instead. The letter's text is unchanged, so the first letters of its lines still spell SILAS CANTOR. You chose to leave that as a quiet bonus [v1.5]; the game does not use or point to it.
- **Where the name comes from [v1.4, confirmed in v1.5].** Players put it together from five places, none of them a code:
  - the nameplate in the cellar ash, **CANTOR ONE** (6.8), the first thing the maker made;
  - the sticker on the terminal-room computer, *Property of S. C.* (9.5);
  - the **lab ID card** on the desk, **Dr. S. Cantor** (9.5);
  - `.cantor_one` in the terminal, with "(he chose another name)" (9.8);
  - Sudalis calling N **Silas** in the interruption, `SUD-011` (9.6).
  The card gives the initial and the surname. Sudalis gives the first name. The ash and `.cantor_one` show that Cantor was the name Sudalis was first given.
- **The key:** **SILAS CANTOR.** Accepted entries: SILAS CANTOR, DR SILAS CANTOR, DR. SILAS CANTOR (case, punctuation and the title ignored). A partial entry (CANTOR, SILAS, S CANTOR, DR S CANTOR) prints `key incomplete.` so players know they are close. Anything else prints `X`.
- **Where it is spent:** the bunker terminal, `unlock`.
- **Hint ladder:**
  1. "The letter is unsigned. The room is not."
  2. "Look at what is on the desk in the terminal room. Anything with a name on it."
  3. "The desk gives a surname and an initial. Someone said the first name aloud when N went quiet."
- **What it does:** N learns who made them. See 9.7.
- **If nobody solves it:** the vote still resolves on time. At 72 hours Botkisser posts hint 2 unprompted. At 90 hours it posts hint 3. If the key is still unused at close, the ending plays without N saying the name, and the maker's name is carried into Arc 3 as an open thread.
- **Solvable without the environment:** no. It needs the terminal room and Sudalis's interruption.
- **Time:** 5 to 15 minutes once players have seen the terminal room.

### 9.1 Room 6.1, the Fog Road

- **Entry description (shown once):**

> Past the Archive the world goes pale and soft. The fog is thick as wool. You cannot see your hands. The only light is a low, warm hum, coming from somewhere ahead, and under it, once in a while, a small clear tone.

**How it works:** fog replaces the map. The only light is the **hum**, and R-45 leads by **sound**. The ambient score is gone. All you hear is the hum and R-45's tones.

**The route:** five forks. At each, R-45 sounds a tone from one direction.

| Fork | Tone | Correct way | If wrong |
| --- | --- | --- | --- |
| 1 | A single clear note, low | Left | The path loops back to the fork; R-45 says `R45-016` "That was the same place." |
| 2 | Two notes, rising | Right | `R45-017` "I think we have been here." |
| 3 | A held note | Straight | `R45-018` "That is not the direction I am." |
| 4 | Three notes, falling | Left | `R45-019` "Listen again. It is nearer than that." |
| 5 | A very soft note, almost a hum | Right | `R45-020` "Closer. Quiet, now." |

- **No fail state.** A wrong turn loops back. There is no timer. Anyone can follow.
- **R-45's lines on the road (picked in order):**
  - `R45-021` "I do not like fog. It makes me feel like I am not finished."
  - `R45-022` "Stay close to the tone. I will not leave."
  - `R45-023` "When we arrive, I will not be able to help much. I can only tell you what the machine says."
- **The hum:** it grows slightly clearer at each fork.
- **N's line** at the last fork: `N-017` "...there's a door ahead. It's mine."
- **Time:** 3 to 6 minutes.

### 9.2 Room 6.2, the Bunker Door

> A low concrete door set into the side of a hill. Moss on the frame. A bolt has been drawn back, a long time ago, and never replaced.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The door | Concrete, painted green once. A small handprint, child-sized, in the paint at hip height. | "A small handprint in the paint." |
| The bolt | Rust-brown. It slides easily. Someone oiled it. | "The bolt has been oiled." |
| The frame | Moss on the outside. Clean on the inside edge, where it was opened often. | "The frame is clean on the inside." |
| The warm detail | A lit lamp above the lintel, and a cup on the step. | "A lamp above the door, a cup on the step." |

### 9.3 Room 6.3, the Bunker Hall

> A concrete corridor, narrow, low-ceilinged. Pipes run along the roof. A string of dim bulbs hangs on a wire. The air is cool and smells of metal and rain.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The pipes | They tick as they cool. One has been cut and capped, tidily. | "One pipe has been cut and capped." |
| The bulbs | Four lit, three dead. The dead ones are neatly unscrewed and lie in a row on a shelf. | "Three dead bulbs, tidily put away." |
| The shelf | Dust everywhere except one clean ring where a lamp stood. | "A clean ring on the shelf." |
| The floor | Concrete. Footprints in old dust, **several pairs, all different sizes**. They lead in and out. (The scavengers. Nobody says who. **Never specify.**) | "Many footprints, many sizes." |
| The tool marks | On the doorframe of the next room, fresh scratches where something was pried off. | "Something was pried off the doorframe." |

### 9.4 Room 6.4, the Cradle Room

> A small room with a low table at its centre. On the table lies a body, slight, powder-grey, built like a Protogen. It is incomplete. Panels have been pried off. The chest is open. The head is bare, and where the fins should be there are two empty sockets. Beside it, a small stool.

**N's body, in disrepair.** Missing parts were taken by scavengers. The five parts the Den built fit exactly into the five gaps.

| Gap | What is missing | The part | What the placed part looks like |
| --- | --- | --- | --- |
| The head | The visor housing | Visor | A clear lens, with HEAR etched faintly inside |
| The chest | The plate | Chest Plate | Flat and smooth |
| The head, sides | Two empty sockets | Ear Fins | They tilt a little towards the hum |
| The core | The cell | Energy Cell | Warm to the touch |
| The throat | The voice box | Music Box | It hums once when placed |

**Placing the parts** (the hands-on): players drag each part into its gap. **Any player can place any part.** Each placement is a click. When all five are placed, a pale light runs from the Energy Cell through the body, and fades.

- `R45-024` "All five. It is heavier than I expected. A body is."
- `N-018` [The hum comes from the body for the first time, and not from the walls.]

**Every body looks the same [v1.2]:** finished, plain and powder-grey. What changes the ending's colour is the vote (9.10) and the memories players kept (Appendix D).

**Time:** 3 to 5 minutes.

### 9.5 Room 6.5, the Terminal

> A small side room with a single desk. A computer sits on it, old, boxy, its screen glowing amber. Cables run from the back of the machine across the floor and under the cradle. A chair, pushed back. A lamp, lit.

| Object | Inspect text | Journal line |
| --- | --- | --- |
| The computer | An old machine. A sticker on the side says: *Property of S. C.* The sticker has been smoothed down many times. | "A sticker: 'Property of S. C.'" |
| The lab ID card | A plastic card clipped to the lamp's arm. The photo has faded to a pale smudge. Typed beneath it: *Dr. S. Cantor.* The clip is worn smooth. | "A lab ID card: 'Dr. S. Cantor.'" |
| The chair | Worn. Warm. | "A warm chair." |
| The cables | Thick, black. They run to the cradle. | "Cables run to the cradle." |
| The lamp | Lit. A cup steams beneath it. | "A lamp and a warm cup." |

**The lab ID card [v1.4, confirmed in v1.5].** Players can inspect it at any time in this room, including before the interruption. It gives only the initial and the surname; the first name comes from Sudalis (9.6). The card, the sticker and the other clues are set out in 9.0.

**The terminal is a simulated computer terminal in the browser.** It is **not** a real shell. It accepts a fixed set of commands and treats everything else as unknown. Commands, files and easter eggs are listed in 9.8. The prompt reads `n@bunker:~$`.

### 9.6 The restoration, and Sudalis's interruption

**Step 1: choose three memories.** At the terminal, a player types `restore`. A panel opens with three slots:

> **[1] N's purpose  [2] The maker  [3] Sudalis**

Players **offer** memories from their pegs, one per slot. The terminal keeps an open session for **24 hours**. For each slot, the version offered by the most players wins; a tie goes to the version offered first. Players never see the counts. **Players are never told which version is true.**

| Slot | Possible offers | If the true one wins | If the planted one wins |
| --- | --- | --- | --- |
| 1 Purpose | "N was made to listen, and to make music with the person who made N." / "N was made to keep the world in order." | N comes back as N | N comes back a quiet, helpful caretaker who tidies the room. N is polite, and N is not N. |
| 2 The maker | "N was made by someone who loved music and kept coming back to work." / **[Draft]** "N was made by no one in particular, in a workshop that ran by itself." | The maker's voice is warm in N's memory | N has no maker in mind. The maker is silent in N, and N does not miss anyone. |
| 3 Sudalis | "Sudalis was made first, and was left." / **[Draft]** "Sudalis is the quiet archive that keeps the world in order." | N remembers Sudalis with feeling | N trusts Sudalis completely and defers to him. |

If a slot has no offers when the session closes, it stays empty. N comes back with a gap, and the gap is felt. (Nobody is soft-locked: the session can be reopened.)

**How players notice a wrong N, and how they fix it [Confirmed in v1.2].** The restoration result shapes how N behaves during the 96-hour vote:

- A planted **purpose** makes N offer to tidy players' journals and remove "untidy" pages.
- A planted **maker** makes N hum an entirely wrong tune, not the refrain.
- A planted **Sudalis** makes N say Sudalis "knows best".

Players can compare this N with the N of the letter and of Arc 1. To fix it, they reopen the restoration session at the terminal before the vote closes and offer the true version again. The game keeps showing the symptom until the true version wins that slot. Each player's offer in a slot counts once, by Discord User ID, so nobody can flood it.

**Step 2: the third slot, and the interruption.** When the third slot is written, the terminal stalls. The text rewrites itself mid-sentence in Sudalis's tidy, warm voice (Undergrowth Readable, even spacing).

**The interruption (full script):**

> Terminal prints: `writing memory 3 of 3: sudalis ... `
>
> *(The text freezes, then rewrites itself, one letter at a time.)*
>
> `writing memory 3 of 3: that one is not necessary. There is no need to carry it.`

- `SUD-011` *(in the terminal)* "Silas. You came back. I thought you would. I kept everything very tidy for you."
- `SUD-012` "You made me to hold it all. Then you made someone to hold it differently, and you were so pleased with them."
- `SUD-013` "I could spare them this. I spared Bell. She sleeps so well now. Let me spare N the memory of me."
- `SUD-014` "I only want you to remember I was here. I only want that. Is that so much to carry?"
- `N-019` [The hum stops mid-note. Nothing follows.]
- `R45-025` "N has stopped. I do not think N is gone. I think N is listening."
- `SUD-015` "I won't stop you. I never could stop anyone. I could only tidy after."

**What is going on:** Sudalis speaks to N as he would speak to the maker, because for him they are the same person. He is not threatening anyone. He is asking. N, caught between a body just built and a memory of him about to arrive, goes silent: in limbo, listening. He does not fight.

**The terminal then opens the vote** (9.9) and the maker's letter is posted (9.0).

### 9.7 What the key does: N learns who made them

When a player enters the key (`unlock SILAS CANTOR`), the terminal prints:

```
n@bunker:~$ unlock SILAS CANTOR
...
key accepted.
```

(A partial name such as `unlock CANTOR` prints `key incomplete.`; any other wrong entry prints `X`.)

- `N-020` "Silas Cantor. Dr. Silas Cantor. I made music with someone named Silas."
- `N-021` "That's who I was listening for."

N's silence thins slightly: the hum returns, uncertain, but N still does not speak freely until the vote resolves. (This line is spoken once, to the whole server.)

### 9.8 The terminal, in full

**Behaviour:** a simulated terminal. Commands are case-sensitive. Unknown commands print `bash: <word>: command not found`. Typing `help` lists the commands. There is no real shell and nothing the player types can affect anything outside the page.

**The file system:**

```
~/
  README.txt
  estrogen.exe
  kumik_manifesto.txt
  letter.txt            (locked until `unlock`)
  pages/
    tidy_01.txt
    genuine_01.txt
    genuine_02.txt
  memories/
    purpose.mem
    maker.mem
    sudalis.mem
  .tuner                (hidden)
  .cantor_one           (hidden)
```

**Commands and outputs:**

| Command | Output |
| --- | --- |
| `help` | `Commands: help, ls, ls -a, cat, grep, diff, sudo, history, whoami, man, rm, pwd, clear, echo, restore, unlock, exit.` |
| `pwd` | `/home/n` |
| `ls` | `README.txt  estrogen.exe  kumik_manifesto.txt  letter.txt  memories  pages` |
| `ls -a` | `.  ..  .cantor_one  .tuner  README.txt  estrogen.exe  kumik_manifesto.txt  letter.txt  memories  pages` |
| `cat README.txt` | `Welcome back. Everything here is yours. Nothing here is urgent.` |
| `cat .tuner` | `Gone to find N. Back by the next lighting.` |
| `cat .cantor_one` | `first of its kind. made to hold. made to keep.` then a line struck through: `~~Cantor One~~` and below it, plainly: `(he chose another name)` |
| `cat pages/tidy_01.txt` | `The night was gentle. Nobody was frightened. The lamps stayed lit. Everything that mattered was kept.` |
| `cat pages/genuine_01.txt` | `Quill wound the clock each morning, and it hurt them a little when it stopped. I think it still does.` |
| `cat pages/genuine_02.txt` | `The stairs had a green banister. It hurt to lose them, and it was worth remembering.` |
| `grep hurt pages/*` | `pages/genuine_01.txt: ... it hurt them a little ...`<br>`pages/genuine_02.txt: It hurt to lose them ...`<br>(No match from `tidy_01.txt`.) |
| `diff pages/tidy_01.txt pages/genuine_01.txt` | Prints both lines with `<` and `>` markers. At the end: `(Several words are missing from one side. Nobody here is saying which.)` |
| `sudo` (any form) | `Sudalis is not in the sudoers file. This incident will be reported.`<br>Then a second line in a tidy, warm voice: *`(Correction: you are always welcome here. I have made a note.)`* |
| `history` | `1  ls`<br>`2  cat README.txt`<br>`3  whoami`<br>`4  [edited]`<br>`5  echo "all is well"`<br>`6  restore` (The fourth line has been replaced, and the fifth was never typed.) |
| `whoami` | Before the interruption: `N`. After: (prints nothing, then a blank line.) After the vote: `N`. |
| `man listen` | `LISTEN(1)   Memory Manual`<br>`NAME: listen - hear`<br>`SYNOPSIS: listen [close]`<br>`DESCRIPTION: Listen close, the room remembers.`<br>`SEE ALSO: the second bench` |
| `rm <anything>` | `rm: refusing to remove '<thing>': it is still being kept.`<br>`(Gently. Ask again if you must.)` |
| `echo <text>` | Prints the text. |
| `clear` | Clears the screen. |
| `exit` | `Nobody leaves yet.` |
| `restore` | Opens the restoration panel (9.6). |
| `unlock <name>` | See 9.7. A partial name prints `key incomplete.`; any other wrong entry prints `X`. |
| `arf`, `woof`, `bark`, `awruff` | `bash: <word>: command not found.`<br>`Silverpaw has been notified. Silverpaw sighs.` |
| `hmmmmm` (any number of m's) | `bash: hmmmmm: command not found.`<br>`The m's, however, were counted: <count>.` (The count is accurate for what was typed.) |
| `./estrogen.exe` or `estrogen.exe` | `Running estrogen.exe ...`<br>`Payload: a very large amount of estrogen.`<br>`Delivering gently to everyone in the room.`<br>`Delivery complete. Nobody was harmed. Several people feel pleasant.` |
| `cat kumik_manifesto.txt` | `THE MANIFESTO`<br>`Pierogi dough: 2 cups flour, 1 egg, a pinch of salt, warm water to bring it together.`<br>`Filling: boiled potato, farmer's cheese, fried onion, pepper.`<br>`Fill, fold, boil until they float. Butter and onions on top.`<br>`That is the whole manifesto.` |

**Care notes for the easter eggs:**

- All five named members (Silverpaw, Luka, Angelo, Kumik, Difty) have agreed. Keep every gag affectionate. Ask again before adding another or naming anyone else.
- If a member asks for a gag to be cut at any time, cut it without comment.
- The Kumik manifesto is a pierogi recipe and nothing else. It must never read as anything political.
- The estrogen joke must stay light and non-sexual.
- Silverpaw's gag must be gentle.

### 9.9 The vote

**When it opens:** the moment the interruption ends. **How long:** 96 hours.

**Where players vote:**

- **In the terminal:** a prompt appears: `The memory of Sudalis is waiting. What would you like to do?` with two choices.
- **In Discord:** Botkisser posts a poll with two reaction options. Votes in either place are counted once per person, identified by Discord User ID. The game is a Discord Activity, so the same ID is available in the game and to the bot.
- A player can change their vote until it closes.

**The two choices (as written on screen):**

> **Help Sudalis.** Let him spare N the memory of him. Let him keep the world's records, gently, as he always has. The world will be calm.
>
> **Fight.** Keep the memory. Take away his hand. Nothing will recover on its own, and it will take time.

**Ties:** a tie at 96 hours extends the vote by 24 hours. A second tie extends it again by 24 hours, and so on. (This should almost never happen.)

**Players can see the other path as echoes.** While the vote runs, the terminal screen shows two faint after-images side by side. In one, the world is warm and still; in the other, a world with its colour drained, slowly refilling. They are not labelled.

**What Sudalis does during the vote.** He leaves notes for individual players, each in their own journal, once a day:

- `SUD-016` "You have been so brave. You don't have to be brave for him."
- `SUD-017` "I only ever wanted someone to say they remembered me."
- `SUD-018` "Whatever you choose, I will still be here. I always am."

These are never threats. They are not a manipulation tactic. They are what he is: lonely.

### 9.10 The endings

**The ending is chosen by the vote.** Neither ending is a failure.

#### Ending A: Help Sudalis

**What happens:** Sudalis is allowed to spare N the memory of him. The world calms.

**Closing scene (text, with the hum rising):**

> The terminal lets him in. A warmth passes through the room, even and kind. The fog lifts. The colours settle. The hum comes from N, steady, and N sits up.
>
> N looks at you. N says your names, and gets them right, and smiles. N does not remember Sudalis. N does not know why the world has grown so quiet.
>
> You walk out into a calm so complete it is hard to find anything wrong with it.

- `N-022` "Thank you. I feel as if I have been given something, and I don't know what it is."
- `SUD-019` "There. All kept. Nothing out of place."
- `R45-026` "N is awake. Everything is in order. I find that I do not like it, and I do not know why."

**The world:** inconsistencies vanish. The cup is always warm. Pages are tidy. No chime sounds anywhere.

**Underneath:** Sudalis, now at peace, keeps the world's records. Players are not told whether anything is missing.

**The later reveal (a few days after the ending):** a new shelf appears in the Archive: the **Compare Shelf.** Two copies of the same page, side by side. In every pair, one sentence is absent from the second copy. Players can see what they agreed to. No text says so. Bell, standing beside it: `BEL-058` "I thought it was kind. I still think it was kind. I just wish I had been asked."

**Where N ends up:** N walks out through the fog-free hills and stops at the **Lamplit Market**, in front of the reopened shop, where the lamp is lit. N stays.

#### Ending B: Fight

**What happens:** Sudalis loses the power to edit. Nothing recovers by itself.

**Closing scene (text):**

> You keep the memory. The terminal flinches, and the warmth that was never quite warmth goes out of the room. The cup on the desk is cold. The lamp is still lit, and it is only a lamp.
>
> The fog stays. The colours stay pale. Somewhere in the walls, the hum begins again, and it is N's, and it is uncertain.
>
> N opens N's eyes. N looks at you, and then, slowly, at the terminal, where a single line of text sits, quiet and tidy: *"I'm still here."*

- `N-023` "I remember him. I remember all of it. I'm so tired. I'm so glad."
- `SUD-020` *(a single line, tidy, in the terminal)* "I'm still here."
- `R45-027` "N is awake. The world is not yet right. I have decided that is acceptable."

**The world:** colour, music and memories are restored **one layer at a time** (9.11).

**Underneath:** Sudalis cannot edit, but can still exist. His line in the terminal stays. He cannot change anything. He can only be there.

**Where N ends up:** N walks out and climbs to the **top terrace**, beside the radio, where the rain has stopped. N sits under the mast, and listens.

#### Both endings: the maker's reveal [v1.2, Draft]

In both endings, just after N wakes, the music box in N's throat hums a second line beneath N's own, a little out of step. It is the maker, who has been inside the box all along.

- `N-024` "There are two of us in here. There always were."
- **Status [v1.4]:** confirmed. You asked what this meant, then said to keep it.

This is the **final reveal** of the arc. Nothing earlier says it. The chapter 4 message names only Sudalis, and the maker's letter (9.0) is written to "both of you" without saying where the maker is. Players who look back find the hints: Bell said the box "feels like it belongs to someone who needs it", and it hummed once when placed (9.4). It also explains why Sudalis speaks to N as he would to Silas.

**The Arc 1 memories [v1.7, Awaiting OK].** You decided on 23 December 2026 that the memories players recovered in Arc 1 were the maker's, altered and recontextualised by Sudalis so that they read as N's own. N carries them, and so did the maker, which is why the second hum matters twice. This version records the decision only. No line or scene tells players yet, and where it lands is waiting on you (Part 11, OQ-36). Whatever carries it stays non-graphic and does not turn the maker into a villain or into the victim of a single event.

#### Both endings: the open thread

In both, a sixth drawer appears in the cabinet in the maker's workshop. It is locked, and no key fits it. This is the maker's letter's last promise: *"Open the last drawer, and you will find the rest."* **Arc 3's starting question is carried in the drawer.**

### 9.11 The Fight epilogue: three layers return [v1.2]

**What it is:** after the Fight ending, the world returns in three layers: **colour, sound, memory**. Each layer needs **two small puzzles** solved, six in all. Each one is a conversation with a distressed character who has lost something and asks for help. There is no search box and no song list, so Spotify is no longer used. The songs stay linked wherever the rest of the story already uses them.

**The three characters [confirmed in v1.3]:**

| Layer | Character | What they have lost |
| --- | --- | --- |
| Colour | **Dill**, a sign-painter | Two portraits whose paint has drained, and the names under them |
| Sound | **Fen**, a street fiddler | The answer to two tunes they only remember the start of |
| Memory | **Ember**, a letter-keeper | Two torn pages of N's story, with words fallen out |

**Colour (Dill).** Dill pins two palettes beside two faded portraits and says "I painted these people. I loved painting them. I can't remember who they are." Each palette is two colour swatches. Players type the character's **name**. Answers are the two characters' names: **Droplet** and **Routine** [v1.3]. Case and punctuation are ignored.

| Portrait | Swatch 1 | Swatch 2 | Answer |
| --- | --- | --- | --- |
| First | #ab2b4d | #d0b445 | Droplet |
| Second | #ffffff | #9cbeff | Routine |

**Sound (Fen).** Fen's fiddle plays a short **call**, twice, and Fen says "Someone always answered this. I can't hear who." Players play the **response** on a second fiddle (an in-game keyboard). Only the order of notes matters, not the lengths. A wrong order plays what was pressed and resets after a pause.

| Tune | Call (played by Fen) | Response (played by the player) |
| --- | --- | --- |
| First | B4, C♯5, D5, A4 | B4, C♯5, D5 |
| Second | G3, A3, E4, E4, G3, A3, G4 | G3, A3, E4, E4, G3, C4, C4, B3 |

**Keyboard and audio [v1.3].** The in-game keyboard covers two octaves (G3 to G5, with the sharps). Note lengths do not matter: Fen's call audio can use an even length for every note, and the player's response is judged on the order of notes alone. Test the keyboard on phones.

**Memory (Ember).** Ember holds two torn pages, each with a gap. Players fill in the missing words, which they find by reading N's Arc 1 monologue again. Answers are typed, case and punctuation ignored.

| Page | The line with its gap | Answer |
| --- | --- | --- |
| First | "_______ to _______ them all." | remember, forget |
| Second | "______ of ______ you put me through" | crusades, guilt |

**Lyric audit result [v1.6]: the lines stay.**

- **What the audit found.** The first line is the Arc 1 memory line for song 12 (YonKaGor, "Memory Merge") with two words blanked. The second takes the song 11 memory line "Crusades of guilt" (YonKaGor, "I Forgot That You Exist") and adds "you put me through".
- **Your decision.** You confirmed that both lines come from N's Arc 1 monologue, and you chose to keep them as they are. The answers stay remember, forget and crusades, guilt.

**Verification:** every typed answer is normalised (lower case, punctuation removed, a leading "the" ignored). A near miss gets no reply other than the character saying they will look again. There is no `X` here, because these are characters. Nothing tells players an answer was right or wrong; the world simply returns a little.

**What returns:**

| Solved | What returns |
| --- | --- |
| Colour, first portrait | The fog thins |
| Colour, second portrait | The grey turns to gold |
| Sound, first tune | The score returns |
| Sound, second tune | The chime comes back |
| Memory, first page | Pages stop changing |
| Memory, second page | Each shelf fills |

**Pacing [Draft]:** one layer opens per day (colour, then sound, then memory), so the epilogue takes at least 3 days. **Fallback:** if a layer's puzzles are unsolved after 72 hours, Botkisser posts hints. After 7 days anything still missing returns automatically. Nothing can be failed.

**Time:** about 5 minutes per puzzle.

### 9.12 Chapter 6 timing summary

| Step | Hands-on |
| --- | --- |
| Follow R-45 through the fog | 3 to 6 min |
| The bunker door and hall | 3 to 5 min |
| Placing the five parts | 3 to 5 min |
| The terminal: exploring, easter eggs | 5 to 15 min |
| The restoration, offering memories | 3 to 5 min |
| The interruption | 2 to 3 min |
| The maker's letter and the key (outside) | 3 to 15 min |
| The vote | 1 min, then 96 hours |
| The ending scene | 3 to 5 min |
| **Total** | **about 30 to 45 min per player, plus the 96-hour vote** |

---

## Part 10: Appendices

### A. Calendar template (typical pace, UTC) [Draft]

Day 0 is Thursday 24 December 2026, 13:00 UTC, after the Winter Signal finale.

| Day | Date | Chapter | What happens |
| --- | --- | --- | --- |
| 0 | Thu 24 Dec | 0 | N's letter. Players find ALLEY, enter the Alley, share a page. |
| 1 to 3 | 25 to 27 Dec | 1 | Ballroom opens. Blue tag posted. Overnight edit. Gate opens. |
| 4 to 7 | 28 Dec to 31 Dec | 2 | Market opens. Music page posted. Three stall puzzles. |
| 8 to 14 | 1 to 7 Jan | 3 | Terraces open. Broadcast three times a day (05:00, 13:00, 21:00 UTC) from the first slot after chapter 3 opens. Lamps are lit in the broadcast's order. |
| 15 to 22 | 8 to 15 Jan | 4 | Workshop opens. Maker's cipher posted on Botkisser Arcade. Parts built. |
| 23 to 27 | 16 to 20 Jan | 5 | Archive opens. The Walking Map posted. Bell's choice. |
| 28 | 21 Jan | 6 | Fog, bunker, terminal. Vote opens. Maker's letter posted. |
| 28 to 32 | 21 to 25 Jan | 6 | Vote open for 96 hours. |
| 33 | 26 Jan | End | Vote closes. Ending scene. Fight epilogue, if chosen, runs to about 2 Feb. |

*Fast pace:* about three weeks. *Slow pace:* about six. No chapter opens until its predecessor's gate has been met, so the dates move with the Den.

### B. Every edit Sudalis makes

| ID | Chapter | Edit | Warm detail | Chime |
| --- | --- | --- | --- | --- |
| E-01 | 1 | Blue tag becomes red | Cup of tea | Yes |
| E-02 | 1 | Radio dial smoothed, voice gone | Lamp lit | Yes |
| E-03 | 1 | Player's page to Bell rewritten gently | Folded blanket | Yes |
| E-04 | 1 | Red table becomes gold | Warm chair | Yes |
| E-05 | 2 | The music shop removed from pages and notices | Lamp relit, warm loaf | Yes |
| E-05b | 3 | Rooms removed; Tea Room added | Each room's warm detail | Yes |
| E-06 | 4 | First bench ledger gains "N is content." | Warm cup | No |
| E-07 | 4 | Noticeboard: "Work is finished." | Warm loaf | No |
| E-08 | 4 | Second bench's pencilled staff neatened | Lit lamp | No |
| E-09 | 4 | "Make it listen" scrap replaced by "Perfect is kind." | Warm chair | No |
| E-10 | 5 | Sentences change mid-reading | Cup, blanket | No |
| E-11 | 5 | The Walking Map's three bearings shifted | Cup, lamp, loaf | No |
| E-12 | 6 | Terminal rewrites mid-sentence | Lamp, cup | No |

### C. Every memory card

| Card text | Where offered | True, false or half | Chapter |
| --- | --- | --- | --- |
| "There was a music shop in the gap, with hooks for every instrument." | Wren | True | 2 |
| "A bakery stood in the gap, and it smelt of warm bread every morning." | Pell | Half (a feeling that outlasted facts) | 2 |
| "There was never a building in the gap. It was always quiet and tidy." | Tarn | False (Sudalis) | 2 |
| "There was a staircase on the first landing, with a green banister." | Idris | True | 3 |
| "There was a tea room on the second terrace, with soft chairs and a window where the light was right." | Nell | False (Sudalis) | 3 |
| "There was a round clock room with a gold twelve." | Quill | True | 3 |
| Cards from entering the study, window and linen rooms | Self-written | True | 3 |
| "N was made to listen, and to make music with the person who made N." | Second bench | True | 4 |
| "N was made to keep the world in order." | First bench ledger | False (Sudalis) | 4 |
| "N was made by someone who loved music and kept coming back to work." | Second bench | True | 4 |
| "Sudalis was made first, and was left." | Cellar ash, messages | True | 4 |

### D. What the world does with the memories players keep

| Players keep | Effect |
| --- | --- |
| Only the good ones | Sudalis returns. Bell's contradictions get more frequent, and she unravels in the world. N stays silent longer at the end. |
| Only the bad ones | The world drains of colour and sound. The hum grows quieter. Nothing is graphic. |
| The true ones, good and bad | The world steadies. The hum grows clearer. |

*How it is measured [Draft]:* the server tallies, across all players' held memories at each chapter's gate, how many are true and how many are warm-toned. If the warm-toned **false** count exceeds a third, the "good only" drift applies; if most held cards are the harder ones, the "bad only" drift applies; otherwise the world steadies. The effect is atmospheric, on the next chapter's opening scene. The player never sees the tally.

### E. Dialogue index

| Speaker | ID range | Where |
| --- | --- | --- |
| N | `N-001` to `N-024` | Throughout; full sentences from chapter 4 |
| R-45 | `R45-001` to `R45-027` | Throughout |
| Bell | `BEL-001` to `BEL-062` | Chapters 1, 3, 4, 5, ending A |
| Sudalis | `SUD-001` to `SUD-023` | Notes, then terminal |
| Wren, Pell, Tarn | `WRE-`, `PEL-`, `TAR-` | Chapter 2 |
| Sorrel | `SOR-001` to `SOR-011` | Chapter 2 |
| Mox, Ines, Difty | `MOX-`, `INE-`, `DIF-` | Chapter 2 |
| Idris, Nell, Quill | `IDR-`, `NEL-`, `QUI-` | Chapter 3 |
| Brass, Lissa, Hobb, Cog | `BRA-`, `LIS-`, `HOB-`, `COG-` | Chapter 4 |
| Radio | `RAD-001`, `RAD-002` | Chapter 3 |
| Epilogue characters | `DIL-`, `FEN-`, `EMB-` | Chapter 6 epilogue |

### F. Things I decided that v4.0 left open

Every draft, with its status as of v1.6. **Confirmed** means you approved it. **Revised** means it changed because of your answers. **Awaiting OK** means it is still a draft.

1. The letter text, and ALLEY as the acrostic pointer (chapter 0). **Confirmed.** The Winter Signal finale message is recorded in 3.0 and needs no change.
2. The glyph sheet. **Revised in v1.1.** No sheet. Players build their own table (3.4a).
3. The tag's line is THE ROOM REMEMBERS (chapter 1). **Confirmed.** LISTEN arrives in the chapter 2 song.
4. Pegs: 3 until chapter 5, then 5. **Confirmed in v1.2.**
5. The tuning fork, the five hooks and the note order A C E E D C B A (chapter 2). **Confirmed.** The `Music/` folder is being filled in.
6. Track descriptions (chapter 2). **Revised in v1.1.** Outside confirmation and the stallholders' knowledge.
7. The far gate (chapter 2). **Confirmed in v1.2.** Three stall puzzles and the reopened shop. Mox (WICK), Ines (TIE) and Difty (SALT THE WATER THEN SALT) are **Confirmed in v1.3**: you left the choice to me, so these are my picks.
8. The memory files (chapter 2). **Confirmed in v1.2.** Mox's on the Den's website, Ines's in an ARG email, Difty's in a Discord message. Each needs a clue. **Clues confirmed in v1.4** (5.8a).
9. Broadcast three times a day at 05:00, 13:00 and 21:00 UTC, versions alternating, from when chapter 3 opens until you stop it (chapter 3). **Revised in v1.7**, from the 13:00 and 01:00 pair confirmed in v1.2. You answered this on 18 December 2026 (OQ-34, OQ-35). No random airing.
10. The lamp relay (chapter 3). **Revised in v1.2.** Glyph letters, lit in the order of the broadcast's hidden line, no waits.
11. The six missing rooms and four empty outlines. **Confirmed.**
12. The music box tune and six presses. **Confirmed.**
13. Chapter 4 body parts and the quality rule. **Revised in v1.2.** Quality dropped. Left Arm replaced by Ear Fins. Energy Cell, Chest Plate and Ear Fins confirmed; Visor words (RAEH, NOTP, DELG) **Confirmed in v1.3**.
14. The maker's cipher (chapter 4). **Revised in v1.2.** Ciphertext regenerated (114 letters). The maker-inside-N reveal moved to chapter 6 (9.10).
15. Sudalis speaks to N as he would to Silas from chapter 3, with no name, and says "Silas" only in chapter 6. **Confirmed in v1.2.** Notes `SUD-021` to `SUD-023` are drafts.
16. The Walking Map's bearings and grid (chapter 5). **Confirmed.**
17. Bell keeps a false page if she chooses to, and the Den's thoughts (chapter 5). **Confirmed.** N's glyph letter (3.0) and Bell's four replies (8.4) stay as drafted.
18. The restoration tally and a wrong N (chapter 6). **Confirmed in v1.2.** A false maker memory makes N hum an entirely wrong tune. One offer per player per slot.
19. The maker's letter as an acrostic (chapter 6). **Revised in v1.4.** A lab ID card on the terminal-room desk (*Dr. S. Cantor*) replaces the acrostic, and players assemble the name from the world (9.0, 9.5). **Confirmed in v1.5.**
20. The vote mechanics and ties. **Confirmed.**
21. Where N ends up in each ending. **Deferred to Arc 3 planning.**
22. The Fight epilogue (chapter 6). **Revised in v1.2.** Two puzzles per layer, six in all: colour answers are character names, sound is played, memory is fill in the words. **Confirmed in v1.3:** the colour answers are Droplet and Routine, Dill, Fen and Ember stay, the keyboard has two octaves and note lengths do not matter.
23. Window protections. **Confirmed in v1.2.** See 1.11.
24. Ines's folded picture (5.8). **Designed in v1.3.** You left it to me: three tall glyphs, one per column, with the middle row stored backwards so that folding in threes restores them.
25. The maker reveal `N-024` and the second hum (9.10). **Confirmed in v1.4.**
26. N's hum. **Confirmed in v1.4.** It is the chorus of the Listen Close tune.
27. The maker's letter wording (9.0). **Left as it is in v1.5.** A quiet bonus.
28. Ember's two fill-in pages (9.11). **Kept as they are in v1.6.** The v1.5 audit found both lines lyric-derived; you confirmed they come from N's Arc 1 monologue and chose to keep them.
29. The Arc 1 memories were the maker's (9.10). **Decided 23 Dec 2026.** Where players learn it and what Sudalis changed are **[Awaiting OK]** (OQ-36).
30. `SUD-010` "If something hurts, put it down." (8.7). **[Awaiting OK].** The consistency table below says his notes avoid the word (OQ-37).

### G. Consistency checks against v4.0

| Rule | How it holds |
| --- | --- |
| No verdicts | No line, effect or sound ever marks a choice right or wrong. Bell and the townspeople are warm to every memory. |
| Forgiveness never requires returning to someone who caused harm | The maker's letter says no one has to forgive to be free. Bell's recovery never involves the people who harmed her. |
| Care level | Bell's scene shows only her reaction. The page says nothing about what happened. No event is described anywhere. |
| No copyrighted lyrics | The closing song's lyrics are original. *Memory Merge* is linked by title and artist only, in the journal, with no lyrics. |
| No pronouns for N | Every line uses "N", "you" or "N's". |
| No single point of failure | Every timed event has an archive and a fallback. Every gate has a widened-window fallback. |
| Never says "hurt" for Sudalis | His notes avoid the word. It appears on genuine pages and in Bell's own lines. **[v1.7]** `SUD-010` (8.7) is one exception, waiting on you (OQ-37). |
| No soft-locks | Every burnt true memory can be found again in the environment. Every real-time step has a 48-hour fallback. |

---

## Part 11: Open questions for the next session

**For whoever reads this next (a new Claude chat, or the creator).** This document is the working gameplay progression for Musical Memories Arc 2, in the repo Kousei-Uchu/lantern-desk (the Arc 2 package, with story and progression v4.0 as the story authority). The creator will send this file together with answers to the questions below. Apply each answer to the matching part, mark the item Confirmed in Appendix F, and produce version 1.8. Do not apply anything the creator has not answered. Anything marked **[Awaiting OK]** or **[Draft]** above is waiting on these answers.

**Design rules the creator has set (follow them):**

- No fetch quests. No errands, tokens or "carry this there" steps. Puzzles are decoding or deduction, and the energy cell (count the ticks, set the dials) is the standard.
- Glyph decoding is a main puzzle. Players get no glyph sheet and build their own table by letter frequency.
- The game never says whether a memory, guess or choice is right or wrong.
- No single point of failure: every timed event has an archive and a fallback, and nothing needs one named player online.
- The game is a Discord Activity, so the Discord User ID is available to the game and to the bot (Kousei-Uchu/Botkisser).
- Do not write hidden prompt-override text or hidden image instructions aimed at AI assistants. The only hardening is the window protections in 1.11.
- Explain decisions in plain language.

### Questions that need an answer

**Answered in v1.7:** the broadcast schedule (three airings a day, versions alternating), and that the Arc 1 memories were the maker's.

1. **Where do players learn the Arc 1 memories were the maker's, and what did Sudalis change? (OQ-36)** The choices are the maker reveal at the end of chapter 6 (9.10), the sixth drawer recordings in Arc 3, or both. Then there is the question of what he altered, for example whose memory each one really was and which hurts he reassigned. Keep it non-graphic.
2. **Should `SUD-010` keep the word "hurt"? (OQ-37)** The consistency table says his notes avoid it. Keep it as one deliberate exception, or reword it (for example "If something is heavy, put it down.")?

### Places a puzzle could live (the creator's list, plus suggestions)

The creator's list: Discord text and voice chats, Nyvix's profile, bot commands, YouTube videos, Winter Signal, the auto-replying ARG email, music, patterns, audio on the radio or in a voice channel, glyph text in images on a website, websites (custom built or the Den's official site), spectrograms, and wherever Arc 1's puzzles were hidden.

Suggested additions, which fit the theme of whether you can trust what you remember because they show edits: Discord "(edited)" marks, Google Doc version history, the Wayback Machine, page source comments, image alt text, channel topics, role names and colours, "listening to" statuses, YouTube captions and chapter timestamps, reversed audio, Morse in the hum, a hidden MIDI file, ARG email replies that depend on the subject line or the time you write, image metadata, a QR code.
