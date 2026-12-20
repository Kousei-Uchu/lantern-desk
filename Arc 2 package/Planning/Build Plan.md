# Arc 2 Build Plan

Draft, 18 December 2026. This is a proposal for sequencing the build, not a decision. Dates come from the draft calendar in the Master Timeline, which is itself still marked Proposed, and are in UTC. Which feature belongs to which chapter is my reading of the chapter descriptions and the Companion Backlog, so check it against gameplay progression v1.6 before relying on it. The Back Door slice was read on 18 Dec 2026; what it covers is listed in the next section. Capacity is about 12 hours of building on a good day before 24 Dec (creator, 18 Dec 2026); plan for fewer, since a good day is the ceiling. After 24 Dec it is somewhere between that and a much lighter load, with no fixed number (creator, 18 Dec 2026): the creator will also be running the game and watching the server.

## What the Back Door slice already covers

`Prototypes/The Back Door/musical_memories_arc2_back_door.html` is one self-contained page (about 200 lines, nothing loaded from outside) and runs in about five minutes.

- **Covered:** a top-down pixel game with two rooms, the alley and the ballroom. A hum that wakes the vending machine and drops the blue tag. Bell, with her dialogue and her song. The lamp, chair and clock puzzle solved from the song. An evidence journal that records only what the player deliberately inspects. A scripted overnight edit that rewrites journal entries (the blue tag becomes red, the pale rectangle vanishes, and so on). Bell's offer to keep one page word for word, and the choice to restore it from her copy. Keyboard and touch controls, and sound generated in the browser. This is most of chapter 1's gameplay.
- **Not covered:** the hub map with locked-room silhouettes. The codeword gateway. Any saved or shared state: everything lives in page variables, so a reload starts again. A player identity (Discord User ID). Memory slots (3, growing to 5). The Soul Flame and cellar. Page checksums and share codes. Anything past the ballroom.

So chapter 1 is a porting job, not a build from scratch. The new work is wrapping the slice in the hub and making its state persist.

## Where the hub lives

Decided 18 Dec 2026: the Arc 2 hub lives in the Botkisser repo (Kousei-Uchu/Botkisser), as another game beside Winter Signal.

From reading Botkisser's source on 18 Dec 2026:

- `utils/arcade/web.py` already handles Discord login (the token exchange, the signed-in user and a server-membership check), so each player has a Discord User ID from the start.
- The same file routes each game's calls separately (`/api/winter/*`, `/api/debrief*`), so Arc 2 can have its own `/api/arc2/*` routes in the same service.
- `utils/arcade/deploy.py` publishes the site to Vercel with the Discord and Upstash keys already set, and the Pi bot shares the same store.

What this means: Arc 2 code is written and tested in the Botkisser repo. The lantern-desk repo keeps the design, planning and the Back Door slice, which is copied into Botkisser for chapter 1. Updates to Botkisser are delivered as the same kind of patch script, with its own repo check.

## What has to be ready when each chapter opens

| Opens (UTC) | Chapter | Must be ready | Biggest risk |
| --- | --- | --- | --- |
| Thu 24 Dec 13:00 (Fri 25 Dec 00:00 Sydney) | 0, Arrival | N's letter posted from the Nyvix account after the Winter Signal finale, with the hidden pointer to the Arrival room. Hub map with the Arrival room only. Codeword gateway that accepts the pointer. Arc 2 keys in the shared store. | Only six days away. Cut everything that is not the letter and the first room. |
| Fri 25 Dec | 1, The Ballroom | The slice ported into the hub as the Ballroom room: its journal, Bell, the song puzzle and the scripted overnight edit already exist. Still to build: saved state per player, memory slots, the small Soul Flame and page checksums. The luggage-tag photo in its Discord channel. DMs to Arc 1 memory holders scheduled. | Making the slice's state persist and identify each player. It is the first piece that needs shared state. |
| Mon 28 Dec | 2, Lamplit Market | Memory-file reader tested through Discord upload and compression. The three watermarked images placed (website, Ines's ARG email, a Discord message). The three stall puzzles. The music page. The YouTube playlist of five entries, with track 4 as real music and the other four as placeholders (decided 18 Dec 2026). The closing tune. | The tracks do not exist yet, and the reader has no margin for Discord compression. |
| Fri 1 Jan | 3, Rain Terraces | Botkisser voice playback, the static loop, the airing scheduler (05:00, 13:00, 21:00 UTC), the admin stop command, and the "chapter 2 finished" flag in the shared store. Broadcast audio (a text-to-speech stand-in is allowed), checked in a spectrogram after the radio filter. Archive uploaded within the hour. Bell's music box. The in-game radio on the top terrace. | Botkisser has no voice code. This is new work on the Pi. |
| Fri 8 Jan | 4, Workshop Quarter | The maker's cipher on Botkisser Arcade. The five body-part puzzles (largest item in the backlog). Restoration session and tally (24 hours, one offer per player per slot). | Body-part puzzles are size L, with timed waits. |
| Sat 16 Jan | 5, Hollow Archive | The Archive and the Walking Map. Lamp relay. Edits while pages are read. Bell's choice of pages to burn. | Shared tallies need the lock helper in Botkisser's store. |
| Thu 21 Jan | 6, Static Fog and the Bunker | Bunker terminal, the 96 hour vote (terminal or Botkisser poll, one per Discord ID), the maker's letter posted when the vote opens, both ending scenes. | The vote must be correct before it opens. |
| Tue 26 Jan | Ending | The ending scene plays. Fight epilogue layers (three layers, two puzzles each) run to about 2 Feb. | None beyond the above. |

## Build order

Work in this order, because each step is a dependency of the next.

1. **Hub map and codeword gateway** (backlog sizes M and S). Everything else hangs on these. Needed for chapter 0.
2. **Shared state for Arc 2** on Botkisser's Upstash Redis store, with its own key prefix, and the `/api/arc2/*` routes in Botkisser's web server. Needed before slots, tallies, the vote and the chapter 2 flag.
3. **Port the slice into the hub, then add persistence, memory slots, page checksums and share codes.** The journal, Bell and the overnight edit exist in the slice. Needed for chapter 1. Decided 18 Dec 2026: the hub wraps the slice as one page for chapter 1, and it is split into separate rooms once the hub exists.
4. **Soul Flame.** The scripted overnight edit already exists in the slice and satisfies chapter 1. The general drift engine (size L, not started) can wait or be cut.
5. **Memory-file reader, then the stall puzzles.** Test the reader through Discord compression as early as possible, because it is a medium-likelihood, high-impact risk.
6. **Botkisser voice, static loop, airing scheduler, stop command, chapter 2 flag.** Start before chapter 2 opens, since it is the largest unknown and cannot be tested without the Pi.
7. **Bell's music box, restoration session and tally, body-part puzzles, cipher bench.**
8. **Lamp relay, bunker terminal, the vote, Fight epilogue layers.**
9. **Hint ladder UI, hint ladders and the fallback poster.** Hint ladders for PC-10, PC-11, PC-12 and PC-14 were drafted on 18 Dec 2026 and are untested. Build the hint ladder UI in parallel from chapter 1 on, not at the end, and check each ladder in playtesting.

## Suggested days until chapter 0 (a proposal, not measured)

Times are Sydney. Chapter 0 goes out at Fri 25 Dec 00:00 Sydney (24 Dec 13:00 UTC).

- **Sat 19 and Sun 20 Dec:** hub shell with the Arrival room, codeword gateway, hosting on Vercel, and the Arc 2 keys in the shared store.
- **Mon 21 Dec:** finalise N's letter and the Arrival pointer, schedule the Nyvix post, and test the whole path from the post to the first room on a phone.
- **Tue 22 to Thu 24 Dec:** start porting the slice into the hub as chapter 1, with persistence and memory slots. Anything not finished by then waits for 25 Dec, which is when chapter 1 opens.

These day counts are my estimate. Chapter 0 is small, so I would expect it to be done in the first two days.

## Work that can be handed to another agent

The creator can hand build work to other Claude agents (18 Dec 2026), so hours are not the only limit. What limits the build then is review and testing, and the things that only the creator can supply. Because the creator's hours after 24 Dec are lower and not fixed, plan to hand over every item in the first list below for chapters 3 to 6 by default, and keep the creator's own time for the second list and for running the game.

- **Can be handed over:** the hub shell and gateway, porting the slice, saved state, memory slots, page checksums and share codes, the puzzle screens, the hint ladder UI, drafting the missing hint ladders, and the Botkisser airing scheduler and stop command.
- **Still needs the creator:** anything run on the Pi (voice playback has to be tested there), the audio and songs, the watermarked images, accounts and posts (the Nyvix account, Ines's email, the DMs), the creative calls, and playtests with real players.

## Things only you can do

- Write or finalise N's letter and the Arrival pointer (by 24 Dec).
- Make track 4, "Echo at Closing Time" (the closing tune without words, note order A C E E D C B A), as real music by 28 Dec. The other four tracks (Tuning the Dark, Under the Awning, Night Market Hum, Rain on Empty Stalls) can be short placeholders on the playlist, with their descriptions, and be replaced later (decided 18 Dec 2026). The titles must still spell TUNER.
- Make the three watermarked memory-file images and set up Ines's ARG email (by 28 Dec).
- Record the broadcast, or choose the text-to-speech stand-in, and apply the radio filter (by 1 Jan). **Status (20 Dec 2026):** `Audio/make_broadcast.py` already builds both versions with the radio filter, the static and the hidden line in the pauses. It only needs the six voice lines (record them, or run it with `--say` on a Mac). See `Audio/Broadcast/README.md`.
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

- Nothing is waiting on the creator here. The hours after 24 Dec have no fixed number, so check the pace against the chapter dates after chapter 1 opens.
