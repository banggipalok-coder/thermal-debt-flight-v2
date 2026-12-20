# THERMAL DEBT — altitude is borrowed: climb only where the sun pays, dive to buy speed: 36 courses, 5 aircraft, 24 upgrades, 30 medals

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/banggipalok-coder/thermal-debt-flight-v2/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/banggipalok-coder/thermal-debt-flight-v2/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

## The one law

**Altitude is borrowed from the sun.** Your little engine cannot hold height forever: outside a thermal you always sink. Inside a sun-heated thermal column the rising air itself carries you up — the LIFT lamp lights, the variometer swings positive, and spiral particles climb around you. Diving trades altitude for airspeed; climbing trades it back. The dark patch under every cloud is real: cloud shadow cools the air and your sink grows ×1.8. Pull the nose up too slowly and the wing stalls — dive to buy speed again. Borrow height where the sun pays, spend it between the gold rings, and land before the debt comes due.

## How to play

- Pick one of **36 ring-gate courses** (9 painted regions × 4 wind tiers: Calm, Breeze, Gusting, Wild) and one of **5 aircraft**, then take off.
- Thread the gold rings **in order** — the lit ring is next, with a bearing arrow and distance when it is off-screen. Thermals between gates are your only sustainable climb; plan each leg around them.
- After the last ring, land on the runway strip: gentle sink, low speed, centred touchdown scores up to 10/10 and pays the most credits. Hard or off-field arrivals pay nothing.
- Spend credits in the hangar on **24 upgrades** (wing, thermal sail, engine, rudder, instruments, lightframe — every tier is a real number in the flight model) and chase **30 medals**.

Controls: **↑/↓ or W/S** pitch · **←/→ or A/D** bank (sharper pitch, more sink) · **drag** mouse/touch to pitch · **P** pause · **R** restart · **Esc** menu.

## Honest inventory

- **36 courses**: 9 regions (Sunrise Bay, Ember Gorge, Frost Peak, Dune Sea, Coral Chain, Red Mesa, Lagoon Hop, Summit Ridge, Palm Shoals) × 4 wind tiers; 6–11 rings each, distinct gold/silver/bronze times, rewards, thermal layouts, cloud-shadow placement, runway position
- **5 aircraft** with distinct sink, thermal lift response, cruise/top speed, stall speed and pitch rate (Sparrow ST-1, Kestrel K-4, Albatross A-9, Falcon F-7, Condor C-2)
- **24 upgrades**: 6 systems × 4 tiers, each modifying the flight model by a measured amount
- **30 medals** (ring totals, gold times, per-region golds, landings, thermal time, stalls survived…)
- Flight model: energy exchange (dive↔speed), always-on sink, thermal lift field with core falloff, cloud-shadow sink tax, stall + recovery, wind + gusts, bank effects
- Painted world: layered hills with sunlit ridges and shaded lee slopes, field patches, trees, soft clouds with ground shadows, glowing thermal columns, birds, per-region sky palettes
- Self-test at `?test=1`: **12 checks** — data counts (36/5/24/30), sink outside lift (the law), lift inside thermals, dive buys speed, thermal climb gains altitude, stall trigger, rings/thermals/runway on every course
- Screenshot states at `?demo=1&scene=1..4`: cover (climbing inside a thermal, LIFT lit), dive (buying speed in Ember Gorge), landing approach, course menu — all real renders of the game code
- Fully offline single file, zero external assets, no network requests; progress (credits, upgrades, medals, best times) in localStorage

## Files

- `game/index.html` — the whole game (single file, canvas + DOM menus)
- `main.ts` — Node 22+ entry builder: copies `game/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun kit library, copied unchanged from the starter kit
- `shots.ts` — headless screenshotter (Chromium + Python/PIL, ≤262144 bytes per PNG)
- `screenshots/01-cover.png`, `02-dive.png`, `03-landing.png`, `04-menu.png`
- `LICENSE` — MIT

## Run it

Open `game/index.html` in any desktop browser (works offline from static files), or:

```sh
node shots.ts                          # regenerate the 4 screenshots
MAKEFUN_OUTPUT_DIR=out node main.ts     # build the entry dossier
```

Append `?test=1` to the page URL to run the 12-check self-test.
