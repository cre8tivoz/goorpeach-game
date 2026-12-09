# Sprites — DoorPeach Apocalypse

Sprites load from `src/config.ts` (`SPRITE_PATHS` and `SPRITE_SHEETS`). Put final
PNGs in `public/sprites/generated/` and use the same keys in config.

## Current state

The game uses 25 generated pixel-art files in `generated/`:

- Player: `player-clean.png`, `player-worn.png`, `player-wrecked.png`,
  `player-turn-left-sheet.png`, `player-turn-right-sheet.png`
- Couriers: `courier-scooter-sheet.png`, `courier-ebike-sheet.png`,
  `courier-pushbike-sheet.png`
- Food bag: `food-bag-sheet.png`
- Boss: `boss-nerd.png`, `boss-nerd-feed.png`, `boss-nerd-hit.png`,
  `boss-nerd-bolt.png`, `tiguan-drive-sheet.png`
- Tram: `tram-body-sheet.png`, `tram-warning-lights.png`
- Ozempic pen: `ozempic-pen.png`
- Power-ups: `powerup-ammo.png`, `powerup-boost.png`, `powerup-shield.png`,
  `powerup-magpie.png`
- Landmarks: `landmark-skip-girl.png`, `landmark-vic-market.png`,
  `landmark-mcg.png`, `landmark-kew-mansion.png`

The raw Kenney, OpenGameArt and itch.io packs are not in this repository. The
links in `docs/ASSETS.md` are reference sources if someone replaces the
generated art.

The road is drawn procedurally. There is no road tileset in the current build.

## Style rules

- Chunky low-resolution pixel art in late-1990s GTA 1 (1997) / Micro Machines V3
  style.
- Hard edges, flat fills, no anti-aliasing, no gradients, no soft shadows.
- Recolour with the palette tokens in `src/config.ts` / `docs/BRIEF.md`:
  - GoorPeach = hazard (`#ff7a1c`)
  - ChewSnog = bile (`#39ff14`)
  - GorgeRush = magenta (`#ff2e9a`)
  - Player car hi-vis accents in magenta and pink where appropriate.
  - Tram = tram body green (`#3a8c54`) with cream footpath trim.

## Adding a sprite

1. Add the file to `generated/`.
2. Add the path to `SPRITE_PATHS` or `SPRITE_SHEETS` in `src/config.ts`.
3. Add the animation to `ANIMS` if the image is a sheet.
4. Load it through `PreloadScene` and update `CREDITS.md`.

See `docs/ASSETS.md` for target sizes and the full production list.
