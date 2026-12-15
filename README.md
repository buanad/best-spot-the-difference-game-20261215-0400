# best-spot-the-difference-game-20261215-0400

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/buanad/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/buanad/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Lantern Lane** — a spot-the-difference stroll through three hand-painted canvas scenes: Harbour at Dusk (7 differences), Night Market (8) and Botanical Garden (9). Two near-identical pictures sit side by side; click a change in either one to ring it in gold. A big counter always shows how many differences remain, progress pips track your finds, wrong clicks cost a heart and five seconds, hints pulse a teal ring for 50 points, and chained finds build combo bonuses against the clock. Playable with mouse alone or keyboard alone (arrow-key magnifier + Enter, H for hint, P to pause, R to restart). Pure static files, vanilla JavaScript, no network, no dependencies — every scene is drawn in code.

Entered in the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` in any desktop browser. To produce the hand-in bundle exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it is built

- `game/src/draw-harbour.js`, `draw-market.js`, `draw-garden.js` — one painter per scene; each takes the set of difference ids switched on for that panel.
- `game/src/scenes.js` — level definitions and every difference centre.
- `game/src/state.js` — rules: finds, mistakes, hints, timer, level flow.
- `game/src/hud.js` — the remaining counter, score, hearts, timer bar and overlay screens.
- `game/src/effects.js` — gold marker rings, find bursts, wrong-click crosses, hint pulses.
- `game/src/input.js` — mouse clicks and the keyboard magnifier.
- `game/src/paint.js`, `sound.js`, `config.js`, `shots.js`, `main.js` — shared painting helpers, synthesised sound effects, constants, screenshot staging and the render loop.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5m38zcbq&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
