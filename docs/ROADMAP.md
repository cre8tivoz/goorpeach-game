# DoorPeach Apocalypse — "High End" Roadmap

*A backlog of ideas to lift the game from a polished weekend gag toward something
that feels genuinely premium. Nothing here is committed work — it's a menu of
options, ordered by how much each moves the "is this high end?" needle.*

*Constraints still apply (see `CLAUDE.md`): pure static web app, Phaser 3 + Vite,
no backend beyond the single `/api/scores` Function, no frameworks, no analytics.
Everything below fits within that.*

Last updated: 2026-12-10. Status of the base game: campaign, boss, scoreboard,
mobile touch, CRT post-FX, perf pass and installable PWA are implemented and live
at https://doorpeach-apocolypse.pages.dev. Original audio is implemented. The
docs now match the current code.

---

## The two biggest "tells"

The things a discerning eye clocks first on any web game. Highest leverage.

### 1. Original audio — implemented
- Six original loops now cover the menu, each suburb and the boss. Each driving
  level selects its own track in `src/data/levels.ts`.
- Every cue has its own one-shot: fire, courier crash, boost rev, Tiguan start
  and fail, boss hit, tram bell, tram impact, heart lost, pickup, victory and
  game-over stings.
- Remaining work: a listen test on phone speakers and a final mix pass. Dynamic
  layers near a tram or the boss are still optional.

### 2. Cohesive bespoke art — implemented
- The 22 sprites now use one palette, one 1px outline and a top-left light. The
  blurry boss states, food bag, power-up icons, pen, Vic Market sign and tram
  warning light are replaced with hand-drawn pixel art.
- The Nerd feed/hit/bolt states are runtime tint, scale and speed-line effects.
  The title uses a layered animated wordmark.
- Remaining: a final look pass on phone screens and more landmark variety.

---

## Game feel — the "juice" layer  *(all code, no assets — buildable now)*

- **Hit-stop**: 2–3 frame freeze on a courier kill / tram death. Tiny, huge.
- **Scene transitions**: fades / wipes instead of the current hard cuts.
- **Score pop-ups**: floating "+250" off a flattened courier; a combo counter;
  a multiplier for chaining kills without braking.
- **Near-miss rewards**: bonus + whoosh for threading a tram by a pixel — turns
  the brutal trams into a thrill rather than just punishment.
- **Attract mode**: the menu plays a looping self-driving demo behind the title,
  like a real arcade cabinet.

---

## Depth that earns the leaderboard

The global Top-20 exists, but a run is currently "survive." Give score-chasing
meaning:

- **Combos / multipliers** and a style system (weaving, near-misses) so skilled
  players score wildly higher.
- **Daily challenge**: a deterministic seed-of-the-day everyone competes on —
  fully client-side, no backend needed.
- **Unlockables**: alternate cars / skins for score milestones. Cheap, sticky.

---

## Delight & shareability  *(perfect for a thing shared between mates)*

- **Shareable score card**: on game-over, render a branded PNG ("I drove to Kew
  with 18,750 — beat that") via canvas to download / share.
- **Social preview**: The Open Graph and Twitter meta tags already exist; the
  branded card is the missing part. Use it as the link preview so the URL looks
  designed when pasted into a group chat.
- **Lean into the writing**: between-level vignettes, dry radio chatter, more of
  The Nerd's personality. Voice is free and makes it memorable.

---

## The long tail

- Colourblind-friendly palettes; remappable keys.
- A proper marketing landing page.
- More suburbs / bosses.

---

## Recommended first three (best ratio of "feels high-end" to effort)

1. **Audio mix** — the original set is in. Tune it on phone speakers and add
   dynamic layers if they earn their keep.
2. **The juice layer** — hit-stop + transitions + score pop-ups. Pure code,
   buildable immediately.
3. **Shareable score cards + social preview** — pure code; ideal for spreading a
   game between friends.
