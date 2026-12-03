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

## Still to come
- Boring mechanic (worm-bore-grind is preloaded; the bore itself isn't built).
- A skin picker so the player chooses the skin per worm instead of the
  spawn rotation.
- BlahWanda's Corny Relief tool image (the sandpaper-file circle scraper).
