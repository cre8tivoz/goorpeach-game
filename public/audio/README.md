# Audio — DoorPeach Apocalypse

Audio loads from `src/config.ts` (`AUDIO_PATHS`). Every current file is original
audio made for this game. No third-party samples are used, and no cue reuses
another cue’s file.

## Soundtrack

| File | Key | Used by | Length |
|------|-----|---------|--------|
| `music-menu.mp3` | `menuLoop` | Title, Level Select, Settings, High Scores, Credits | 20.9s |
| `music-richmond.mp3` | `richmondLoop` | Richmond (level 1) | 31.0s |
| `music-fitzroy.mp3` | `fitzroyLoop` | Fitzroy (level 2) | 30.0s |
| `music-collingwood.mp3` | `collingwoodLoop` | Collingwood (level 3) | 28.3s |
| `music-kew.mp3` | `kewLoop` | Approaching Kew (level 4) | 26.7s |
| `music-boss.mp3` | `bossLoop` | The Nerd boss arena | 25.3s |

The four driving tracks are selected by `music` in `src/data/levels.ts`. The
menu track starts after the first audio unlock and returns when the player comes
back to the menu. The boss track is used only by `BossScene`.

## Sound effects

| File | Key | Plays when |
|------|-----|------------|
| `sfx-ozempic-fire.mp3` | `ozempicFire` | Player fires a pen |
| `sfx-courier-crash.mp3` | `courierCrash` | A courier is hit or rammed |
| `sfx-engine-rev.mp3` | `engineRev` | The boost power-up starts |
| `sfx-tiguan-start.mp3` | `tiguanStart` | The Tiguan escape begins |
| `sfx-tiguan-fail.mp3` | `tiguanFail` | The Tiguan is disabled |
| `sfx-boss-hit.mp3` | `bossHit` | A pen hits The Nerd |
| `sfx-tram-bell.mp3` | `tramBell` | Tram telegraph |
| `sfx-tram-impact.mp3` | `tramImpact` | A tram kills the player |
| `sfx-heart-lost.mp3` | `heartLost` | A courier hits the player |
| `sfx-powerup-pickup.mp3` | `powerupPickup` | Any power-up is collected |
| `sfx-victory-sting.mp3` | `victorySting` | Victory screen |
| `sfx-gameover-sting.mp3` | `gameoverSting` | Game Over screen |

`AUDIO_SFX` in `src/config.ts` caps one-shot playback so a cue never runs into
the next one. Music ducks under the tram bell through `Audio.duck()`.

## Mix

Default volumes live in `SETTINGS` (`musicVolume` 0.65, `soundVolume` 0.85) and
can be changed in Settings. The tracks are mastered below 0 dBFS. They have not
yet had a full listen test on phone speakers; treat that as the next audio task.

## Replacing a file

1. Keep the same file name, or change the path in `AUDIO_PATHS`.
2. Keep music loops short (20–35s). Each effect must fit its cap in `AUDIO_SFX` (for example `ozempicFireMaxMs`), or raise and test that cap with the new file.
3. Update this file and `CREDITS.md` with the source and licence.

All current audio is original work for DoorPeach Apocalypse. It needs no
attribution.
