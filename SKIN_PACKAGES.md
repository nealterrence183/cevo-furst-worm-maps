# Fürst Worm — Skin Special Packages

Each skin is a package, not just a look. A package has a special move, its own
sound pack, and a built-in AI model — strengths, weaknesses, and the numbers
the AI plays by. A regular worm is the control. A skin worm plays different.

Sound files live in `bridge/backups/game-assets/`. The repo playtest edition
(`playtest/live-repo-edition.html`) wires these packages in: skins are assigned
at spawn (Team A: Raiden, BlahWanda, Slim — Team B: i2-D2, Max Painery, Mouse),
the AI plays by the skin's numbers, and the skin's sounds fire on its moves.

## Regular worm (the control)
- **Special:** none. Standard worm.
- **Sound pack:** worm-scooch, worm-squelch, worm-blink, worm-bore-grind,
  worm-fire-whoosh (the five worm noises).
- **AI model:** balanced. Aggression 0.50, accuracy 0.55, power 1.00,
  speed 1.00, defense taken 1.00. No special.
- **Plays like:** the standard. The control everything else is measured against.

## Slim worm

## Slim Wig (wig swap)
- **Special:** Scooch — same as Slim.
- **Image:** slim-worm-blonde-wig (Slim in the blonde wig).
- **AI model:** same numbers as Slim. Aggression 0.55, accuracy 0.60, power 0.90, speed 1.40, defense taken 0.90.
- **Wig rule (his words):** i2-D2 and Lawanda can wear each other's wigs when they're not in their own.

## Dome (wig swap)
- **Special:** Backwards Beep — same as i2-D2.
- **Image:** i2-d2-dome-worm (i2-D2 in the dome worm).
- **AI model:** same numbers as i2-D2. Aggression 0.35, accuracy 0.90, power 0.95, speed 0.90, defense taken 0.85.
- **Plays like:** i2-D2, in the dome.
- **Special:** Scooch — the fast waddle. Hops come quicker than a regular worm.
- **Sound pack:** the five worm noises.
- **AI model:** quick. Aggression 0.55, accuracy 0.60, power 0.90,
  speed 1.40 (scooch step 0.18s → ~0.13s), defense taken 0.90.
- **Plays like:** a scooch — fast, light, in and out before you settle.

## i2-D2 (droid-worm)
- **Special:** Backwards Beep — stuns and confuses. At the start of its turn it
  beeps, and the worm it faces fires its next shot confused (aim error +12°).
- **Sound pack:** i2-d2-beep-backwards (six beeps run backwards, unique)
  + the five worm noises for movement.
- **AI model:** the calculator. Aggression 0.35 (waits, picks the best shot),
  accuracy 0.90 (tiny aim error), power 0.95, speed 0.90, defense taken 0.85.
- **Plays like:** a droid — computes, beeps once, then strikes once.
- **Weakness:** slow to act, predictable pattern once you see it.

## Moadib mouse
- **Special:** Miracle Scatter — dodges traps and stashes healing cheese.
  At the start of its turn it eats stashed cheese and heals +6 HP.
- **Sound pack:** mouse-squeak (two high chirps) + mouse-scurry (fast patter)
  + worm-squelch on landing.
- **AI model:** the evader. Aggression 0.40, accuracy 0.50, power 0.80,
  speed 1.60 (fastest scooch), defense taken 0.70 (hard to hit).
- **Plays like:** a miracle — never where you aimed, always an escape.
- **Weakness:** low damage, fragile if you do catch it.

## Raiden / AroundforLife
- **Special:** Thunder Jah — lightning strike. Its shots hit 1.3× power and
  crack thunder on detonation.
- **Sound pack:** thunder-rumble + thunder-crack + the five worm noises.
- **AI model:** Major Payne style. Aggression 0.90 (closes distance, fires
  hard), accuracy 0.75, power 1.30, speed 1.00, defense taken 0.90.
- **Plays like:** Major Payne — drill-sergeant discipline, hard strikes,
  no retreat.
- **Weakness:** overcommits, leaves itself open after the big strike.

## BlahWanda (lace-fronts: blonde long, black bob, black long)
- **Special:** Corny Relief — the toenail-scraper grinder from Shanane's shop.
  Its shots grind wider: blast radius 1.25×.
- **Sound pack:** snap + pop + the five worm noises.
- **AI model:** the switch-up. Aggression 0.60, accuracy 0.65, power 1.10,
  speed 1.10, defense taken 1.00.
- **Plays like:** a switch-up — new look, new angle every turn, keeps you
  guessing. The three lace-front versions swap without changing the package.
- **Weakness:** no single overwhelming strength; wins by variety, not force.

## Max Painery
- **Special:** Slow Smoke — low moves, can't be rushed. It thinks twice as
  long, then its shot hits 1.2× power.
- **Sound pack:** smoke-exhale (long slow breath) + the five worm noises.
- **AI model:** the slow one. Aggression 0.30, accuracy 0.70, power 1.20,
  speed 0.50 (scooch step doubled), defense taken 0.75 (hard to rush).
- **Plays like:** smoke — slow, unbothered, one heavy hit.
- **Weakness:** very slow, few actions per turn; a fast worm runs circles
  around it.

## Wig-swap variants
- Slim worm in the blonde lace-front and slim worm in the white-blue dome
  helmet are the same packages as Slim and i2-D2, different look only.
  i2-D2 and Lawanda wear each other's wigs when they're not in their own.

## How the numbers are used (repo playtest edition)
- **Accuracy** sets the AI's aim error: error = (1 − accuracy) × 18°.
- **Aggression** sets the weapon pick and whether the AI closes distance
  before firing (high aggression scooches toward the target first).
- **Speed** divides the scooch step (0.18s) — faster skins hop sooner.
- **Power** multiplies the shot's damage.
- **Defense taken** multiplies damage the worm receives.
- **Special** fires on its own chance or trigger, logged in the LiableTruth
  Ledger with its name (THUNDER JAH, BACKWARDS BEEP, MIRACLE SCATTER,
  CORNY RELIEF, SLOW SMOKE).

## Bore Grinder (new weapon)
- **Bore Grinder** (⛏) — a weapon in the Weapon / Payload Switcher. Firing it
  bores the active worm straight down ~90px through ANYTHING — terrain,
  bedrock, the Stealth Hull — carving a tunnel and leaving a trail of
  burning hole points that glow and pulse like a flame for ~8 seconds.
  The bore-grind sound (worm-bore-grind.mp3, 1.2s) plays while it grinds.
  The worm ends at the bottom of the tunnel. No damage — it digs, it doesn't
  shoot. Any worm of any skin can bore.

## Skin picker
- A Skin Picker sits under the Weapon / Payload Switcher: one row per worm
  (name + team), each with a dropdown of all seven skins and their special.
  Picking a skin changes that worm's package immediately — its special, its
  sounds, its AI numbers — and the worm's label shows the new skin.
  Spawn rotation (Team A Raiden/BlahWanda/Slim, Team B i2-D2/Max Painery/
  Mouse) is now just the default; the picker overrides it.

## Corny Relief tool image
- `media-generation-corny-relief-tool-0-51d4441b-902c-4a5a-8b3c-6ff3b3157442.webp`
  — the round sandpaper file circle with a short handle, the toenail-scraper
  tool from Shanane's shop, for BlahWanda's Corny Relief special.

## Ship terrain — Sands of Moadib (Dec 3, his vision: the ship IS the terrain)
- New terrain.png built from a generated crashed-hull image (dark gunmetal,
  blue neon trim, scorch marks), magenta keyed to transparent, painted worms
  removed, sand kept only below the hull so nothing pokes into the hollow.
- Worms spawn INSIDE the hollow on the hull's inner floor: teamA (750,452)
  (950,368), teamB (1250,449) (1450,503); floors 606/663/699/737, all above
  the heat hazard (waterY 1020). Bore tunnels through the hull; scooch
  moves the worms over it. Old placeholder terrain backed up as
  sands-terrain-placeholder-backup.png. Build script build_ship_terrain.py.
- Honest note: the realistic backdrops already contain their own
  photographic crashed ship (and pink worms) — the sky backdrop shows
  through the hollow, so the scene reads as a ship inside a ship. If he
  wants plain dunes behind the hull instead, that is a backdrop swap, not
  a terrain change.
- The 8 studio maps keep their files in `files: {terrain, bgSky, bgMid}`
  and `assets: {terrain: {file}, sky: {file}, mid: {file}}` — a different
  layout than the original 6 spec maps (`layers.*` / `.src`). The loader
  only read the spec layout, so Sands of Moadib errored with "No terrain
  image path defined" and refused to render. Fixed: the loader now reads
  `files.*` and `.file` alongside `layers.*` and `.src` for terrain,
  bedrock, foreground, and backgrounds.
- Every studio map's `studioArt` (sky + mid, named in its own map.json) is
  now the DEFAULT background in the repo playtest edition — the placeholder
  bg-sky/bg-mid files are no longer used for the 8 studio maps. The
  background menu now reads `backgroundOptions.options` only, so it lists
  the 14 studio images instead of the "note"/"swapPath" fake entries.
  The playtest edition boots on Sands of Moadib now, not Obsidian Ridge.
- Honest limit: the realistic art is the scene BEHIND the ground. Every
  studio map's terrain is still a placeholder bitmap — real destructible
  terrain still has to be built over the backdrops.

## New worm images (drawn on the worms)
- Each skin's new image is drawn as the worm's body texture (the image is
  a full scene, so the body shows a center crop of the skin's picture,
  with the eye drawn on top): Slim → slim-worm-idle, Raiden → raiden-worm,
  i2-D2 → i2-d2-skin (droid cover), Mouse → moadib-mouse, BlahWanda →
  blahwanda-lacefront-black-long (v3), Max Painery → max-painery-worm.
  Regular worms keep the plain colored body.
- Flip-book frames (Dec 3, 2026): while a worm moves it flips to its crawl
  panel — Slim → slim-worm-crawl Fig II (Scooching Forward), Mouse →
  moadib-mouse-crawl right panel (leaping, cheese below). Both crawl sheets
  are two-panel; the centre crop keeps the revolver out of frame. While
  still, the worm shows its idle picture.
- Corny Relief tool (Dec 3, 2026): the wooden mallet from
  corny-relief-tool (black background cut out to corny-relief-tool-cutout)
  is drawn in the active worm's hand while the mallet is the selected weapon.
- More repo faces (Dec 3, 2026) — now 12 skins in the picker:
  - Raiden Prime → raiden-skin (the full portrait, Thunder Jah, same numbers as Raiden).
  - BlahWanda Bob → blahwanda-lacefront-bob (Corny Relief, same numbers as BlahWanda).
  - BlahWanda Long → blahwanda-lacefront-long (Corny Relief, same numbers as BlahWanda).
- Desert Play-Perfected (Dec 3, 2026): media-generation-desert-play-perfected-clean
  (crashed Blackhawk in the dunes, worms and mice, watermark cleaned) is a
  Background Override option on Sands of Moadib. The un-cleaned
  desert-play-perfected is the watermarked draft and stays unwired.
- Soldier (Dec 3, 2026, 5v5): the scooching soldier — March special
  (speed 1.2, march beat under every scooch, hup on its turn). Team-coloured
  image: soldier-worm-team-a (teal helmet + scarf) for Team A,
  soldier-worm-team-b (amber helmet + scarf) for Team B. The 4th worm on
  each side is a Soldier: Marcus (A) and Rommie (B).
- 5v5 (Dec 3, 2026): five worms a side — Team A: Lawanda, Marvin, Karen,
  Marcus, Miguel; Team B: Swain-Bot, Zathras-X, Scrouge-Unit, Rommie,
  Quorum. Rotations: A raiden/blahwanda/slim/soldier/raiden-prime,
  B i2-d2/max-painery/moadib-mouse/soldier/blahwanda-bob.
- Harder Sands terrain (Dec 3, 2026): steeper dune faces (bigger, shorter
  waves) and a deep central gully (no-man's-land pit, floor clamped above
  the heat hazard) — a worm in the pit must climb or jump out. Spawn spread
  keeps both teams on their ridges, the 5th worm of each side at the gully's
  edge.
- Fullscreen (Dec 3, 2026): ⛶ FULLSCREEN button makes the game field take
  the whole screen (the canvas shell goes fullscreen, HUD overlays ride
  along).
- Fluid motion (Dec 3, 2026): the worms are no longer stiff pictures.
  Squash & stretch runs the right way round (a hopping worm stretches tall
  and thin, a landing worm squashes short and wide — it was inverted). A
  scooching worm undulates (rock ±0.10 rad + peristaltic pulse) and leans
  into the move; an idle worm breathes (±3%) and sways gently. The motion
  clock runs fast while scooching and slow while idle, stamped per hop.

## Still to come
- Real destructible terrain built over the realistic backdrops (the
  terrain bitmaps are still placeholders).
- NotebookLM side: code-only Studio note, no playable artifact yet.

## Animated crawl (always on)
Every worm is animated at all times from a 4-panel crawl sheet — a filmstrip of the same worm in four crawl poses (stretch, arch, compress, stretch). The game cycles the panels by the motion clock: fast while scooching (~9 fps), slow while idle (~1.6 fps), so the worm never shows a frozen picture. Sheets are stored in `bridge/backups/game-assets/`; the generator's filmstrip borders, dividers and pose labels are stripped out in `clean_crawl_sheets.py` (the `-clean.webp` files are what the game loads). Variants share their base skin's sheet: Raiden Prime → Raiden, BlahWanda Bob/Long → BlahWanda, Slim Wig → Slim, Dome → i2-D2, Regular → Slim. Moadib Mouse keeps its original 2-panel crawl sheet (panels: 2). Soldier Team B cycles the amber sheet (`crawl-soldier-b-clean.webp`), Team A the teal sheet. Sheets: crawl-slim, crawl-raiden, crawl-blahwanda, crawl-max-painery, crawl-i2-d2, crawl-soldier-a, crawl-soldier-b.
