# Credits

Asset attribution log for DoorPeach Apocalypse. Keep it current. See
`docs/ASSETS.md` for the target list and `docs/ROADMAP.md` for the polish backlog.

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

All soundtrack loops and sound effects in `public/audio/` are original audio
synthesised for DoorPeach Apocalypse. No third-party samples are used.

Soundtrack:

- `music-menu.mp3` → `menuLoop`
- `music-richmond.mp3` → `richmondLoop`
- `music-fitzroy.mp3` → `fitzroyLoop`
- `music-collingwood.mp3` → `collingwoodLoop`
- `music-kew.mp3` → `kewLoop`
- `music-boss.mp3` → `bossLoop`

Sound effects:

- `sfx-ozempic-fire.mp3` → `ozempicFire`
- `sfx-courier-crash.mp3` → `courierCrash`
- `sfx-engine-rev.mp3` → `engineRev`
- `sfx-tiguan-start.mp3` → `tiguanStart`
- `sfx-tiguan-fail.mp3` → `tiguanFail`
- `sfx-boss-hit.mp3` → `bossHit`
- `sfx-tram-bell.mp3` → `tramBell`
- `sfx-tram-impact.mp3` → `tramImpact`
- `sfx-heart-lost.mp3` → `heartLost`
- `sfx-powerup-pickup.mp3` → `powerupPickup`
- `sfx-victory-sting.mp3` → `victorySting`
- `sfx-gameover-sting.mp3` → `gameoverSting`

The old freesound placeholder files were removed in the audio pass. See
`public/audio/README.md` for the full map.

## Fonts

- **Bungee** — Google Fonts, Open Font Licence.
- **JetBrains Mono** — Google Fonts, Open Font Licence.
