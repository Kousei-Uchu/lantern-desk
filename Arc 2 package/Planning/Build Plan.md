# Arc 2 Build Plan

Draft, 18 December 2026. This is a proposal for sequencing the build, not a decision. Dates come from the draft calendar in the Master Timeline, which is itself still marked Proposed, and are in UTC. Which feature belongs to which chapter is my reading of the chapter descriptions and the Companion Backlog, so check it against gameplay progression v1.6 before relying on it. I have not read the Back Door slice code, so "prototype" below means only what the Companion Backlog says.

## What has to be ready when each chapter opens

| Opens (UTC) | Chapter | Must be ready | Biggest risk |
| --- | --- | --- | --- |
| Thu 24 Dec 13:00 (Fri 25 Dec 00:00 Sydney) | 0, Arrival | N's letter posted from the Nyvix account after the Winter Signal finale, with the hidden pointer to the Arrival room. Hub map with the Arrival room only. Codeword gateway that accepts the pointer. Arc 2 keys in the shared store. | Only six days away. Cut everything that is not the letter and the first room. |
| Fri 25 Dec | 1, The Ballroom | Evidence journal, memory slots, Bell, the small Soul Flame and page checksums. The overnight edit (one scripted change, not a general engine). The luggage-tag photo in its Discord channel. DMs to Arc 1 memory holders scheduled. | The overnight edit and slots are the first pieces that need shared state. |
| Mon 28 Dec | 2, Lamplit Market | Memory-file reader tested through Discord upload and compression. The three watermarked images placed (website, Ines's ARG email, a Discord message). The three stall puzzles. The music page. The five original tracks and the YouTube page. The closing tune. | The tracks do not exist yet, and the reader has no margin for Discord compression. |
| Fri 1 Jan | 3, Rain Terraces | Botkisser voice playback, the static loop, the airing scheduler (05:00, 13:00, 21:00 UTC), the admin stop command, and the "chapter 2 finished" flag in the shared store. Broadcast audio (a text-to-speech stand-in is allowed), checked in a spectrogram after the radio filter. Archive uploaded within the hour. Bell's music box. The in-game radio on the top terrace. | Botkisser has no voice code. This is new work on the Pi. |
| Fri 8 Jan | 4, Workshop Quarter | The maker's cipher on Botkisser Arcade. The five body-part puzzles (largest item in the backlog). Restoration session and tally (24 hours, one offer per player per slot). | Body-part puzzles are size L, with timed waits. |
| Sat 16 Jan | 5, Hollow Archive | The Archive and the Walking Map. Lamp relay. Edits while pages are read. Bell's choice of pages to burn. | Shared tallies need the lock helper in Botkisser's store. |
| Thu 21 Jan | 6, Static Fog and the Bunker | Bunker terminal, the 96 hour vote (terminal or Botkisser poll, one per Discord ID), the maker's letter posted when the vote opens, both ending scenes. | The vote must be correct before it opens. |
| Tue 26 Jan | Ending | The ending scene plays. Fight epilogue layers (three layers, two puzzles each) run to about 2 Feb. | None beyond the above. |

## Build order

Work in this order, because each step is a dependency of the next.

1. **Hub map and codeword gateway** (backlog sizes M and S). Everything else hangs on these. Needed for chapter 0.
2. **Shared state for Arc 2** on Botkisser's Upstash Redis store, with its own key prefix. Needed before slots, tallies, the vote and the chapter 2 flag.
3. **Evidence journal, memory slots, page checksums, share codes.** The journal is a prototype in the slice. Needed for chapter 1.
4. **Soul Flame and the scripted overnight edit.** A single scripted change satisfies chapter 1. The general drift engine (size L, not started) can wait or be cut.
5. **Memory-file reader, then the stall puzzles.** Test the reader through Discord compression as early as possible, because it is a medium-likelihood, high-impact risk.
6. **Botkisser voice, static loop, airing scheduler, stop command, chapter 2 flag.** Start before chapter 2 opens, since it is the largest unknown and cannot be tested without the Pi.
7. **Bell's music box, restoration session and tally, body-part puzzles, cipher bench.**
8. **Lamp relay, bunker terminal, the vote, Fight epilogue layers.**
9. **Hint ladder UI, hint ladders and the fallback poster.** Hint ladders are blank for PC-10, PC-11, PC-12 and PC-14. Do these in parallel from chapter 1 on, not at the end.

## Things only you can do

- Write or finalise N's letter and the Arrival pointer (by 24 Dec).
- Make the five original tracks, or settle how many the stall puzzles actually need (by 28 Dec).
- Make the three watermarked memory-file images and set up Ines's ARG email (by 28 Dec).
- Record the broadcast, or choose the text-to-speech stand-in, and apply the radio filter (by 1 Jan).
- Schedule the Nyvix posts (chapter 0 letter, chapter 6 letter) and the DMs to Arc 1 memory holders.
- Playtest. The progress tracker is empty and the planning checklist is at 0 of 25 criteria met.

## Suggested cut line

If time runs short, cut or defer in this order, from the least to the most damaging:

1. Discord Activity wrapper (Could, option only).
2. Audio score (Could, size L).
3. Shared evidence board (Should, size L) and Newcomer briefing (Should, size M).
4. The general drift engine (Should, size L). Use one scripted change per chapter instead.
5. Window protections (Should, size S), if they hold up the memory-file reader.

Do not cut the hub map, gateway, shared state, journal, memory slots, memory-file reader, stall puzzles, the radio player, the restoration tally or the vote. The Companion Backlog marks all of these Must.

## To confirm

- How much of the hub map, gateway and journal the Back Door slice already covers.
- How many hours a day you can put into the build before 24 Dec and between chapters.
- The minimum number of original tracks chapter 2 needs.
- Whether the five duplicated rows in the Companion Backlog (Memory slots, Soul Flame and cellar, Lamp relay, Bell's music box, Bunker terminal) should be removed.
