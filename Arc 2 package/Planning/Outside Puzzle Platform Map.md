# Outside Puzzle Platform Map

Draft for review, 18 Dec 2026. **Proposed, not decided** (OQ-10, D-17). It follows story and progression v4.0 and cannot overrule it on story. Every placement below is a suggestion until you accept or change it.

## How to read it

Each chapter has one outside puzzle. Players find a **pointer**, solve for a **key**, spend the key at a **lock** inside the environment, and get a **return path** that sends them back out to the next pointer. That chain is what keeps the environment a home for the hunt rather than a stand-alone game.

Rules every row must meet:

- The outside puzzle can be solved without opening the environment.
- Nothing needs one named player, or you, to be online. Timed events run from Botkisser and leave an archive.
- A wrong guess never breaks anything.
- No platform gives two keys in a row, so the hunt moves between places.
- The game never says whether a memory or a solution is right. Keys only open doors.

## The map

| Ch | Chapter | Platform (suggested) | Fallback platform | Outside puzzle | Pointer: how players find it | Key | Lock: where it is spent | Return path: what sends players back out |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Arrival | Nyvix Discord account, with a post in the server | Pinned message in `heart` | N’s letter with one hidden pointer | The Winter Signal finale on 24 Dec 13:00 UTC, then the letter arrives | A pointer to the Arrival room (design needed) | Codeword gateway opens the alley | First journal page is shared in `heart`; Bell’s ballroom is the next place |
| 1 | The Ballroom | A Discord channel | The server website | Photo of a blue tag with one line in the glyph font | Bell mentions a tag that “doesn’t belong”; the photo is posted in a channel | One line decoded with the Neon Undergrowth typesheet | Bell answers it as a phrase | Two players’ contributions within 24 hours open the Market; Bell’s page points to the YouTube channel |
| 2 | Lamplit Market | YouTube channel | Same page mirrored on the website | A music page with five tracks | A stall notice mentions a shop that “plays on the channel” | TUNER (first letters of the five track titles) | A stall character accepts the codeword; the shop reopens | The closing song plays; a notice names a night broadcast |
| 3 | Rain Terraces | A server voice channel, in real time | Archive on the website or YouTube | A radio broadcast with a hidden line in its spectrogram | The stall notice gives the broadcast time; a reaction role pings the Den | SECOND BENCH GREEN LIGHT (glyph decode) | The radio terminal | A pointer towards the Workshop Quarter and the maker’s ciphertext |
| 4 | Workshop Quarter | Botkisser Arcade | The server website | The maker’s last message as ciphertext | The radio pointer names the second bench and the arcade | LISTEN, from the refrain of the maker’s song | The maker’s bench | The message names Sudalis; it points to the Archive and its website pages |
| 5 | Hollow Archive | The server website | Both versions also shown inside the Archive | Two versions of one web page | The decrypted message and the Archive point to a page that “has two copies” | Coordinates from the differences | The Archive; pinned journals agree on three places | Lines cross at the bunker; the maker’s letter arrives on the Nyvix account |
| 6 | Static Fog and the Bunker | Nyvix account and the game world | Same letter pinned on the website | The maker’s letter | The bunker is found; N’s account posts the letter | Dr. Silas Cantor | The bunker terminal | The vote opens for several days; Arc 3 thread stays open |

## Pointer chain at a glance

Nyvix account → game world (0) → Discord channel (1) → YouTube channel (2) → server voice channel (3) → Botkisser Arcade (4) → server website (5) → Nyvix account and game world (6).

Each hop moves to a different platform. The Nyvix account bookends the arc: it opens with the letter and closes with the maker’s letter.

## Load on you, by platform

| Platform | What it needs | Effort | How it avoids needing you live |
| --- | --- | --- | --- |
| Nyvix account | Two posts (the letter in ch 0, the maker’s letter in ch 6) | Low | Both can be scheduled in advance. |
| Discord channel | One image post, one pinned note | Low | Posted once. |
| YouTube channel | One page with five tracks | Medium | Posted once; the music is original and still to be made. |
| Server voice channel | One timed broadcast | Medium | Botkisser plays recorded audio at a set time and an archive stays up. |
| Botkisser Arcade | The ciphertext page and the Vigenère check | Medium | Runs from the arcade on Vercel (D-01). |
| Server website | Two page versions, mirrors | Low | Static. |
| Game world | Terminal, journals, shared state | High | Already planned in the companion backlog. |

## Easter egg and in-joke placement (optional layer)

None of these is on the main path, so skipping one never blocks a chapter. All five named members have agreed (OQ-16). Ask again before naming anyone else.

| Where | Egg |
| --- | --- |
| Bunker terminal | `grep hurt`, `diff`, `sudo`, edited `history`, `ls -a`, `man listen`, `whoami`, `rm`; `estrogen.exe` (Angelo); `kumik_manifesto.txt` (a pierogi recipe); error replies for arf, woof, bark and awruff (Silverpaw) |
| Lamplit Market | A pasta stall (Difty) |
| Nyvix account | A `hmmmmm` where the m’s are counted (Luka) |
| Server voice channels, Botkisser Arcade, website, YouTube | Open slots for more, if you want them |

## Decisions needed

1. Accept or change each chapter’s platform above.
2. What does the Chapter 0 pointer actually look like? This is the one puzzle with no design at all.
3. What does the blue tag’s glyph line say? Pick something short that Bell can answer.
4. How do players get the glyph typesheet? Chapter 1 and 3 both depend on it, and it needs to be findable without the environment.
5. Who records or schedules the night broadcast, and what time suits most of the Den?
