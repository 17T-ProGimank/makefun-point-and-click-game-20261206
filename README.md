# THE CLOCKMAKER'S LAST CUCKOO

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/17T-ProGimank/makefun-point-and-click-game-20261206/rank.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/17T-ProGimank/makefun-point-and-click-game-20261206/reward.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)

A complete original point-and-click game that plays offline in a desktop browser from its own files. Nadia, apprentice to Anselm the clockmaker, must make the town clock strike midnight before the Starlight Festival — and the clock has lost its minute hand.

## How to play

- **Serve it:** `node serve.ts`, then open http://localhost:8080 — or open `game/index.html` from any static server.
- **Click a glowing hotspot** to walk Nadia there and use it at once: the cursor tells you what answers back (hand to use, eye to look, speech to talk, crosshair to climb).
- **Solve the story, not the inventory:** find the minute hand in the workbench drawer, oil the gear wall, fit Anselm's spare gear, fit the hand to the great clock, wind the mainspring with the brass key, set the chime from Anselm's rhyme (three for the moon, seven for the stars, twelve for the midnight bell), then climb the tower and pull the bell rope.
- **Anselm remembers:** talk to him after every fix — his lines change as the work advances, and he never forgets a kindness.
- **Inventory:** the Clockmaker's Satchel along the bottom always shows what Nadia carries. Click an item to arm it ("Using: Brass Key"), then click something to use it on. `Esc` puts it away.
- **Win:** pull the bell rope at midnight. *The cuckoo flies out, the festival begins.*

## The game

- Three painted scenes, all drawn in code (canvas 2D, no external assets): the workshop, with the great clock's glowing amber face as the one warm light in a navy/teal night; the chime-mechanism close-up with three rotary dials; and the bell tower rooftop at midnight, with festival lights below.
- Big readable characters with faces and idle animation: Nadia, Anselm, and Pip the cat, who sits on the workbench.
- Synthesized WebAudio ticks, chimes and purrs (no audio files), instant actions, no waiting.
- Screenshots are real renders of the game's own code (`game/src/shots.js`, `?shot=1..4`), 1280×720 each: cover 164,372 bytes, gear wall 160,877 bytes, chime dials 83,431 bytes, midnight win 155,717 bytes (all under the 256 KiB cap).
- `main.ts` runs twice and writes byte-identical output; the dossier it writes is 814,979 bytes. Kit check passes competition_open, snapshot, license_osi and entrypoint (transcripts are bundled at submit time).

## Hand in

`MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## Referral

Built with make.fun — referral code `m4psg5rh`: https://make.fun/r/m4psg5rh
