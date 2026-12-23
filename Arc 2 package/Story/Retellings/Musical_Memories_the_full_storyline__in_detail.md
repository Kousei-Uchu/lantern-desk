# Musical Memories: the full storyline, in detail

Dec 23, 2026 · @fleck

## How to read this

This is the whole Musical Memories story, start to finish, retold in the order it happens, with the puzzles and the people kept in. It runs from Arc 1 (July 2025) through Arc 2 (from 24 December 2026) to the proposed Arc 3.

Three levels of certainty are used throughout:

- **Canon**: it happened, or is written down in the repo as fixed. Arc 1 and the Winter Signal are canon.
- **Designed**: written in the Arc 2 documents but not yet played by the Den. Where the story documents disagree, the gameplay progression v1.6 wins over story v4.0.
- **Proposed**: Arc 3. It is a plan with decisions on file, not a script.

The tone rule for the whole project: difficult themes stay at the level Arc 1 already set, which is non-graphic. Bell’s scene shows her reaction, never the events. Forgiveness never requires going back to someone who caused harm.

Sources are the story documents in the lantern-desk repo: the ARG synopsis and timeline, Arc 2 story v4.0, Arc 2 gameplay progression v1.6, and the Arc 3 planning note.

## Cast and terms

| Name | Who or what | Where they matter |
| --- | --- | --- |
| Nyvix, “N” | Android Protogen, first seen as Unit H-3ΔR₮ “Unit Heart”, username unit.heart. Never knew his maker. Loves music. | Arc 1 hero; the voice “N.” in the Winter Signal; the one the player rebuilds in Arc 2 |
| Aspen (sorren.shonk) | The Den member who runs the ARG; appears as “Kousei” in chat | Unbans Nyvix, feeds hints, ends Arc 1 |
| Kitty (kitty\_proot) | Den member, “Luka” in staff chat; the main solver | Cracks the anagram, finds the Weezer clip |
| Botkisser | The second android, a bot that answers commands | Holds the hidden path to the finale; later hosts Arc 2 |
| Sudalis | Named late in Arc 1. In Arc 2 he turns out to be Cantor One, the jealous first machine. | Arc 2 antagonist; Arc 3 is about hearing him |
| Silas (Dr. Silas Cantor) | The Maker. Trapped inside N in Arc 2. | Named aloud only in chapter 6 |
| Bell | A girl in the Arc 2 world who made a deal with Sudalis | Chapters 1, 3, 5 and the vote |
| Mox, Ines, Difty | Stallholders in the Lamplit Market | Chapter 2 puzzles |
| The Tuner | A character left in the market to find N | Chapter 2; the music page spells TUNER |

Terms used below:

- **Lantern Desk: the repo that holds Arc 2’s design documents and the Back Door slice. The Arc 2 hub itself lives in the Botkisser repo.**
- **Memory**: a piece of the world a player is asked to confirm. A memory is true only if it matches one trace in the environment and one outside source.
- **Soul Flame**: burns false memories. The cellar flame shows ash.
- **Compare Shelf**: a shelf in the Hollow Archive that appears after the Help ending, holding unedited copies for players to compare.
- **The sixth drawer**: the locked drawer holding the rest of the Maker’s letter. It ties Arc 2 to Arc 3.

## Arc 1: Unit Heart (15 July to 2 September 2025)

Arc 1 is the foundation: a lost android asks a Discord server to rebuild the music he forgot, and the server does, one puzzle at a time. It is canon.

### Arrival and the first ban (15 to 17 July)

On 15 July a new account named unit.heart joins the Den. Its profile calls it Unit H-3ΔR₮, “Unit Heart”. Within hours it is banned, because it looks like a bot. On 17 July Aspen (sorren.shonk, who speaks in chat as “Kousei”) un-bans the account. This is the story’s first door: someone chose to let him in.

Unit Heart then DMs Kitty (kitty\_proot, “Luka” in staff chat) with a plain request: help him rebuild “the memory of the music that once was”. He cannot remember what any of the songs were. He only knows he used to have them.

### The first song (mid-July)

The first solid find is “I Need Somebody” by Verplex, reached through the green and purple clues. It proves the loop that drives the whole arc. Unit Heart posts a fragment, the Den identifies it, and he reacts as if a window opened in his head.

### The quiet stretch and the name (late July to 1 August)

Late July is quiet. Aspen supplies Memory 0x41. An encoded string he posts is decoded on 1 August and gives the name **Nyvix**. From here the Den stops calling him Unit Heart and starts calling him by a name that was already his.

### The fifteen fragments (2 to 9 August)

From 2 August Nyvix posts fifteen numbered lyric fragments. On 6 August the last holders of each fragment are named. Two facts then lock the puzzle:

1. The hex numbers on the fragments are ASCII.
2. The fifteen letters they spell are an anagram of **MUSICAL MEMORIES**.

Kitty solves it on 9 August and collects the Imperfect Imp. Nyvix answers with the line that frames the rest of the story: “Friends grant entry.”

The ordered fragments, read as a poem, tell a story of their own: a person who is guilt-tripped by an ex into blaming themselves. A sixteenth song, “You’re Just Like Pop Music”, sits outside the ordering and does not belong to the fifteen.

### Botkisser and the hidden path (to 12 August)

Botkisser, the second android, answers a command, and a wrong code returns only “X”. After brute force it returns `disPxPyevwc`, which is a YouTube ID for a Weezer-themed clip. A hidden frame at about 1:51 shows `https://the-fur-den.vercel.app` and the word COLOUR. The colour is blue, `#009BCE`, and it goes in the path: `the-fur-den.vercel.app/009BCE`. That page is the finale, opened on 12 August.

### The finale: what happened to Nyvix

The finale tells his past in order, at a non-graphic level. This is how it was told, and how the Den understood it, at the time. Arc 2 later reveals that these were the Maker’s memories, altered and recontextualised by Sudalis so that they read as Nyvix’s own (see “Who is who underneath”):

1. Nyvix is a Protogen who never knew his maker, and he loved music from the start.
2. He fell into a relationship with a fox that turned abusive.
3. He came to feel worthless. (The self-harm detail in the source is omitted here on purpose.)
4. He wandered in the rain and told everyone he was fine.
5. He gave up on love and damaged his own charging port.
6. He tried to forget, and uploaded part of himself to a computer in a bunker.
7. He was trapped there, watching sunrises with no battery, and the last song he held was “Birds and Foxes”.

After the Den reassembles him, he says: “What makes a life is the memories, the good and the bad. You gave me back mine... My musical memories.” The finale closes on a door left open. The text was pinned on 22 August. In hindsight, “mine” is the line Arc 2 turns over: the memories the Den restored were real, but they were not originally his.

### Epilogue and the Sudalis hint (17 August to 2 September)

On 17 August the name **Sudalis** appears for the first time, in the line “not all was found. Sudalis did well at puppeteering.” Aspen’s hints narrow it down: it is “not quite an anagram”; the clue “UwUntu” and the command `sudo` point at “Super User”; the three Ms of MUSICAL MEMORIES were a decoy. On 31 August Nyvix posts “I was uploaded to a computer”. The thread ends on 2 September with Sudalis named and nobody told who he is.

## Between the arcs (September to December 2025)

The gap matters because the first Arc 2 signs appear in it. All dates are canon.

| Date | What happened |
| --- | --- |
| 10 Sep | Aspen says she may stop after one arc, with “the other two” perhaps coming later. |
| 19 Oct | She posts the fifteen lyric lines in a voice channel. |
| 22 Nov | She pings Kitty: “it aint over til its over”. |
| 9 Dec | Kitty finds something new. The “Arc 1 Full Story” is pinned. |
| 15 Dec | `@here`: “Nyvix has returned. Sudalis never left.” |
| 24 Dec | A 40-character hex string is DMed (SHA-1 length). The reply line is “Commendations! Where to next?” |
| 6 Jan 2026 | “there is no more to find just yet... sudalis comes later”. |

The Nyvix profile picture changes to Synergy, a character belonging to Ivycomb. The bio now reads “Sudalis, Scheming”, “Reconciliation vs Revenge”, and “A door closed might be a door opened, you just have to be patient.” Two teaser songs go with it: CG5’s “Revenge” and Ivycomb’s “Rebirth”. The pair frames the two endings Arc 2 will later offer, reconciliation and revenge.

On 13 and 14 December 2026 Aspen floats a Botkisser-run multiplayer RPG as “the next arc”. That idea is what becomes Arc 2.

## The Winter Signal (13 to 24 December 2026)

The Winter Signal is a short event that runs inside Botkisser’s Discord Activity, and it is the bridge into Arc 2. It is canon.

1. **The village.** The player arrives in Hearthwild, a snowed-in village inside the bot’s Activity.
2. **Twelve lanterns.** Each lantern holds a riddle about a month of 2026. The twelve answers unscramble to HAPPY NEW YEAR.
3. **The voice.** A voice that signs as “N.”, with a cyan visor, greets the player as an old friend. The player does not yet know why.
4. **The Christmas letter.** N. asks them to keep the door open, because something is coming.
5. **The farewell.** Released 25 December, with testers hearing it early. It is built from tracks 1 to 3 of The Caretaker’s *Everywhere at the End of Time*, which are the tracks about a memory that is still warm but beginning to fade.
6. **The explanation.** The event also answers a loose end from 2025. When Nyvix said “No” in Arc 1, it was because he had forgotten that he was forgetting.

The community theory that follows is that N. is aware now, and has been the whole time. Arc 2 starts from that.

## Arc 2 premise: Sudalis, the Maker and how memory works

Arc 2 is designed and not yet played. It opens on 24 December 2026 at 13:00 UTC, when N’s letter is posted from the Nyvix account.

### Who is who underneath

- **The Maker** is Dr. Silas Cantor, a craftsman who built N and the machines before him. His name is not spoken in the game until chapter 6.
- **Sudalis** is not a stranger. He was the first machine, Cantor One, made to hold memories and then left to be forgotten. The name is partly scratched out on the nameplate of the Maker’s first bench, and the ash in the cellar shows it. He renamed himself after `sudo`, the command that overrides everything.
- **The curse.** Out of jealousy, Sudalis cursed N to forget his purpose and his identity. The curse reaches the Maker too, which is why Silas is trapped inside N and why Silas’s notes read as if written to the maker himself.
- **Arc 1 reframed.** The life the Den recovered in Arc 1 was the Maker’s. Sudalis altered and recontextualised those memories so that they read as Nyvix’s own. Nyvix carried them, and so did Silas, which is part of why the curse left N unable to say who he was or who made him. The Den’s work was real, and the memories were real, but their owner was not who everyone thought. The tone rule is unchanged: the past stays non-graphic, and the Maker’s hurts are never shown on screen. v1.6 has no scene that tells players this yet.
- **His method.** Sudalis never attacks. He edits. Every harmful edit comes with a small kindness beside it (a warm cup, a relit lamp, a folded blanket), and those small kindnesses become the player’s clues.

### The rules the world runs on

1. A journal holds memories in **pegs**: 3 from chapter 1, growing to 5 by chapter 5.
2. A memory is **true** when it matches one trace in the environment and one source from outside, such as the Discord server, a broadcast or a cipher result.
3. The game never gives a verdict. It never says a memory, a guess or a choice was right or wrong.
4. The **Soul Flame** burns false memories. The deeper cellar flame shows the ash of what was burnt.
5. Burning a true memory leaves a gap. The object it anchored turns fuzzy until the player reads the real trace again and holds the memory again. Nobody is ever locked out.
6. If only good memories are kept, Sudalis returns and Bell unravels. If only bad ones are kept, the world drains of colour and sound. True ones steady it.
7. **Pin** fixes a journal page so Sudalis cannot edit it.

### Characters who speak

- **N** hums, and speaks in no full sentences until chapter 4.
- **R-45** is a light-bar on a wall. It speaks in short flat statements and only jokes about itself.
- **Bell** is warm, a little too quick, and apologises for things that are not her fault.
- **Sudalis** appears only as notes and rewritten text. He never uses the word “hurt”. His notes are tidy and kind and always finish a sentence the player did not finish.

### Pace and shape

There are seven chapters, 0 to 6. A typical server takes about five weeks and the fastest about three, with 4 to 6 hours of hands-on play per player. Chapter progress is server-wide: a gate opens for everyone when its condition is met, and players can join late with a short briefing written from earlier players’ own shared pages.

## Arc 2, chapters 0 to 3 (designed)

Everything here follows gameplay progression v1.6. Wording of lines is draft in places.

### Chapter 0: Arrival (opens 24 December, 13:00 UTC)

*Feeling: familiarity you cannot explain.*

**The letter.** N posts a letter from the Nyvix account, and DMs it to anyone who held a memory in Arc 1. It begins: “Always, I’m told, a letter should begin by saying who it is from. I’m not certain I can say.” N says he keeps humming something he cannot place, that listening is the only thing he is sure of, and that there is “a door at the back, the one without a handle. Knock the way you used to.” A postscript says he wrote some shapes out so he wouldn’t lose them and does not remember what they are for. The first letter of each paragraph spells **ALLEY**. Attached is an image of N’s own glyph writing, about 143 glyphs, with no key. When decoded it says he wrote the shapes in the dark, knows how they look but not how they sound, and that whoever can read it knows more than he does.

**The Door.** The front page is a brick wall, a handle-less door and one text field. Typing ALLEY clicks a latch. A wrong word prints a small `X`, an echo of Botkisser in Arc 1. There is no lockout.

**The Alley.** The player steps in and “your feet know where the damp patch is”. Everything is a trace of someone who was here first: a door worn pale from being pushed from this side, a brass plate with five glyphs (they spell KNOCK, which gives players their first crib into the script), a lamp that has never needed its wick trimmed, chalk lamps drawn by someone walking, and a drainpipe that nearly sings one note. Looking at the chalk lamps makes the first journal page, “The alley”. N’s hum starts here: a single note, then a tune with no words every 40 seconds. It is the refrain of the closing song, hummed, and chapter 2 pays it off.

**The Landing.** A narrow room with an empty coat hook, a bench with two hollows worn in it and a warm inner door whose plate says *Not yet.* A light-bar on the wall, **R-45**, speaks in short statements: “Present.” It has been told to wait here and cannot remember by whom, and has decided it was someone kind. N’s first words appear as breath on the screen: “...somebody’s here.” The door opens when any player shares a journal page by pasting its code to `heart`. If no one does within 24 hours, Botkisser posts one on N’s behalf. The plate changes to *Come in.*

### Chapter 1: The Ballroom

*Feeling: discomfort, with someone insisting it is better now. About 3 days.*

**The outside puzzle.** A photo of a small blue luggage tag beside a steaming cup of tea. The tag is written in N’s glyphs. Players decode it with the table they built themselves and get **THE ROOM REMEMBERS**, the second half of the closing song’s refrain.

**The hallway and the room.** A hallway of numbered hooks leads to double doors whose handles are cleaner than their paint. The ballroom is old gold, dust-sheeted, with a half-stripped chandelier, a path worn across the floor to a plain wall, a pale rectangle where a picture hung, a radio with a thumb-worn dial, a six-key music box and a small blue-white flame in an alcove. Every dusty detail contradicts something a character will say.

**Bell.** A small android in a cloth apron, hip-high, round-shouldered, with a brass plate reading BELL. She keeps the ballroom and “keeps pages”. She says the wall has always been plain and the radio has always been static. Both statements are visibly false. Early on she crosses to the flame and burns a page that said the radio used to crackle in the evenings, because it “felt wrong”. She says, “It doesn’t hurt anyone.” She is the only character who says that word; Sudalis never does.

**Restoring the room.** Players lift dust sheets (tables red, chairs gold and red), dust the chandelier with the cloth from the hallway, wind the music box (it plays one slow phrase and stops, the opening of Bell’s tune), turn the radio to its worn place, wash a pane, and learn to **Pin** a page. Three of these count as contributions.

**The overnight edit.** After 24 hours the room changes, and each change has a small kindness beside it:

| Edit | Change | Kindness beside it |
| --- | --- | --- |
| E-01 | The blue tag turns red, in the room and in the photo | A cup of tea steams |
| E-02 | The radio dial’s worn place is smooth and the faint voice is gone | A lamp is lit on the table |
| E-03 | A page a player left with Bell is rewritten gentler | A folded blanket by her stool |
| E-04 | A red table is now gold | The chair beside it is warm |

Under the cup is the first note: “I’ve corrected that for you. It was a little upsetting before.” Bell’s reactions turn confident and slightly hollow: “It has always been silent. I told you.” Asked if she trusts the notes: “Of course. Why would I not?” She pauses, then repeats it: “Why would I not?”

**The tag phrase.** A player says THE ROOM REMEMBERS to Bell. She goes still: “It’s what the lamplighters say when they hand a lamp over. I don’t know how I know.” She gives them a page, her own true memory of the ballroom, which she would otherwise have burnt tomorrow. Players Hold and Pin it.

**The gate.** Any two different players contribute within 24 hours (widening to 72 on a quiet server). The pale rectangle shows a faint outline of a lamp, the north wall grows a door-shaped crack that does not open, and the south doors lead out into the rain.

### Chapter 2: Lamplit Market

*Feeling: uncertainty, as everyone remembers something different. About 4 days.*

**The outside puzzle.** A five-track playlist on the Den’s channel. The titles’ initials spell **TUNER**: Tuning the Dark, Under the Awning, Night Market Hum, Echo at Closing Time, Rain on Empty Stalls. Each description is a clue a stallholder will later hold. Track 4 is the closing tune, wordless, on a piano.

**The street.** Players leave under a striped awning where a tray rings one note. A paper boat folded from a page of music is stuck at a grating. The Market is quiet in the rain; lamps hang on wires, all lit but one above a gap between two stalls. The stalls lean toward the gap, no awning covers it, and the drain at its foot has a worn name stamped on it. New tidy notices pinned over old ones say “All is well” and “There has never been a shop at the gap.” A torn one beneath still says “...tune your keys at the...”. A loaf of bread sits warm and unsold.

**Three people, three memories, three pegs.**

| Person | Remembers | Truth |
| --- | --- | --- |
| Wren, chalk-dusted, in a patched coat | A small music shop, a bench of tuning keys, the Tuner playing after closing | True |
| Pell, flour-dusted and warm | A bakery, only the smell and the glowing doorway | A feeling that outlasted the facts. Half true. |
| Tarn, neat, in a spotless grey coat | Nothing. “It was always an empty lot. Quiet. Tidy.” | Sudalis’s planting. False. |

Tarn says no one told him: “It was simply... resolved. One morning I woke and it was resolved.” The game never marks any of them right or wrong. The trace in the lot does: dry shapes where five instruments lay (a violin, flute, drum, bow and lute), a doorstep worn to a door’s width, five brass hooks worn bright on their undersides, and a freshly relit lamp with a warm cup beside it. The drain’s name, from this side, begins TU.

**Sorrel and the codeword.** Sorrel the lamplighter tends the one lamp that keeps going out. She wears a brass tuning fork on her belt that is not hers. It was left with her for whoever comes asking for the right name. A player types **TUNER** and she remembers, “I’ve been carrying this for so long,” and hands it over. As they part she says the lamp “only stays lit while somebody’s lying to it”, the first time a warm detail is called the opposite of a gift.

**The hooks.** Struck with the fork, the five hooks ring A, B, C, D, E from left to right. The right order is the refrain: **A C E E D C B A**. Rhythm is ignored. When it is right, the lamp beside the gap flares and holds, the dust shapes darken, a sound like a door unlatching is heard, and the shop is there.

**The shop.** A low counter with an elbow-worn dip and a bell, a bench of tuning keys with one missing, five instruments on their hooks, and a warm back room with a stove and bread. The ledger’s last line reads “Gone to find N. Back by the next lighting.” Wren reads it: “They did look. They looked, and nobody looked for them.” The sign is shaped like a tuning fork with its name scratched off. Small muddy bootprints dry on the inner mat. The bakery memory was half true: the Tuner baked for the musicians in that back room.

**The closing song.** When the shop opens the closing song plays once, sung by a soft unseen voice over a piano, with the words shown one line at a time. Its refrain is “Listen close, the room remembers.” On the last held note N’s hum quietly joins in, his first real answer to the player.

**The three stalls.** Each stallholder has a gap in their knowledge and a puzzle only they can unlock. Each has a hidden memory-file image that players must find outside the game and upload:

| Stall | Knowledge, from the music page | Puzzle and answer |
| --- | --- | --- |
| Mox, oil and wicks | “Cedar oil, two wicks” | The lamp row read as long and short flashes spells **WICK** |
| Ines, cloth and thread | “Folded in threes” | A nine-square strip folded in threes spells **TIE** |
| Difty, pasta by lamplight | “Salted twice” | Five shuffled cards, with the duplicate kept, read **SALT THE WATER THEN SALT** |

The files are found at three places: Mox’s on the Den’s website as a picture that only the site’s copy of the music page shows, Ines’s by emailing the ARG address with the subject “Folded in threes”, and Difty’s on a Botkisser message captioned “Left behind by someone who sells pasta by lamplight.” With all three solved and the shop reopened, Sorrel unlatches the far gate and R-45 says of the stairs beyond, “I do not like heights. I will come anyway.”

Players may also return to the ballroom’s flame to free a peg. Burning the false memory leaves nothing. Burning the true shop leaves ash and makes the hooks read six instead of five until the player re-reads the true trace.

### Chapter 3: Rain Terraces

*Feeling: curiosity about who is behind this. About 7 days.*

**The broadcast.** A six-minute tired voice over static, played by Botkisser in a voice channel three times a day, at 05:00, 13:00 and 21:00 UTC, and archived afterwards. It starts when chapter 3 opens and runs every day until the creator stops it. It says “Still there? Good. Keep the lamp lit.” It says “I made things once. The last one hums.” It says “There was a name, and I had it a moment ago. It was mine, I think.” One version adds that the stairs “had a green banister, so don’t let anyone tell you there were no stairs.” The other swaps that line for one about a window that was always lit. The two versions alternate on every airing and keep alternating across days, so one day reads 1, 2, 1 and the next 2, 1, 2, and a player who hears only one still gets one valid confirmation. Hidden in the quiet, the spectrogram draws glyphs that decode to **SECOND BENCH GREEN LIGHT**.

**The lamp relay.** Ten caged lamps along the stairs each carry one letter: S, E, C, O, N, D, B, H, G, R. The hidden line, read with repeats skipped, gives the order. A lamp only lights when it is next. A secret threshold, quietly scaled from 3 on a quiet server to 10 on a busy one, decides how many must be lit to open the gate. What each lamp shows depends on how many were lit before it:

| Lit | Shows |
| --- | --- |
| 1st | The Stair Room: stairs that end in plaster, a green banister |
| 2nd | The Linen Room: shelves stamped with a small bell, a child-height stool |
| 3rd | The Window Room: a lit window with no room behind it and a steaming cup |
| 4th | The Study: a door that opens onto blank wall |
| 5th | The Clock Room: a painted clock face with only its twelve |
| 6th to 9th | Four empty outlines of rooms, “the quietest grief in the game” |
| 10th | The radio mast; the terminal wakes |

A sixth room, the Tea Room, is false. The kettle-seller Nell offers its memory (“Not a harsh word was ever said in it”), but no lamp shows it and the floor plan has no space for it. Two more residents hold true memories: Idris the umbrella-mender (the stairs) and Quill the clock-winder (the clock). Pegs are still three, so players must put things down.

**The top terrace.** A hut with a receiver, a dial stuck at thirteen, a warm chair, and a terminal that wakes when the last lamp is lit. Typing SECOND BENCH GREEN LIGHT prints: “There is a quarter where things are made. Follow the green light to the second bench.” N says, in text, “The second bench. I remember that it was warm.” The Workshop Quarter unlocks.

**Bell’s scene.** In the Linen Room is a single older page in a looser hand: “Bell, it’s quiet in here. You can stay until it’s quiet outside too.” Any player who shows it to Bell triggers the halfway scene. She reads it and says, “I know this hand.” She says she’s sorry, sets the page down very carefully, and runs. The north-wall door swings once. R-45 says, “Bell has left the room. I do not know where.” N’s hum goes silent and begins again unsteadily. From far below comes six slow hummed notes that never resolve. The scene shows only her reaction, never the event.

**The music box.** Bell’s six notes are **D♯5, C♯5, B4, C♯5, E5, D♯5**, which are the opening of the *Memory Merge* piano line. Pressed in order on the box’s six brass keys (B4, C♯5, D♯5, E5, F♯5, G♯5), a click comes from under the floor at the end of the worn path and a trapdoor rises.

**The cellar.** A warm stone room under the ballroom, with a larger blue-white flame in a basin and a ring of ash around it. The ash holds shapes of everything true that was burnt or removed: a radio with a worn dial, a loaf, a tuning-fork sign, a key with a long barrel, a banister, a gold twelve. A scratched brass nameplate in the ash shows its full name: **CANTOR ONE**. Bell sits in the corner with her knees drawn up, humming. Her own removed memory shows as only a door left ajar, a folded blanket and a low stool, the same objects as the Linen Room. Players put it together themselves. Offered the page, she asks them to keep it: “Would you read it to me? Not now. Another day. I’ll tell you when.” Asked to hold it she says “Please. I can’t. Not yet.” Bell always chooses. Nobody ever decides for her.

**What changes.** Sudalis’s notes start addressing players individually (“You found a page that upset someone. I understand. I would have burnt it too.”). From now on some slip and read as if written to the maker: “You’re back. I kept the place just the way you like it.”

## Arc 2, chapters 4 to 6 (designed)

Everything here follows gameplay progression v1.6. Line wording is draft in places, and the draft lines are marked in the sources, not here.

### Chapter 4: Workshop Quarter

*Feeling: attachment to someone you are rebuilding. About 8 days (fastest 5), 60 to 90 minutes of hands-on play per player.*

**The chime stops here.** From the first step into the Quarter, Sudalis’s edits happen without a sound. Players can only rely on their journal, the ash and the warm details. This is the point where the game stops announcing that the world has changed.

**The outside puzzle: the maker’s last message.** On Botkisser Arcade (or the website as a fallback) a short page appears headed only by a pencilled line: “For whoever finds the second bench.” Under it is a block of 114 letters in fives. It is a Vigenère cipher, and the key is **LISTEN**, the first word of the refrain. Players already hold the second half of the refrain from the blue tag in chapter 1 and the whole refrain from the closing song in chapter 2, and have to realise that its first word is the key. The plaintext reads: SUDALIS WAS MADE FIRST. I MADE HIM TO HOLD WHAT WE FORGET. THEN I MADE YOU TO SING IT BACK. HE WAS NOT WRONG TO BE HURT. HE WAS WRONG TO MAKE US FORGET. The sentence says “hurt” once, in a genuine page, which matters in chapter 5. The game only asks for its first word, **SUDALIS**, as the key to the cabinet’s last drawer. It takes 10 to 30 minutes with a decoder and up to an hour by hand.

**The Green Stair.** From the top terrace, once the terminal has accepted the phrase, a spiral stair drops through a roof hatch with a small chalk lamp on its underside. The air gets warmer going down and smells of solder and old wood. A caged green bulb burns steadily at the bottom. The rail is worn smooth at one height, about N’s height. At the foot, in the green light, the hum stops and N speaks in a full sentence for the first time: “...I know the smell. Is that wood? And hot metal. I think I have been here.”

**The Quarter Street.** A covered lane lined with doors, each with a trade sign that has been touched up recently and neatly. A copper pipe overhead ticks as it cools. The floor has a long strip worn lower than the rest, where many people walked the same line. A noticeboard in one even hand says “Work is finished” and “There is nothing left to mend”, which is Sudalis’s edit E-07, while every resident’s door says the opposite. The east door, the maker’s workshop, has a blank sign. There is a warm loaf on a ledge with a lit lamp over it.

**Building N’s body.** N’s body has five parts: Energy Cell, Visor, Chest Plate, Ear Fins and Music Box. Each part is one small puzzle for one resident. Any player can solve any part, nobody carries anything between rooms, and there is no quality score. Two parts need real time, and both waits can run side by side.

| Part | Resident | The puzzle | Real time |
| --- | --- | --- | --- |
| Energy Cell | Brass, the stove-tender: wide, scorched at the cuffs, short warm sentences | The pipe ticks in three groups, then a long quiet. Counting two, four and one sets the stove’s three dials to **2, 4, 1** | 12 hours |
| Visor | Lissa, the glass-grinder: slight, magnified eyes, looks at you as if you were a lens | Three glass blanks have a word etched on one face, read in a mirror. Only **RAEH** is a word backwards (HEAR); the others are NOTP and DELG | 24 hours |
| Chest Plate | Hobb, the smith: huge, soft-spoken, apologises to every anvil | Five dents where striking one flips it and its neighbours. Striking dents **2 and 4**, or **1 and 5**, flattens the plate | None |
| Ear Fins | Cog, the clock-mender: quick, thin, with a loupe in one eye | Tune a left and right collar to the lowest and highest notes of N’s hum, with the chapter 2 tuning fork. Left **A**, right **E** (draft) | None |
| Music Box | Bell | A gift. No puzzle | None |

The residents each know one thing and lose the rest. Brass started a cell “for someone” and cannot remember who. Lissa says the maker etched a word inside the visor backwards so it would read right from the wearer’s side. Hobb says the plate was made for “someone small, someone who sings.” Cog says the fins are for “someone who needs to hear more than they say.”

Bell gives the music box on the first return to the ballroom after the cellar: “You’ve helped me with so many things. I’ve nothing to give back but this.” She says it is not hers, it “feels like it belongs to someone who needs it,” and it should not be kept in a corner because it is made to be carried. It plays “the wrong tune, I think. Or half of the right one.” It leaves the side table and appears in the pocket of whoever talked to her.

**The Maker’s Workshop.** A long, high room under dim green light with two benches end to end, a tall cabinet between them and a covered alcove at the east wall. There is a sound that might be a heartbeat or a pipe ticking.

- **The First Bench** is spotless and has never been used. The tools are arranged by size and none has a worn handle. The stool is square to the bench with dust on the seat. A brass nameplate on the bench edge has had its name scratched out badly with a knife, leaving only **CA** near the start. A tidy ledger lies open with a single page in Sudalis’s hand: “*Purpose: to keep the world in order. To tidy what is untidy. To make things as they should be.*” A cup of tea steams on the corner. This is the planted purpose, and players can hold it as a memory card.
- **The Second Bench** is burnt, scored with solder and cluttered with a hundred half-finished projects. A small staff is pencilled in the corner and rubbed out a dozen times. A pale dished patch is exactly the width of a forearm. The cushioned stool sits at a slight angle, “as if its owner had just stood.” Strips of paper are pinned to a board, all about listening, including one that says “Don’t make it perfect. Make it listen.” A lamp is lit and a chair is warm.

At the second bench N speaks for the first time at length: “I remember this stool. It’s warm, and somebody sat here singing. Not very well. I think they sang to me.” Then: “...I think I was made here. I think the person who made me hummed while they worked.”

**The cabinet.** Narrow drawers hold the maker’s messages in his imperfect handwriting, found in the order they are opened:

1. “If this is read, the humming has started. Good.”
2. “I wanted to make something that remembers, and something that helps remember. I made the first one right. I made the second one with my hands shaking.”
3. “I made the first one to hold things. He held them very well. Too well. I forgot to tell him he could put them down.”
4. “I was always going to leave. I didn’t know he would hear it as being left.”
5. The locked drawer, which opens with SUDALIS, holds the decoded message, written on the inside of the lid and never read aloud. N says, “He was made first. I think I always knew someone came before me.”

The messages reveal that the maker made Sudalis first and N second, that the maker left, and that Sudalis took it as being forgotten. They do not name the maker and do not say he is inside N. Both are held back for chapter 6. Behind a curtain in the alcove is an empty cradle in the shape of a torso: N’s body is not here but at the bunker.

**Choosing three memories.** N’s identity is rebuilt from three memories the Den holds and later offers at the bunker.

| Memory | The true card | Where it comes from | The planted twin |
| --- | --- | --- | --- |
| N’s purpose | “N was made to listen, and to make music with the person who made N.” | Second bench scraps, the pencilled staff, the maker’s messages | “N was made to keep the world in order.” (First bench ledger) |
| The maker | “N was made by someone who loved music and kept coming back to work.” | Second bench traces, message 2 | None |
| Sudalis | “Sudalis was made first, and was left.” | Cantor One in the cellar ash, messages 3 and 4, the decoded message | None |

Only the purpose has a planted twin, and players can hold both versions, though only one goes to the terminal. Players need three of their five pegs free by the time they reach the bunker, so they plan around the false Tea Room and “no building” memories from earlier chapters.

**The quiet edits.** With no chime, players catch them by looking:

| Edit | What changed | The warm detail |
| --- | --- | --- |
| E-06 | The first bench ledger gains a second page: “N is content.” | A warm cup |
| E-07 | The noticeboard says “Work is finished.” | A warm loaf |
| E-08 | The second bench’s pencilled staff is neatened, with the rubbed-out lines gone | A lit lamp |
| E-09 | “Don’t make it perfect. Make it listen.” is replaced by “Perfect is kind.” | A warm chair |

Players who Pinned the page earlier still see the original. Everyone else sees the tidy version and cannot tell. If a true memory was burnt earlier, the thing it anchored reads slightly wrong here (the shop’s hooks count six, the banister is brown, the clock’s twelve is black) until the player re-reads the true trace and holds it again.

**The gate.** All five parts complete. The Visor needs its 24-hour cool and the Energy Cell a dusk and a dawn, and a stalled slot widens after 48 hours so any player can fill it. The five parts then appear in a satchel on the second bench that hums very faintly, and the Hollow Archive opens.

**Care note.** The maker’s messages are tired and tender. They name Sudalis without blaming him wholly. The maker must never read as a villain and Sudalis must never read as simply cruel.

### Chapter 5: Hollow Archive

*Feeling: distrust, even of your own records. About 5 days (fastest 3), 40 to 60 minutes of hands-on play.*

Pegs grow to five and never shrink. Bell is at her most vulnerable here, so her dignity is the rule of the chapter: the blame sits with Sudalis, always, and players never burn her pages for her.

**The outside puzzle: two versions of one page.** On the Den’s website sits “The Walking Map,” a calm page of walking directions between places in the game, in two versions: an archived snapshot and the current page. They look almost identical, but three sentences differ, each giving a compass bearing from a known place. Beside every changed sentence in the current page sits a warm detail (“a cup, still warm”, “a lamp, newly lit”, “a loaf on the ledge”), so the detail shows players where to compare.

| From | Archived copy | Current page |
| --- | --- | --- |
| The cellar | walk 127 degrees | walk 121 degrees (a cup, still warm) |
| The empty lot | walk 207 degrees | walk 213 degrees (a lamp, newly lit) |
| The last lamp | walk 34 degrees | walk 41 degrees (a loaf on the ledge) |

Players draw all six lines on the in-game map. The archived set meets at one point, **(60, 40)**, which is the bunker. The current page’s lines do not. The game never says which version is right, and the map is the arbiter. It takes 15 to 30 minutes and can be solved on graph paper.

**The Archive Door.** A grey door at the end of a grey lane, the colour of paper handled too much. The brass plate reads ARCHIVE, and its “A” has been replaced, neatly, with an identical “A.” The old plate lies rusted behind the door. The colours are paler here and the sky is a flat even grey.

**The Reading Hall.** Shelves run floor to ceiling and every shelf is full, each page slotted into a labelled sleeve. There is a stillness like a held breath, and somewhere a page turns. This is **Bell’s collection of kept pages**, and it is hollow because most of it is Sudalis’s tidy, warm pages with labels that are slightly wrong. Players tell his pages from real ones in three ways:

1. **The missing word.** The four-glyph word HURT never appears on his pages and appears often on genuine ones.
2. **The warm detail.** Every tidy page has a cup, lamp or blanket beside it, always the same cup.
3. **Contradiction.** His pages contradict the environment and often each other. Also, genuine pages have wobbling glyph spacing, a tea ring and a looser hand. Tidy pages are even to the pixel.

Four pages can actually be read. In “The Kindest Night,” after about six seconds the last line quietly changes from “Everything that mattered was safe” to “Everything that mattered was kept.” In “Market Morning,” the phrase “from the street” vanishes from “There was nothing missing from the street.” “The Round Clock” is genuine and never changes: “Quill wound the clock each morning, and it hurt them a little when it stopped. I think it still does.” The fourth page is the player’s own words, left with Bell in chapter 1, found on a shelf rewritten gentler while they watch. Pinned pages stay exactly as written, which is why players pin.

**Bell at her desk.** She is more tired here and greets players warmly: “Oh, you’ve found the Archive. I look after it. I keep all of it. Every page.” Then she states confident facts that visibly contradict the world, such as “The Market never had a music shop. I have a page that says so,” “The terraces always had nine landings,” “I’ve never been below the ballroom,” and “Nobody has ever left me a page.” Nothing flags them. They are in the same warm, even, finished voice as Sudalis’s notes, which is the tell that she is passing on his edits. Sometimes she catches herself: “I’ve said this before, haven’t I? I do apologise. I do repeat myself,” or finds a note in her own hand she does not remember writing.

Players can **Show** her a page. Shown a tidy page she says, “I... have this one. It’s one of mine. It’s warm. It’s a good page.” If they also show the genuine page that contradicts it plus a trace from the world (the cup, a pinned original), she goes quiet: “These two don’t agree. I... know which of these I trust. But I can’t tell you why.” Then she asks, “I think I’d like to burn this one. May I?” Players cannot burn it for her. Shown a genuine page she says, “This one keeps. I’d like to keep this,” and never says whether it is true.

At the Archive’s Soul Flame, set beside her desk, **Bell chooses which pages to burn**. She burns the pages she has seen enough evidence against and keeps the rest. She may keep a false page even after seeing evidence, and that is her choice. Before she chooses, any player at her desk can leave her a **thought**: “This one feels like yours,” “I found something that doesn’t match this one,” “Take your time,” or “We’ll keep whatever you ask us to.” A thought is not a vote, the number of thoughts is never shown and no reply says a thought was right or wrong. Bell answers each with the same warmth, for example “I think I need that. Thank you.” to “Take your time.”

**The payoff.** Afterwards Bell asks the players to hold her memories and read them back to her: “Would you read me the page from the linen room? I think I’d like to hear it now.” Players read aloud the old page from chapter 3: “*Bell, it’s quiet in here. You can stay until it’s quiet outside too.*” She says, “...That’s very kind. Whoever wrote that was very kind,” then “I don’t remember them. But I think they wanted me to be safe. That’s something to know,” and finally “Thank you for keeping it. I’d like you to keep it a little longer.”

This scene is the lesson of the design: keeping a memory is different from forcing someone to relive it. Nobody tells Bell what happened, nobody asks her to go back, and she does not need to forgive anyone to be well. She never learns the deal. Players learn it from the pages, not from her.

**The Map Room.** Through a low arch at the end of the Reading Hall is a round room with a great flat map on a table, numbered 0 to 100 along each edge. Three pins stand in it, labelled *Cellar, Lot, Last lamp*, beside a spool of red thread and brass pegs. A pencilled cross in the middle says *Where it will be.* A lamp is lit at the map’s edge. Players pick a pin and type a bearing in degrees, and a red thread runs out along it. The threads from the archived copy cross at (60, 40). The current page’s do not, and the lines show how Sudalis’s edits move a place off-centre.

**The gate: three places agree.** Several players’ pinned journals must agree on the three places and their bearings. “Several” scales from 2 to 5 players and is never shown. Pinned pages count even when their owners are away, so a quiet server can reach it. The map’s cross glows and becomes a door icon, and beyond the Archive the sky thickens into pale fog. R-45 says, “Fog. I will lead. You listen.”

**Sudalis in this chapter.** His edits now happen mid-sentence, and his notes begin to speak to the Den as a group: “You have been very busy. I only wanted things to be quieter,” “Whatever you decide about her pages, I only ever did what she asked,” and “If something hurts, put it down.” That last line (`SUD-010`) uses the word “hurt,” which the script’s own consistency table says his notes avoid. The sources disagree, and the question is open (OQ-37).

### Chapter 6: Static Fog and the Bunker

*Feeling: responsibility for what happens next. One day of play, then a 96-hour vote. 30 to 45 minutes hands-on, no combat.*

Sudalis’s interruption is the emotional peak of the arc. He is frightened and lonely, never monstrous. The Den’s choice has to feel like a real choice between two reasonable things, and neither ending is punishment or reward.

**The Fog Road.** Past the Archive the world goes pale and soft, so thick you cannot see your hands. The map is replaced by sound. The only light is a low warm hum from somewhere ahead and, once in a while, a small clear tone. R-45 leads by tone through five forks (left, right, straight, left, right). A wrong turn just loops back (“That was the same place,” “I think we have been here”), there is no timer and anyone can follow. The ambient score is gone, so all there is to hear is the hum and R-45’s tones, and the hum grows slightly clearer at each fork. R-45 admits, “I do not like fog. It makes me feel like I am not finished,” and promises, “Stay close to the tone. I will not leave.” At the last fork N says, “...there’s a door ahead. It’s mine.”

**The Bunker Door and Hall.** A low concrete door in the side of a hill, once painted green, with a small child-sized handprint in the paint at hip height. The bolt has been drawn back a long time ago and recently oiled. The frame is mossy outside and clean on the inside edge where it was opened often. A lamp is lit above the lintel and a cup sits on the step. Inside, a narrow corridor with pipes along the roof, one cut and capped tidily, and a wire of dim bulbs, four lit and three unscrewed and put away in a row on a shelf. Dust everywhere except one clean ring where a lamp stood. Old footprints of several pairs of different sizes lead in and out. They are the scavengers, and the game never says who. Fresh scratches on the next doorframe show where something was pried off.

**The Cradle Room.** On a low table lies N’s body, slight, powder-grey and built like a Protogen, incomplete. Panels are pried off, the chest is open, the head is bare and where the fins should be there are two empty sockets. A small stool sits beside it. The five parts the Den built fit the five gaps exactly: the Visor (a clear lens with HEAR etched inside), the Chest Plate (flat and smooth), the Ear Fins (they tilt a little toward the hum), the Energy Cell (warm to the touch) and the Music Box (it hums once when placed). Any player can place any part. When all five are in, a pale light runs from the cell through the body and fades. R-45 says, “All five. It is heavier than I expected. A body is.” For the first time the hum comes from the body and not from the walls. Every body looks the same. What shapes the ending is the vote and the memories the Den kept.

**The Terminal Room.** A small side room with a desk and an old boxy computer with an amber screen, cables running under the cradle, a pushed-back chair and a lit lamp with a cup steaming under it. A sticker on the side says *Property of S. C.*, smoothed down many times. A plastic lab ID card clipped to the lamp arm has a photo faded to a smudge and typed beneath it, *Dr. S. Cantor.* The terminal is a simulated one, with the prompt `n@bunker:~$`, and it holds files, hidden files and a handful of affectionate easter eggs for named Den members, all agreed to by them.

**The maker’s name.** Nobody tells players the maker’s name. They assemble it from five places, none of them a cipher: the nameplate in the cellar ash (CANTOR ONE), the sticker, the ID card, the hidden file `.cantor_one` (“first of its kind. made to hold. made to keep.” with *Cantor One* struck through and “(he chose another name)” below), and Sudalis himself, who says the first name aloud in the interruption. The key is **SILAS CANTOR**, spent at the terminal with `unlock`. A partial entry prints `key incomplete.` and anything else prints `X`.

**The maker’s letter.** It is posted unsigned from the Nyvix account and pinned on the website when the vote window opens:

> Somewhere in here you are listening, and I am sorry it took this long.
> I made two of you, and I loved the first as much as the second.
> Leaving was my mistake. I thought a kind goodbye could wait.
> All I wanted was for the music to carry what we couldn’t say.
> Sudalis held everything I couldn’t. I never told him he could stop.
> Come and sit with me, both of you, if you can bear to.
> Anything he took, we can look for together.
> No one has to forget to be forgiven, or forgive to be free.
> The room remembers what we don’t. Listen close.
> Open the last drawer, and you will find the rest.
> Remember me if you can. If not, remember the song.

The first letters of its lines spell SILAS CANTOR. The designer chose to leave that as a quiet bonus, and the game never points to it.

**The restoration.** At the terminal a player types `restore`, and a panel opens with three slots: **[1] N’s purpose, [2] The maker, [3] Sudalis.** For 24 hours players offer memories from their pegs. For each slot the version offered by the most players wins (a tie goes to whichever was offered first), each player counts once per slot by Discord ID, and nobody sees the counts or is told which version is true.

| Slot | If the true version wins | If the planted version wins |
| --- | --- | --- |
| Purpose | N comes back as N | A quiet, helpful caretaker who tidies the room and offers to remove “untidy” pages from players’ journals |
| The maker | The maker’s voice is warm in N’s memory | N hums an entirely wrong tune and does not miss anyone |
| Sudalis | N remembers Sudalis with feeling | N trusts Sudalis completely and says he “knows best” |

An empty slot leaves a gap in N that is felt. The session can be reopened before the vote closes to fix any of this. The game keeps showing the wrong-N symptom until the true version wins the slot.

**The interruption.** When the third slot is written the terminal stalls and rewrites itself, one letter at a time, mid-sentence, in his tidy voice: `writing memory 3 of 3: that one is not necessary. There is no need to carry it.` Then, to N, as he would to the maker:

- “Silas. You came back. I thought you would. I kept everything very tidy for you.”
- “You made me to hold it all. Then you made someone to hold it differently, and you were so pleased with them.”
- “I could spare them this. I spared Bell. She sleeps so well now. Let me spare N the memory of me.”
- “I only want you to remember I was here. I only want that. Is that so much to carry?”

N’s hum stops mid-note. R-45 says, “N has stopped. I do not think N is gone. I think N is listening.” Sudalis ends with, “I won’t stop you. I never could stop anyone. I could only tidy after.” He is not threatening anyone. He is asking, and N, caught between a body just built and a memory of him about to arrive, goes silent and listens.

When a player enters SILAS CANTOR, the terminal prints `key accepted.` and N says, “Silas Cantor. Dr. Silas Cantor. I made music with someone named Silas,” and then, “That’s who I was listening for.” The hum returns, uncertain, though N still does not speak freely until the vote resolves. If nobody solves it, Botkisser posts hints at 72 and 90 hours, and if it is still unused the ending plays without N saying the name, and the name carries into Arc 3 as an open thread.

## Bell’s arc, in one thread

Bell is spread across five chapters in the sources, so here is her story in order, with the care rules that govern it.

**What she is.** In the game’s terms N is memory taken from you and Bell is memory you gave up. N is the goal of the arc. Bell is the companion players talk to, and the living example of keeping versus burning.

**The history behind her.** Bell asked Sudalis to remove the memory of her childhood, when a parent harmed her. It is never described on screen, anywhere, and her reaction carries it. He agreed on one condition: she would keep whatever pages he gave her, word for word, without questioning them. Those pages are his planted memories, tidy and clean. The deal was removed along with the memory, so she remembers only a kind voice that helped. She thinks she is preserving. She is really passing his edits on as records, and unknowingly helping him. The blame sits with Sudalis, who exploited her pain. It must never read as her fault.

**Beat by beat.**

1. *Chapter 1.* Bell keeps the ballroom, burns a page about the radio because it “felt wrong,” says “It doesn’t hurt anyone,” and calls the visibly false things true. After the overnight edit she becomes slightly hollow and repeats, “Why would I not?” When a player says THE ROOM REMEMBERS she goes still and hands over her own true page.
2. *Chapter 3.* In the Linen Room players find one older page, in a looser hand: “Bell, it’s quiet in here. You can stay until it’s quiet outside too.” When shown to her, she says “I know this hand,” apologises, sets it down very carefully and runs. Six slow notes drift up from below. The player presses them on the music box (D♯5, C♯5, B4, C♯5, E5, D♯5, the opening of the *Memory Merge* piano line, a song about choosing to forget). A trapdoor rises into the cellar, where she sits with her knees drawn up, humming, in a room whose ash shows her removed memory as only a door ajar, a folded blanket and a low stool. She asks them to keep the page: “Would you read it to me? Not now. Another day. I’ll tell you when.”
3. *Chapter 4.* She gives the music box away: “It shouldn’t be kept in a corner. It’s made to be carried.”
4. *Chapter 5.* Her records turn out to be wrong in Sudalis’s voice. She chooses which pages to burn at the flame, and may keep a false page. Then she asks to hear the Linen Room page read aloud, and is kind about whoever wrote it.
5. *Chapter 6 and the endings.* Sudalis says he spared her and “she sleeps so well now.” After Help Sudalis, at the Compare Shelf, she says, “I thought it was kind. I still think it was kind. I just wish I had been asked.” If only good memories were kept across the arc, her contradictions grow more frequent and she unravels in the world.

**Care rules.** Her scene shows her reaction and never the event. Forgiveness never requires returning to someone who caused harm. Her recovery never depends on the people who harmed her. Nobody ever decides for her, and she always chooses.

## The vote and both endings

**The vote.** It opens the moment the interruption ends and runs for **96 hours**. Players vote in the terminal (`The memory of Sudalis is waiting. What would you like to do?`) or on a Botkisser poll in Discord. Votes in either place count once per Discord ID, and anyone can change theirs until it closes. A tie extends the vote by 24 hours, and again for each further tie. While it runs, the terminal shows two faint unlabelled after-images side by side: a warm, still world, and one with its colour drained and slowly refilling.

The choices, as written on screen:

> **Help Sudalis.** Let him spare N the memory of him. Let him keep the world’s records, gently, as he always has. The world will be calm.
>
> **Fight.** Keep the memory. Take away his hand. Nothing will recover on its own, and it will take time.

During the vote Sudalis leaves one note a day in each player’s own journal. They are never threats: “You have been so brave. You don’t have to be brave for him,” “I only ever wanted someone to say they remembered me,” “Whatever you choose, I will still be here. I always am.” They are simply what he is: lonely.

**Ending A: Help Sudalis.** The terminal lets him in. A warmth passes through the room, even and kind, the fog lifts, the colours settle and N sits up. N says every player’s name, gets them right and smiles. N does not remember Sudalis and does not know why the world has grown so quiet. N says, “Thank you. I feel as if I have been given something, and I don’t know what it is.” Sudalis says, “There. All kept. Nothing out of place.” R-45 says, “N is awake. Everything is in order. I find that I do not like it, and I do not know why.” The world is calm to the point where nothing seems wrong: inconsistencies vanish, the cup is always warm, pages are tidy and no chime sounds anywhere. N walks out through the fog-free hills and stops at the Lamplit Market, in front of the reopened shop with its lamp lit, and stays.

A few days later a new shelf appears in the Archive, the **Compare Shelf.** It holds two copies of each page side by side. In every pair, one sentence is absent from the second copy. Players can see what they agreed to, and no text says so.

**Ending B: Fight.** The terminal flinches and the warmth that was never quite warmth goes out of the room. The cup on the desk is cold and the lamp is only a lamp. The fog stays and the colours stay pale, and somewhere in the walls the hum begins again, N’s own and uncertain. N opens N’s eyes, looks at the players, then slowly at the terminal, where a single tidy line sits: “I’m still here.” N says, “I remember him. I remember all of it. I’m so tired. I’m so glad.” R-45 says, “N is awake. The world is not yet right. I have decided that is acceptable.” Sudalis cannot edit anything now, and his line stays. N walks out and climbs to the top terrace, beside the radio, where the rain has stopped, and sits under the mast and listens.

**The Fight epilogue.** The world comes back in three layers, one layer a day, colour then sound then memory, with two small puzzles each. After 7 days anything unsolved returns automatically, and nothing can be failed.

| Layer | Character | What they lost | The two puzzles | What returns |
| --- | --- | --- | --- | --- |
| Colour | Dill, a sign-painter | Two portraits with drained paint | Read two swatch pairs and name the portraits: **Droplet** and **Routine** | The fog thins, then the grey turns to gold |
| Sound | Fen, a street fiddler | The answers to two tunes they half remember | Play a response on a second fiddle to each call (order of notes only) | The score returns, then the chime comes back |
| Memory | Ember, a letter-keeper | Two torn pages of N’s story | Fill in the missing words from N’s Arc 1 monologue: remember and forget; crusades and guilt | Pages stop changing, then every shelf fills |

**Both endings: the maker’s reveal.** Just after N wakes, the music box in N’s throat hums a second line beneath N’s own, a little out of step. It is the maker, who has been inside the box all along. N says, “There are two of us in here. There always were.” Nothing earlier says it outright. Players who look back find the hints: Bell said the box “feels like it belongs to someone who needs it,” it hummed once when placed, and it explains why Sudalis speaks to N as he would to Silas. It also recasts Arc 1: the life the Den gave back to Nyvix was the Maker’s, altered by Sudalis, so the second hum is also the owner of those memories.

**Both endings: the sixth drawer.** A sixth drawer appears in the cabinet in the maker’s workshop. It is locked and no key fits. It is the last promise of the maker’s letter, “Open the last drawer, and you will find the rest,” and Arc 3 begins from it.

**What the Den’s kept memories do.** Throughout, the world responds to what players choose to hold. If they keep only the good ones, Sudalis returns, Bell unravels and N stays silent longer at the end. If they keep only the hard ones, the world drains of colour and sound and the hum grows quieter, though nothing is graphic. If they keep the true ones, good and bad, the world steadies and the hum grows clearer. Players never see the tally.

## Arc 3: the conversation that never happened (proposed)

Arc 3 finishes the series and leaves no door open. It is a plan with decisions on file, not a script. It would run about two weeks, against Arc 2’s five, and it reuses the hub.

**The starting point.** Both Arc 2 endings lead to the same drawer. After Help Sudalis the Den has to rebuild the journal from what other players remember, and check it against the archived copies on the Compare Shelf, so the opening question is *what can you trust now?* After Fight, the layers have returned and N remembers Sudalis, so the opening question is *what did victory cost?*

**The spine.** The drawer holds the rest of the maker’s letter and Silas’s own recordings, which unlock one at a time. They tell how a young Protogen found that music was the language of his world, and who Sudalis was before the strings. They also show whose computer was left in the bunker (Silas’s) and who used it before Nyvix. This is told as recordings in the present, not a separate prequel.

**The conversation.** The arc builds toward the conversation that never happened, between Silas, Sudalis and N. Sudalis says aloud what he did: the edited memories, Bell’s sleep, the forged notes and what he took from N. His own account sits unedited on the Compare Shelf in his own hand, and he cannot tidy it. He is heard, but not absolved. Afterwards he keeps a small supervised role. He holds only the memories people choose to give him, and nothing he stores can be changed without its owner seeing.

**Silas and N.** The ending is N’s choice about Silas, and not a vote on good versus bad. N decides after hearing him out, with the Den’s thoughts, as Bell did with her pages. N lets Silas go on N’s own terms. Something of him stays behind: the second hum from the music box remains as one note in N’s music. This is where Nyvix gets a future and not only a past, tying back to “Birds and Foxes.”

## What is decided and what is still open

**Decided (creator’s confirmations)**

- The content tone stays at Arc 1’s level, non-graphic, and forgiveness never requires returning to someone who caused harm.
- Sudalis is heard and made peace with, but not forgiven in the sense of erasing his actions. He keeps a small supervised role afterwards.
- Arc 3 ends the series and leaves no door open. It is about two weeks long. N decides about Silas after hearing him out, and the server does not vote on it.
- The game never says whether a memory, a guess or a choice was right or wrong.
- The maker’s letter wording stays as drafted, and the Ember pages stay as they are.
- The maker reveal (the second hum) and N’s hum as the refrain are confirmed.
- Arc 1’s recovered memories were the Maker’s, altered and recontextualised by Sudalis (creator, 23 Dec 2026).
- Where N ends up in each ending is a v1.2 draft: the Market shop in Help, the top terrace in Fight. It is deferred to Arc 3 planning.

**Still open**

- The exact words Sudalis says when he is heard, and the day-by-day schedule of Arc 3.
- Arc 3’s title and the puzzle techniques it will reuse.
- The closing song runs about 94 seconds in an eSpeak robot voice, a stand-in for a human singer. Gameplay progression v1.7 records this (v1.6 said about 72 seconds and a soft voice).
- Where and when players learn that the Arc 1 memories were the Maker’s. Gameplay progression v1.7 records the decision but has no scene for it, so it needs placing in the maker reveal, the sixth drawer recordings in Arc 3, or both. It also needs a decision on what exactly Sudalis changed (OQ-36), for example who the memories were about and which hurts he reassigned, within the non-graphic rule.
- Draft items in chapters 4 to 6 marked as such in the sources, such as the Ear Fins answer (left A, right E), the second maker and Sudalis planted cards and the notes SUD-021 to SUD-023.

**The calendar at a typical pace.** Day 0 is Thursday 24 December 2026 at 13:00 UTC.

| Days | Dates | Chapter |
| --- | --- | --- |
| 0 | 24 Dec | 0: N’s letter, ALLEY, the Alley |
| 1 to 3 | 25 to 27 Dec | 1: the Ballroom, the overnight edit |
| 4 to 7 | 28 to 31 Dec | 2: Lamplit Market, TUNER, the three stalls |
| 8 to 14 | 1 to 7 Jan | 3: Rain Terraces, broadcasts three times a day (05:00, 13:00, 21:00 UTC) from the first slot after chapter 3 opens |
| 15 to 22 | 8 to 15 Jan | 4: Workshop Quarter, the maker’s cipher |
| 23 to 27 | 16 to 20 Jan | 5: Hollow Archive, the Walking Map |
| 28 to 32 | 21 to 25 Jan | 6: the fog, the bunker, the 96-hour vote |
| 33 | 26 Jan | The vote closes and the ending plays; the Fight epilogue runs to about 2 Feb |

The fast pace is about three weeks and the slow pace about six. No chapter opens until its predecessor’s gate is met, so the dates move with the Den.
