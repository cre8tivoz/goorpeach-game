# Audio — DoorPeach Apocalypse

Audio loads from `src/config.ts` (`AUDIO_PATHS`). The current files in this
folder are placeholder freesound samples. Original audio is the biggest item in
`docs/ROADMAP.md`.

## Current files

| File | Used for | Notes |
|------|----------|-------|
| `zec53-sci-fi-and-menacing-synth-drums-loop-371304.mp3` | `menuLoop` | Menu loop |
| `freesound_community-video-game-music-loop-27629.mp3` | `drivingLoopA`, `bossLoop` | The boss reuses a driving loop |
| `freesounds123-car-engine-335601.mp3` | `drivingLoopB`, `engineRev` | Loaded but unused |
| `courier-crash-trimmed.mp3` | `ozempicFire`, `courierCrash`, `tiguanStart`, `heartLost`, `powerupPickup`, `victorySting`, `gameoverSting` | One trimmed crash clip covers seven cues |
| `tram-bell-trimmed.mp3` | `tramBell` | Trimmed bell |
| `freesound_community-large-crash-with-cataiff-14490.mp3` | `tramImpact` | Large impact |

All four driving levels use `drivingLoopA`. `drivingLoopB` and `engineRev` are
loaded by `PreloadScene` but not played. The boss loop is a placeholder reuse.

## Target sound list

- Menu loop: synth, slightly menacing, 60–90s loopable, never resolves.
- Driving loops: faster and percussive. Use A for Richmond and Fitzroy, B for
  Collingwood and the Kew approach.
- Boss loop: heavy and stupid, more bass.
- SFX: short and cartoonish. Include a distinct Ozempic fire, courier crash,
  engine rev, Tiguan diesel start, tram bell, tram impact, heart lost, power-up
  pickup, victory sting and game-over sting.

## Sourcing

Pixabay (https://pixabay.com/sound-effects/) is the preferred source because its
files are CC0. freesound.org is the secondary source; check the licence per file.

After download:

1. Trim and loop cleanly in Audacity or a similar editor.
2. Export as mp3, and optionally ogg.
3. Name the file to match its key in `AUDIO_PATHS`.
4. Update `CREDITS.md` with the source and licence.

See `docs/ASSETS.md` for the full sound list and production notes.
