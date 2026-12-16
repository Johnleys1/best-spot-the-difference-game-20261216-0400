# best-spot-the-difference-game-20261216-0400

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Johnleys1/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Johnleys1/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# 🧁 Double Take Bakery — Spot the Difference

A cozy, storybook spot-the-difference game. Every picture has a twin — and the twin is hiding **10 sneaky changes**. A cat loses its bow, a turtle loses its star, the platform number quietly changes… can your eyes catch them all before the timer runs out?

## 🎨 Six hand-drawn scenes (60 differences!)

Every scene is illustrated entirely in code as inline SVG — no image files, no libraries, no network.

1. **🧁 Sunrise Bakery** — bread shelves, a cake under glass, a chalk menu, and a cat on a stool.
2. **🐠 Aquarium Tunnel** — a big friendly fish, a turtle, a jellyfish, and a treasure chest.
3. **🌻 Greenhouse Morning** — a smiling sunflower, a frog in a party hat, and a sleepy cat.
4. **🧸 Toy Shop Window** — a teddy, a robot, a kite, letter blocks, and a toy train.
5. **🏖️ Beach Café** — a striped umbrella, an ice-cream cart, seagulls, and a crab in sunglasses.
6. **🚂 Night Train Station** — a moonlit locomotive, an owl in a scarf, and a fox on the bench.

## 🕹️ How to play

- Click the changed spot on **either** picture — a golden ring with a check badge marks it on both.
- Wrong clicks shake the board and cost time and points, so look before you tap!
- Build a **streak** for score multipliers, and spend **hints** wisely — the pulsing ring gives one away.
- Finish a scene to earn **1–3 stars** for speed, accuracy, and hints saved. Clear all six for the finale!
- Three difficulties: **☕ Cozy** (no timer, 5 hints), **⏰ Classic** (3:00, 3 hints), **⚡ Speedy** (1:40, 2 hints).
- Tiny synthesized WebAudio pops and chimes (mutable), keyboard shortcuts: `H` for hint, `1`–`6` or arrow keys to switch scenes.

## ▶️ Run it

Open `game/index.html` in any browser — that's it. Or build the output folder with Node (standard library only, nothing to install):

```sh
node main.ts                     # copies the game into ./output
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Screenshot states for previews: `game/index.html?shot=cover`, `?shot=aquarium`, `?shot=hint`, `?shot=complete`.

## 📸 Screenshots

See `screenshots/` and `shots.json` — the bakery cover mid-game, the aquarium tunnel, a hint in the greenhouse, and the scene-complete celebration card, all rendered at 1280×800.
