# LOWTIDE — The Cartographer's Last Map

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/17T-ProGimank/makefun-point-and-click-game-20261206/rank.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/17T-ProGimank/makefun-point-and-click-game-20261206/reward.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000)

A complete original point-and-click game that plays offline in a desktop browser from its own files. Mara, a cartographer on a tidal island, must finish the map of the disappearing coast before the tide returns at dusk.

## How to play

- **Serve it:** `node serve.ts`, then open http://localhost:8080 — or open `game/index.html` from any static server.
- **Click a glowing hotspot** to walk Mara there and use it at once: the cursor tells you what answers back (hand to take, eye to read, speech to talk, boots to walk).
- **Solve the story, not the inventory:** take the inkwell and the brass compass, read the tide chart, find the oil can in the rowboat, give it to Old Finn — he remembers a kindness — ring the ferry bell, catch the brass key the gull drops, open the tide-pool chest, and finish the map.
- **Inventory:** the satchel strip along the bottom always shows what Mara carries. Click an item to arm it, then click something to use it on. `Esc` puts it away.
- **Win:** use the last chart fragment on the unfinished map. *The coast is charted.*

## The game

- Two painted scenes, all drawn in code (canvas 2D, no external assets): the hut, with the map desk as its focal point, and the tidal flats, with the ferry bell.
- An NPC who remembers: Finn's lines change after you oil his bell, after the key drops, and after you find the fragment.
- Synthesized WebAudio bleeps (no audio files), instant actions, no waiting.
- Screenshots are real renders of the game's own code (`game/src/shots.js`, `?shot=1..4`).

## Hand in

`MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## Referral

Built with make.fun — referral code `m4psg5rh`: https://make.fun/r/m4psg5rh
