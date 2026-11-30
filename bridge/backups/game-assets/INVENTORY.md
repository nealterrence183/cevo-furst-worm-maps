# Studio port — `{ }ooo` NotebookLM, ported 2026-11-30

Source notebook: `{ }ooo` — https://notebook.google.com/notebook/d4f4ec18-1dea-4f08-bb08-7b38be8f5b9c
26 sources (not 22). Studio: 70 cards (10 reports, 14 game artifacts, 36 images,
4 audio, 5 video, 1 infographic). Read-only port — nothing edited in the notebook.

## Shipped: 35 files (34 images + 1 HTML game build)
All dimensions below were MEASURED from the downloaded files, not taken from
the notebook registry (the registry claimed 1920×1080 / 2560×1080; the actual
files are 1376×768 for backdrops, 1024×1024 for grids/sheets).

### The 6 realistic* backdrops — 1376×768 RGB
- realistic_nyc_midtown_backdrop.png — 1655 KB
- realistic_arctic_ice_glacier_backdrop.png — 1947 KB
- realistic_hell_volcanic_backdrop.png — 1561 KB
- realistic_nondairy_maine_standpipe_backdrop.png — 1487 KB
- realistic_gem_crystal_cavern_backdrop.png — 1758 KB
- realistic_atlanta_peachtree_backdrop.png — 1725 KB

### Blackhawk maps — 1376×768 RGB
- blackhawk_crashed_heat_dunes_map.png — 1600 KB (crashed 19m GTF Pegasus cruiser, molten breach)
- blackhawk_desert_dunes_map_backdrop.png — 1466 KB — FINAL CORRECT, SHIP.
  Angular cruiser half-buried nose-down, copper/bronze canopy, huge oval hull
  opening with sand through it, blue conduit lines, red light strip, pink worms.
  Matches the 1974.jpg cruiser blueprint source. Verified by eye 2026-11-30.

### Other backdrops — 1376×768 RGB
- starport_dawn_dusk_map_backdrop.png, standpipe_reservoir_map_backdrop.png,
  og_worms_ice_map_backdrop.png, og_worms_hell_map_backdrop.png,
  atlanta_peachtree_map_backdrop.png, nyc_midtown_map_backdrop.png

### 1995-style gameplay — 1376×768 RGB
- og_worms_1995_standpipe.png, og_worms_1995_starport.png, og_worms_1995_hell.png,
  og_worms_1995_ice.png, og_worms_1995_atlanta_peachtree.png, og_worms_1995_nyc_midtown.png,
  og_worms_1995_gem_true_profile.png, og_worms_1995_gem_battle_true_scale.png,
  og_worms_1995_gem_battle_scaled.png, og_worms_1995_gem_battle.png ("DRAGON FIRE PUNCH!")

### Tools / weapons / sprites
- og_worms_tools_and_traversal_in_action.png — 1024×1024 (6-panel grid)
- og_worms_custom_weapons_in_hand.png — 1024×1024
- og_worms_1995_weapon_icons.png — 1024×1024 (17-weapon grid)
- og_worms_1995_sprite_sheet.png — 1024×1024 ("WORMS '95 SPRITES — 256 COLORS")
- sprite_worm_idle.png 110×107 RGBA, sprite_worm_crawl.png 130×104 RGBA,
  sprite_worm_teeter.png 88×126 RGBA, sprite_worm_bazooka.png 120×135 RGBA
- sprite_scrouge_duck.png 868×883 RGBA (duck in top hat, dollar bill)
- scrouge_inflation_duck_pixel_sprite.png 1024×1024 RGB (same duck, magenta)

### Game build
- 1995_F_rst_Worms__MoBettaDanDyk_High-Def_Realistic_Edition.html — 151 KB.
  Self-contained HTML game; contains the 6 realistic backdrops, destructible
  pixel terrain, 24 unlocked weapons.

## EXCLUDED — do not ship
Two `blackhawk_desert_dunes_map_backdrop.png` copies, downloaded then excluded,
verified by eye 2026-11-30:
- Fighter-jet copy (24 sources, 9h ago): sleek intact twin-engine fighter jet
  under a full HUD, garbled text ("BLACHAWK RECON", "MAANBRITXCTURE"). Wrong
  chassis — generic jet, no hull opening, no burial.
- Delta-bomber copy (24 sources, 10h ago): flat triangular B-2-style bomber
  with two blue triangular cutouts, "BlackHawk" on fuselage, minimap. Wrong
  chassis — delta bomber, no opening, no copper nose.

## Gaps / notes
- `classic_ossett_ridge_backdrop.png` is named in the notebook's Master
  Repository registry (1920×1080) but no Studio artifact with that filename
  exists — not downloadable.
- "Add as source" is impossible in NotebookLM Studio: menus offer only Share /
  Rename / Download / Export / Delete. No Studio item was converted to a source.
- The notebook's 8-stage list (Stage Vault): Sands of Moadib / BlacKHawk
  Crashed Dunes, Midtown Manhattan, NonDairy Standpipe, Atlanta Peachtree,
  Gem & Crystal Cavern, Volcanic Hell Caldera, Arctic Ice Glacier,
  Orbital Starport Basin. This differs from the repo's 6-map spec roster
  (obsidian-ridge, crystal-cavern-yosemiti, tostoffice-sorting-bay,
  osgood-49th-canyon, knossos-rift, classic-ossett-ridge) — "Obsidian Ridge",
  "Osgood" and "Sorting Bay" (as a map) do not appear in the notebook.
- IMPORTANT: these studio files are RGB BACKDROPS (1376×768, no alpha), not
  destructible terrain.png (RGBA 1920×1080, alpha ≥128 = solid). They slot in
  as bg-sky / bg-mid layers, not as terrain. Destructible terrain still needs
  to be built over them (or taken from the HTML game build's terrain data).
