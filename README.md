# DoorPeach Apocalypse

A high-paced, Melbourne-specific arcade racer. Drive a beat-up VN Commodore from
Richmond to Kew through delivery-rider-infested streets, Ozempic-shoot the
couriers, dodge rogue W-class trams, and stop the nerd before he escapes in his
VW Tiguan. Late-1990s, GTA-1-style top-down look.

A single-page browser game: static HTML/JS, plus one small Cloudflare Pages
Function and D1 table for the global high-score board. No accounts, no tracking.

## Stack

- **Phaser 3** + **TypeScript** (strict)
- **Vite** (build / dev server)
- **localStorage** for local persistence (settings, unlocked levels, offline scores)
- **Cloudflare Pages** for static hosting, **Cloudflare D1** for the global
  high-score board only (`/api/scores` Pages Function — see `docs/SCOREBOARD.md`)

Built mobile-first and for touch, in portrait or landscape, with WCAG 2.1 base
accessibility. `CLAUDE.md` has the non-negotiable build rules and
`docs/BRIEF.md` has the full game design.

Sprites are generated pixel art in `public/sprites/generated`. Audio sources and
licences are logged in `CREDITS.md`.

## Run it

```bash
npm install
npm run dev      # local dev at localhost:5173
npm run build    # type-checks (site + Functions), then outputs /dist
npm run preview  # preview the built dist locally
```

For the real scoreboard API and local D1, run `npm run db:migrate:local` once,
then `npm run dev:full` (builds and serves on localhost:8788). See
`docs/SCOREBOARD.md`.

## Current state

The full game is implemented in code:

- Boot → Preload (real progress bar) → Menu. Start unlocks audio.
- Four driving levels (Richmond, Fitzroy, Collingwood, Approaching Kew) and the
  two-phase Kew boss arena.
- Couriers, trams with warning lights, four power-ups, HUD, score carry-over,
  damage states, progress unlocks and level select.
- Settings (music and sound volume, CRT scanlines, reduced motion, touch
  sensitivity and touch input mode) and Credits screens.
- Pause overlay with Resume, Restart, Quit and Mute.
- Game Over, Victory and the global Top-20 scoreboard with 3-letter initials.
- Keyboard and touch controls, portrait and landscape layouts, CRT post-FX with
  reduced-motion support, screen shake, particles, and an installable PWA
  manifest.

The game is complete for the scope in `docs/BRIEF.md`. Optional polish and
"high end" ideas are listed in `docs/ROADMAP.md`.

Audio is original: six synth loops (menu, one per suburb, and the boss) and
twelve distinct sound effects. Each driving level selects its own track from
`src/data/levels.ts`. The remaining audio work is a listen test on real devices
and a final mix pass. Visual cohesion is the next optional polish item.

## Verify

Run the game in a browser with `npm run dev`. The headless smoke test covers the
menu, drive, pause, Level Select, Settings, High Scores and Credits screens:

```bash
node scripts/playtest.mjs   # dev server must be running on localhost:5173
```

## Repository layout

- `CLAUDE.md` — build rules (read every session).
- `docs/BRIEF.md` — game design, palette, levels, copy.
- `docs/ROADMAP.md` — optional polish backlog.
- `docs/ASSETS.md` — sprite/sound/font production guide and licensing.
- `docs/SETUP.md` — environment setup and deployment.
- `docs/SCOREBOARD.md` — scoreboard architecture, API, and one-time D1 setup.
- `src/config.ts` — all game constants (speeds, HP, spawn rates, colours, paths).
- `src/scenes/` — Boot, Preload, Menu, Level Select, Settings, Credits, Drive,
  Boss, Game Over, Victory and Scoreboard.
- `src/entities/` — player car, courier subclasses, trams and warnings, Ozempic
  pen, power-ups.
- `src/ui/` — HUD, touch controls, pause overlay, CRT overlay and WebGL pipeline.
- `src/systems/` — persistence, audio, score, scoreboard, layout, accessibility,
  particles and screen shake.
- `src/data/levels.ts` — level config: length, courier waves, power-up spawns.
- `functions/api/scores.ts` — the only Pages Function (`/api/scores`).
- `migrations/` — D1 SQL migrations for the scoreboard.
- `scripts/playtest.mjs` — Playwright smoke test for the main screens.
- `public/` — sprites, audio, fonts, icons, manifest, headers.
- `CREDITS.md` — asset attribution log.

## Australian English

All copy, comments, and identifiers use Australian spelling (colour, customise,
centre, organise). Do not mix in American spelling.
