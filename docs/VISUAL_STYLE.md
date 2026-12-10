# Visual style — DoorPeach Apocalypse

The game is one look: late-1990s top-down Melbourne, chunky pixels, hard edges
and a locked arcade palette. This guide covers the sprite and title work.

## Palette

Base tokens live in `src/config.ts` (`COLOURS`). Use these values when you draw
a new asset:

| Role | Hex | Use |
|------|-----|-----|
| Outline | `#101016` | 1px edge around every sprite |
| Charcoal | `#1a1a22` | Shadow, UI panels, text on cream |
| Asphalt | `#3a3a42` | Road, dark metal |
| Cream | `#e8d8b0` | Footpaths, trim, paper, highlights |
| Bone | `#f4f0e0` | Main text, white paint |
| Magenta | `#ff2e9a` | GorgeRush, player accents, UI |
| Hazard | `#ff7a1c` | GoorPeach, warnings, logo rule |
| Caution | `#ffd900` | Tram warning, food bags |
| Bile | `#39ff14` | ChewSnog, shields |
| Cyan | `#00d4d4` | Player fire, UI highlights |
| Tram green | `#3a8c54` | W-class body |
| Dark green | `#1f4d30` | Tram shade, lawn shade |

Small shades of these tokens are allowed. Do not add a new hue family.

## Rules

- Native pixel art, drawn at the size it is displayed. No anti-aliased edges.
- One 1px `#101016` outline. Do not use a soft drop shadow.
- Light from the top-left. Highlight the top and left faces; shade the bottom
  and right.
- Flat fills. No gradients, glows or texture noise inside a sprite.
- Read the silhouette first. A power-up must be clear at 24×24.
- Brand colours are part of the read: GoorPeach orange, ChewSnog lime,
  GorgeRush magenta.
- Animate with code where possible: bob, pulse, tint, scale, angle and speed
  lines. Keep the source PNG still.

## Current asset decisions

- The Nerd has one 128×128 sprite. Feed, hit and bolt use tint, scale, angle and
  speed-line tweens in `BossScene`; there are no separate state portraits.
- The player turn sheets are four frames each. The old fifth frame was a
  different perspective and was removed.
- The Tiguan sheet is two copies of the clean frame with a 1px bob.
- Power-up icons, the food bag, the Ozempic pen, the Vic Market awning and the
  tram warning light are hand-drawn pixel art in the locked palette.
- The title uses `src/ui/TitleLogo.ts`: layered text, a hard shadow, a hazard
  rule and a rare RGB shift.

## Adding or replacing an asset

1. Match the palette, outline and light rules above.
2. Keep the existing size and frame layout, or update `SPRITE_PATHS` /
   `SPRITE_SHEETS` and `ANIMS` together.
3. Check it at the in-game display size, not at 4× zoom.
4. Add the file to `CREDITS.md` and update `public/sprites/README.md`.
