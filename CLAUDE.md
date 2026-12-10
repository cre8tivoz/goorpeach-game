# Claude Code — Build Rules for DoorPeach Apocalypse

*Read this every session. Then read `docs/BRIEF.md` for what the game is.*

**Name:** the game title is **DoorPeach Apocalypse**. **GoorPeach** is the
scooter courier brand inside the game. Do not use “GoorPeach Apocalypse” as the
title.

-----

## What this is

A single-page browser game. Static HTML / JS. Built with Phaser 3 + TypeScript + Vite. Deployed as static files to Cloudflare Pages.

**One backend exception (added deliberately): the global high-score board.** It is a single Cloudflare Pages Function (`/api/scores`) backed by Cloudflare D1, same-origin with the static site — no second host, no auth, no accounts, no analytics, no personal data (3-letter arcade initials only). This is the ONLY server-side piece. Do not add any other backend, API routes, auth, accounts, or analytics. See `docs/SCOREBOARD.md`.

-----

## Build status — current state & next steps

*Living section. Last updated 2026-12-09. The base game is implemented end to end in code. This section records code state only; it does not record playtest or balance results, so verify gameplay in a browser after changes.*

**Implemented:**
- Boot → Preload (real progress bar) → Menu (audio unlock on Start). Menu links to Level Select, High Scores, Settings and Credits
- Full driving campaign — Richmond, Fitzroy, Collingwood, Approaching Kew (`data/levels.ts`): couriers (brand subclasses + per-brand `COURIER` config), trams + flashing telegraph, four power-ups, HUD, damage states, score and a procedural scrolling road
- Mobile-first touch (`ui/TouchControls.ts`) merged with keyboard; entities are input-agnostic (rule 5). Portrait (270×480) and landscape (480×270) layouts via `systems/Layout.ts`
- Run flow — score carried across levels, progressive unlocks (`Persistence`), level→level→boss progression, GameOver (restart / submit score)
- BossScene (Kew) — two phases (feeding frenzy + Tiguan escape), all tuning in the `BOSS` config block
- VictoryScene + ScoreboardScene — global Top-20 with 3-letter arcade initials, submitting to the D1 leaderboard online with a localStorage fallback offline
- LevelSelectScene — padlocks on locked suburbs
- SettingsScene — music and sound volume, CRT scanlines, reduced motion, touch steer sensitivity and touch input mode; persists via `Persistence`
- CreditsScene — condensed asset attribution
- PauseOverlay (`ui/PauseOverlay.ts`) — Resume / Restart / Quit / Mute on P or Escape in DriveScene and BossScene
- CRT post-FX — WebGL curved-tube pipeline (`ui/CrtPipeline.ts`) with a flat scanline fallback (`ui/CrtOverlay.ts`); toggle in Settings
- Accessibility — screen-reader announcements (`systems/A11y.ts`) and keyboard shortcuts on menu actions
- PWA manifest and icons, social preview meta tags, security headers
- Global high-score backend — Cloudflare D1 + `/api/scores` Pages Function
- `scripts/playtest.mjs` — Playwright smoke test for menu → drive → pause → Level Select, Settings, High Scores and Credits

**Assets:** generated pixel-art sprites and animation sheets live in `public/sprites/generated`. Original synthesized audio lives in `public/audio`; each driving level selects its own track, and every sound effect has its own file. Full attribution is in `CREDITS.md`.

**Optional polish:** `docs/ROADMAP.md` is the backlog. The highest-value items are:
- Audio mix — a listen test on real devices and a final level pass
- Game feel — hit-stop, scene transitions, score pop-ups, combos and near-miss rewards
- Share and depth — a shareable score card, a daily challenge and unlockables
- Art cohesion — one palette and outline weight across every sprite

No item in that file is committed work.

**Known shortcuts to revisit:**
- The road is procedural; no tileset art is in use
- Some animation sheets are composed programmatically from generated bases
- The scoreboard has no rate limiting (accepted trade-off for a casual game; see `docs/SCOREBOARD.md`)

-----

## Stack (non-negotiable)

- **Phaser 3** (latest 3.x)
- **TypeScript strict** — no `any`, no `!` assertions, no `// @ts-ignore` without a comment explaining why
- **Vite** (vanilla-ts template)
- **localStorage** for local persistence (settings, unlocked levels, volume, offline scoreboard fallback)
- **Cloudflare Pages** for hosting, **Cloudflare D1** for the global high-score board only (see `docs/SCOREBOARD.md`)
- **No frameworks.** No React, Vue, Svelte. No state libraries. Phaser scenes ARE the state.
- **No CSS frameworks.** Inline styles on the canvas wrapper only. Phaser draws everything else.

-----

## Visual rendering (locked)

This is a late-1990s top-down driving game. Reference: GTA 1 (1997).

`main.ts` configures Phaser with `type: Phaser.AUTO`, `pixelArt: true`, `roundPixels: true`, `antialias: false`, and `scale.mode: Phaser.Scale.FIT` with `autoCenter: Phaser.Scale.CENTER_BOTH`. The internal resolution is 480×270 in landscape or 270×480 in portrait; `systems/Layout.ts` selects the active band and restarts the foreground scene on resize so coordinates match. FIT-scale it to the viewport. Chunky pixels are the look — do not “fix” them.

All colour values are tokens defined in `config.ts` from the palette in `docs/BRIEF.md`. No hardcoded hex values in scenes or entities.

The CRT overlay lives in `ui/CrtOverlay.ts`. On WebGL it applies the `ui/CrtPipeline.ts` post-FX (barrel curvature, scanlines, RGB split, vignette). On Canvas it draws flat scanline Graphics. It is on by default and is toggled in Settings. With reduced motion on, the WebGL pass keeps scanlines and vignette but drops curvature and RGB split. Screen shake, particles, exhaust and confetti are disabled under reduced motion.

-----

## Folder structure (locked)

```
/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── wrangler.toml        # Cloudflare Pages + D1 binding (scoreboard only)
├── CLAUDE.md
├── README.md
├── CREDITS.md
├── functions/
│   └── api/
│       └── scores.ts    # Pages Function: GET/POST global high scores (D1)
├── migrations/
│   └── 0001_create_scores.sql
├── scripts/
│   ├── playtest.mjs
│   ├── make-icons.mjs
│   └── clean-sprite-matte.mjs
├── public/
│   ├── _headers
│   ├── manifest.webmanifest
│   ├── sprites/
│   │   └── generated/   # generated pixel-art PNGs + animation sheets
│   ├── audio/
│   ├── fonts/
│   └── icons/
├── src/
│   ├── main.ts          # Phaser game init only
│   ├── config.ts        # ALL game constants (speeds, HP, spawn rates, colours, paths)
│   ├── types.ts         # shared TS types
│   ├── scenes/
│   │   ├── BootScene.ts
│   │   ├── PreloadScene.ts
│   │   ├── MenuScene.ts
│   │   ├── LevelSelectScene.ts
│   │   ├── SettingsScene.ts
│   │   ├── CreditsScene.ts
│   │   ├── DriveScene.ts        # parameterised by level id
│   │   ├── BossScene.ts
│   │   ├── GameOverScene.ts
│   │   ├── VictoryScene.ts
│   │   └── ScoreboardScene.ts   # global Top-20 board + initials entry
│   ├── entities/
│   │   ├── PlayerCar.ts
│   │   ├── Courier.ts           # base class
│   │   ├── ScooterCourier.ts
│   │   ├── EbikeCourier.ts
│   │   ├── PushbikeCourier.ts
│   │   ├── Tram.ts              # rogue W-class, instant-death hazard
│   │   ├── TramWarning.ts       # flashing crossing-light telegraph
│   │   ├── OzempicPen.ts
│   │   └── PowerUp.ts
│   ├── ui/
│   │   ├── HUD.ts
│   │   ├── TouchControls.ts
│   │   ├── PauseOverlay.ts
│   │   ├── CrtOverlay.ts
│   │   └── CrtPipeline.ts
│   ├── data/
│   │   └── levels.ts            # level config: length, courier waves, powerup spawns
│   └── systems/
│       ├── Persistence.ts       # localStorage wrapper
│       ├── Audio.ts             # central audio manager
│       ├── Score.ts             # run-score tally (config-driven)
│       ├── Scoreboard.ts        # high-score API client (+ offline fallback)
│       ├── Layout.ts            # portrait / landscape game dimensions
│       ├── A11y.ts              # screen-reader announcements
│       ├── Particles.ts         # courier and tram bursts
│       └── ScreenShake.ts       # hit feedback
└── docs/
    ├── BRIEF.md
    ├── SETUP.md
    ├── ASSETS.md
    ├── SCOREBOARD.md
    └── ROADMAP.md
```

-----

## Rules

1. **All numbers come from `config.ts`.** Never hardcode speed, HP, spawn rate, time, or colour in a scene or entity file. If a designer would tune it, it’s in `config.ts`.
1. **Levels come from `data/levels.ts`.** Adding a new level = editing one file. Each level export: id, name, durationMs, scrollSpeed, courierWaves, powerUpSpawns, backgroundTileset.
1. **Audio goes through `systems/Audio.ts`.** No `this.sound.play(...)` in scenes directly. The Audio manager handles mute, ducking between music tracks, and the browser-blocks-audio-until-first-interaction quirk.
1. **Persistence goes through `systems/Persistence.ts`.** No raw `localStorage.setItem/getItem` in scenes. Wrap everything so we can swap to a different store later if needed.
1. **High scores go through `systems/Scoreboard.ts`.** No `fetch` to `/api/scores` in scenes. The Scoreboard manager handles the API call, rank, and the offline localStorage fallback. Run scoring lives in `systems/Score.ts`, tuned from `SCORING` in `config.ts`.
1. **Touch controls live in `ui/TouchControls.ts` only.** Keyboard handlers go in the relevant scene. Touch overlay is a single component that emits the same events keyboard does — scenes don’t know which input fired.
1. **Sprite paths are constants in `config.ts`.** Never type a file path string in a scene or entity.
1. **One scene per file.** No multi-scene files.
1. **Mobile-first.** Test at 390×844 portrait (fully playable) and 844×390 landscape (fully playable). Desktop is a happy bonus.
1. **Player-favouring collision boxes.** Slightly forgiving on player hitbox, slightly generous on courier hitbox when player shoots.
1. **Predictable spawn patterns over RNG.** Same level → same wave sequence. Players should be able to learn it.
1. **Accessibility goes through `systems/A11y.ts`.** Use `announce()` for screen-reader status changes. Menu actions also need keyboard shortcuts, and the shortcut must show on the button label.

-----

## Do not

- Add any backend, API routes, auth, user accounts, or analytics **beyond** the single `/api/scores` high-score Function (the one sanctioned exception — no auth, no accounts, no analytics, no PII)
- Add React, Vue, Svelte, or any UI framework
- Add Tailwind or any CSS framework
- Use real brand names (Uber Eats, Menulog, DoorDash). Parody names only: **GoorPeach, ChewSnog, GorgeRush**
- Add tracking pixels, ads, or third-party scripts
- Use a vague spinning “Loading…” spinner. Use a Phaser PreloadScene with a real progress bar drawn against actual asset count.
- Mix British and American English. Australian English: colour, customise, neighbour, centre, organise, realise.
- Use exclamation marks in body copy. Reserve for impact moments only.

-----

## When ambiguous

- Default to **fewer features, more polish.**
- Default to **predictable** over random.
- Default to **player-favouring** collision and timing.
- Default to **fixed** rather than configurable. New setting = new bug surface.

-----

## Audio gotcha — read this

Browsers block audio until first user interaction. The MenuScene’s Start button is the primary unlock point. LevelSelectScene also unlocks audio if the player arrives without pressing Start. `systems/Audio.ts` must use the WebAudio sound manager and call `context.resume()` on that gesture. Verify by testing on Safari iOS — that’s the strictest browser for this.

-----

## Build & deploy

```
npm run dev              # local dev at localhost:5173
npm run typecheck        # type-check the site and the Pages Function
npm run build            # type-check, then output /dist
npm run preview          # preview the built dist locally
npm run dev:full         # build + serve site and Functions on localhost:8788
npm run db:migrate:local # create the local D1 table (once)
```

Cloudflare Pages auto-deploys from `main` branch.

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Vite
- D1: bind the database as `DB` to the Pages project (see `docs/SCOREBOARD.md`)

-----

## Working pattern

Build **one scene at a time** to playable state, then move on. Do not scaffold several scenes in one prompt — output quality drops sharply.

The original build order is now implemented: Boot/Preload, Menu, DriveScene, PlayerCar, Ozempic pens, courier subclasses, trams and warnings, power-ups, HUD, touch controls, GameOver, remaining levels, boss phases, Victory, Settings and Level Select, then the polish pass. For new work, still make one focused change, then verify it in the browser.
