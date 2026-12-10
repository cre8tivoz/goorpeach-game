# Credits

Asset attribution log for DoorPeach Apocalypse. Keep it current. See
`docs/ASSETS.md` for the target list and `docs/ROADMAP.md` for the audio backlog.

## Sprites

Generated pixel art and animation sheets (Grok Imagine, 2026-06-09; pixelated
and composed for the game) live in `public/sprites/generated/`:

- Player Commodore: `player-clean.png`, `player-worn.png`, `player-wrecked.png`
- Player turn sheets: `player-turn-left-sheet.png`, `player-turn-right-sheet.png`
- Couriers: `courier-scooter-sheet.png`, `courier-ebike-sheet.png`,
  `courier-pushbike-sheet.png`
- Food bag: `food-bag-sheet.png`
- The Nerd: `boss-nerd.png` (feed, hit and bolt are runtime effects)
- Tiguan: `tiguan-drive-sheet.png`
- W-class tram: `tram-body-sheet.png`
- Tram warning: `tram-warning-lights.png`
- Ozempic pen: `ozempic-pen.png`
- Power-ups: `powerup-ammo.png`, `powerup-boost.png`, `powerup-shield.png`,
  `powerup-magpie.png`
- Landmarks: `landmark-skip-girl.png`, `landmark-vic-market.png`,
  `landmark-mcg.png`, `landmark-kew-mansion.png`

The style pass replaced the blurry placeholder art with hand-drawn pixels: the
power-up icons, food bag, Ozempic pen, Vic Market awning, tram warning light,
player turn frames and the Tiguan sheet. All sprites use the same palette,
1px outline and top-left light. See `docs/VISUAL_STYLE.md`.

No external public sprite packs are included in this repository. The packs in
`docs/ASSETS.md` are optional reference sources if the generated art is replaced
later.

## Audio

Current files in `public/audio/`:

- `zec53-sci-fi-and-menacing-synth-drums-loop-371304.mp3` → `menuLoop`
- `freesound_community-video-game-music-loop-27629.mp3` → `drivingLoopA` and
  `bossLoop` (the boss currently reuses a driving loop)
- `freesounds123-car-engine-335601.mp3` → `drivingLoopB` and `engineRev` (both
  loaded but unused in the current build)
- `courier-crash-trimmed.mp3` → `ozempicFire`, `courierCrash`, `tiguanStart`,
  `heartLost`, `powerupPickup`, `victorySting` and `gameoverSting`
- `tram-bell-trimmed.mp3` → `tramBell`
- `freesound_community-large-crash-with-cataiff-14490.mp3` → `tramImpact`

The source is freesound community samples, as the filenames record. Verify the
licence for each file before release. Pixabay is the preferred source for
replacement audio (CC0). The current sound set is placeholder audio; see
`public/audio/README.md`.

## Fonts

- **Bungee** — Google Fonts, Open Font Licence.
- **JetBrains Mono** — Google Fonts, Open Font Licence.
