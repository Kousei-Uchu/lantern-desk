# Outside Puzzle Platform Map

Accepted map, updated 18 Dec 2026 to follow gameplay progression v1.6 (unchanged in v1.7), which takes precedence over story and progression v4.0. **Accepted by the creator on 18 Dec 2026** (OQ-10, D-17). Change a row only if a platform falls through.

## How to read it

Each chapter has one outside puzzle. Players find a **pointer**, solve for a **key**, spend the key at a **lock** inside the environment, and get a **return path** that sends them back out to the next pointer. That chain is what keeps the environment a home for the hunt rather than a stand-alone game.

Rules every row must meet:

- The outside puzzle can be solved without opening the environment.
- Nothing needs one named player, or you, to be online. Timed events run from Botkisser and leave an archive.
- A wrong guess never breaks anything. A wrong codeword at a gateway prints only `X`.
- No platform gives two keys in a row, so the hunt moves between places.
- The game never says whether a memory or a solution is right. Keys only open doors.
- Glyph writing is always an image, never typed text, and the page source holds no plaintext.

## The map

| Ch | Chapter | Platform (v1.2) | Fallback platform | Outside puzzle | Pointer: how players find it | Key | Lock: where it is spent | Return path: what sends players back out |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Arrival | Nyvix Discord account: a post in a channel and a DM to anyone who held a memory in Arc 1 | Pinned message in `heart` | N’s letter, with an attached image of N’s glyph writing (about 143 glyphs, no key) | The Winter Signal finale on 24 Dec 13:00 UTC, then the letter arrives | ALLEY (first letter of each paragraph); the glyph page is the first sample for the player-built table | Codeword gateway opens the alley door | First journal page is shared in `heart`; the Landing and the Ballroom are next |
| 1 | The Ballroom | A Discord channel, mirrored on the server website | The server website | Photo of a blue luggage tag with one line in Neon Undergrowth | Bell mentions a tag that “doesn’t belong”; the photo is posted when the chapter opens | THE ROOM REMEMBERS, decoded with the table players built themselves (no sheet) | Bell is asked about the tag and answers a phrase; she takes a page | Two players’ contributions within 24 hours open the Market |
| 2 | Lamplit Market | YouTube channel (a playlist of five original tracks) | Same page mirrored on the website | A music page: track titles spell TUNER, and the track descriptions carry the stallholders’ knowledge. Track 4, Echo at Closing Time, is the closing tune without words | A stall notice mentions a shop that “plays on the channel” | TUNER; the refrain note order A C E E D C B A | Sorrel accepts the codeword; the shop reopens | Three stall puzzles open the far gate. The tag line and the refrain’s first half (“Listen close”) meet, which points at the key to chapter 4 |
| 2b | Lamplit Market, memory files | Mox’s: the Den’s website. Ines’s: an ARG email attachment. Difty’s: a Discord message attachment | Botkisser posts a hint to each location after 72 hours | Three hidden images, each with a watermarked UUID that the game reads on upload | A clue for each one, confirmed in v1.4 (OQ-22): a picture on the website’s copy of the music page, an email reply to the subject line “Folded in threes”, and a Botkisser post with an (edited) mark | The image itself, uploaded in the Activity or attached to a bot command | The stallholder gets their knowledge back; the stall puzzle can be solved | Three solved puzzles plus the reopened shop open the far gate. YouTube is not used because it recompresses images |
| 3 | Rain Terraces | A server voice channel, three airings a day at 05:00, 13:00 and 21:00 UTC (played by Botkisser) | Archive on the website and YouTube within the hour | A radio broadcast with a hidden line in its spectrogram | Sorrel’s closing line at the far gate and a Botkisser announcement with a reaction role | SECOND BENCH GREEN LIGHT, read from the spectrogram with the player-built glyph table | The lamp relay (the letters set the lighting order) and the radio terminal on the top terrace | The terminal prints a pointer toward the Workshop Quarter |
| 4 | Workshop Quarter | Botkisser Arcade | The server website | The maker’s last message as ciphertext: 114 letters grouped in fives, headed “For whoever finds the second bench.” | The radio pointer names the second bench and the arcade | LISTEN, the first word of the refrain, with a Vigenère cipher | The maker’s cabinet: the first word, SUDALIS, unlocks the last drawer | The message names only Sudalis and points to the Archive |
| 5 | Hollow Archive | The server website | Both versions also shown inside the Archive | “The Walking Map”: an archived copy and the current page | The decrypted message and the Archive point to a page that “has two copies” | Three compass bearings per copy. The archived copy’s lines cross at one point | The Map Room: pinned journals agree on three places | The crossing is the bunker; the map’s cross glows and becomes a door icon, and the sky thickens to fog |
| 6 | Static Fog and the Bunker | Nyvix account, pinned on the website | Same letter pinned on the website | The maker’s letter, unsigned, in the maker’s hand (no hidden word in v1.4) | Posted when the vote window opens | SILAS CANTOR, assembled from the lab ID card, Sudalis’s “Silas” and the Cantor One traces (v1.4) | The bunker terminal, `unlock` | The vote runs 96 hours; a locked sixth drawer carries Arc 3’s question |

## Pointer chain at a glance

Nyvix account → game world (0) → Discord channel (1) → YouTube channel (2) → Den website, ARG email and Discord message for the memory files (2b) → server voice channel (3) → Botkisser Arcade (4) → server website (5) → Nyvix account and game world (6).

Each hop moves to a different platform. The Nyvix account bookends the arc: it opens with the letter (ALLEY) and closes with the maker’s letter (whose author’s name, SILAS CANTOR, players now assemble in the terminal room).

## Load on you, by platform

| Platform | What it needs | Effort | How it avoids needing you live |
| --- | --- | --- | --- |
| Nyvix account | Two posts (the letter in ch 0, the maker’s letter in ch 6) and the DMs to Arc 1 memory holders | Low | Both can be scheduled in advance. |
| Discord channel | The blue tag image, one pinned note, and Difty’s memory file in a message | Low | Posted once. |
| YouTube channel | One page with five tracks | Medium | Posted once; the music is original and still to be made. |
| Server voice channel | Three timed airings a day of the recorded broadcast | Medium | Botkisser plays recorded audio at 05:00, 13:00 and 21:00 UTC and an archive stays up. |
| Botkisser Arcade | The ciphertext page and the Vigenère check; the memory-file upload check | Medium | Runs from the arcade on Vercel (D-01). |
| Server website | Mox’s memory file, two versions of the Walking Map, mirrors | Low | Static. |
| ARG email | An email carrying Ines’s memory file | Medium | An auto-reply setup (the creator’s list of places names an auto-replying ARG email) would keep it off you; it needs a clue to find it. |
| Game world | Terminal, journals, shared state, memory-file reader, window protections | High | Already planned in the companion backlog. |

## Easter egg and in-joke placement (optional layer)

None of these is on the main path, so skipping one never blocks a chapter. All five named members agreed to their in-jokes (OQ-16). Ask again before naming anyone else. Difty agreed to his puzzle role and to `DIF-006` (reported 18 Dec 2026, OQ-27).

| Where | Egg |
| --- | --- |
| Bunker terminal | `grep hurt`, `diff`, `sudo`, edited `history`, `ls -a`, `man listen`, `whoami`, `rm`; `estrogen.exe` (Angelo); `kumik_manifesto.txt` (a pierogi recipe); error replies for arf, woof, bark and awruff (Silverpaw) |
| Lamplit Market | DIFTY’S: PASTA, BY LAMPLIGHT (Difty), which is also one of the three stall puzzles in v1.2 |
| Nyvix account | A `hmmmmm` where the m’s are counted (Luka) |
| Server voice channels, Botkisser Arcade, website, YouTube | Open slots for more, if you want them |

## Decisions needed

1. ~~Accept or change each chapter’s platform above.~~ Accepted as drafted on 18 Dec 2026.
2. The clues for the three hidden memory files are confirmed in v1.4 (OQ-22).
3. The stall answers WICK, TIE and SALT THE WATER THEN SALT, and Ines’s nine-square picture, are settled in v1.3 (OQ-20).
4. The Chapter 0 pointer is now designed as the ALLEY acrostic, and the blue tag line is THE ROOM REMEMBERS (both confirmed in v1.2). The glyph typesheet question is answered: there is no sheet, players build their own table.
5. The broadcast audio does not exist yet (18 Dec 2026). A text-to-speech voice can stand in until the real recording is ready. The creator wants three airings a day instead of two, the airings are at 05:00, 13:00 and 21:00 UTC (OQ-34); see The radio broadcast in Arc 2 Planning.
