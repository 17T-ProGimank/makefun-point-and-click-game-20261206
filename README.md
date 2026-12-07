# The Astronomer's Last Comet

[![Best Point and Click Game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/17T-ProGimank/makefun-point-and-click-game-20261206/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/17T-ProGimank/makefun-point-and-click-game-20261206/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete point-and-click adventure for the [best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000) bounty on make.fun.

## The game

Lyra, apprentice astronomer, has one night to chart a comet that returns once
in seventy years — before dawn erases it. Three scenes, three story-chained
puzzles, and an NPC who remembers everything you do.

- **The Observatory** — the great telescope, the brass orrery, the star chart
  of 1856, and the comet through the dome slit. Take the brass key and a
  comet shard; read the chart; open the telescope drawer.
- **The Terrace** — Master Ivo under the open sky, with Sable the clockwork
  starling. Give Ivo the oil can and he winds the clockwork: the telescope
  swings to the comet and Sable fetches the fallen star-map. Show him the
  shard and he tells you where the last chart fragment fell — and teaches
  you the rhyme: *"Three turns for the moon, seven for the stars, twelve
  for the midnight bell."*
- **The Orrery Chamber** — turn the three rings to the rhyme (3, 7, 12) and
  the comet's path lights. Chart the comet, and win.

Click a glowing label to walk there and act — walking and using answer at
once. Click an inventory item to arm it ("Using: Brass Key"), click
something to use it on, Esc puts it away. The cursor says what answers back
(look / use / talk / go). All art is painted in code (canvas 2D, no external
assets) and all sounds are synthesized WebAudio bleeps — nothing loads over
the network.

## How to play

Serve it locally and open http://localhost:8080:

```
node serve.ts
```

Or open `game/index.html` from any static server. `?shot=1..4` poses the
game for screenshots.

## Verified

- Kit check: 4 passed, 1 failed (`transcripts_present` only — transcripts
  are bundled at submit), 15 skipped, 5 checked at submission.
- `main.ts` run twice with `MAKEFUN_OUTPUT_DIR`: byte-identical outputs.
- `dossier.json`: 828,372 bytes.
- Screenshots (all 1280×720 JPEG, each under 256 KiB):
  `1.jpg` 161,534 B · `2.jpg` 140,029 B · `3.jpg` 156,892 B · `4.jpg` 122,764 B.

## Referral

Built with make.fun — try it yourself: https://make.fun/r/m4psg5rh
(referral code `m4psg5rh`).
