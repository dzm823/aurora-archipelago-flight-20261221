# ✦ Aurora Archipelago — Dawn Patrol

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/dzm823/aurora-archipelago-flight-20261221/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/dzm823/aurora-archipelago-flight-20261221/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

A complete, original flight game that plays offline in a desktop
browser from its own static files. Built for the make.fun bounty
[Make the best flight game](https://make.fun/bounty/best-flight-game-20261220-1200).

First light over a northern archipelago: aurora ribbons still hang
in a star-fading sky, the sun is clearing the eastern sea, and ten
rings of aurora glass wait over pine islands, a lighthouse point,
windmill hills and a snow ridge. You fly the little red floatplane
on the dawn patrol — thread every ring, then bring her home to the
lantern-lit runway before the dawn bell rings.

## How it plays

- **A chase view over recognisable terrain** — a hand-rolled 3D
  projector drapes a shaded mesh over nine islands: glittering sea,
  sand shores, patchwork fields, pine slopes, rock and snow, with
  a village of lit windows, sailing boats, a sweeping lighthouse
  beam, turning windmills and flapping birds.
- **The aircraft in frame, instruments lit** — the red floatplane
  banks and pitches in the foreground with a spinning propeller,
  exhaust puffs, floats and blinking nav lights, above a
  brass-rimmed panel: airspeed, artificial horizon, altimeter,
  heading card and throttle gauges, all live.
- **Altitude, speed and heading on the HUD** — big knot and feet
  readouts flank the aircraft, a compass tape runs across the top,
  a target arrow points at the next ring (or the runway), and a
  round archipelago chart tracks every ring and your nose.
- **Ten rings, then home** — the next ring burns gold, pulses and
  carries orbiting aurora beads; centre hits and quick successions
  build a combo multiplier. After the tenth, land gently, centred
  and slow on the lantern runway for the full bonus.
- **An honest little flight model** — bank to turn, trade speed
  for height, stall if you haul the nose up too slowly, terrain
  and stall warnings, gusts on the harder difficulties.
- **Three dawns** — Calm Dawn, Archipelago Breeze and Aurora Gale
  trade time and wind against score. Best patrol is kept in
  localStorage.
- **All sound synthesized** — piston putter, wind that grows with
  airspeed, glassy ring chimes that rise with your combo. No audio
  or image files anywhere; every pixel is canvas code in one file.

## Controls

| Input | Action |
| --- | --- |
| `←` `→` or `A` `D` | Bank and turn |
| `↑` `↓` | Climb and dive |
| `W` / `S` | Throttle up / down |
| Mouse | Steer toward the pointer |
| Space | Aurora boost |
| `1` `2` `3` | Difficulty |
| `P` | Pause |
| `M` | Mute |
| Enter / `R` | Take off / fly again |

## Run it

Open `game/index.html` in a desktop browser — that is all. No build
step, no network requests, no external assets. Add `?shot=flight`
(or `title`, `ring`, `finish`) to see the staged tableaux used for
the screenshots, rendered by the same code that flies the game.

The hand-in program is `main.ts` (Node 22.18+): it copies `game/`
and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `buildDossier`. Rehearse it with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — the whole game: archipelago, projector,
  floatplane, HUD, flight model and synthesized audio
- `screenshots/` — real renders of the game in play
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `main.ts` — the hand-in program

MIT licensed; see `LICENSE`.
