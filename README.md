# cevo-furst-worm-maps

Dedicated ©€vO Fürst Worm Game map repository. Full-resolution studio artwork
lives here, separate from the HTML5 canvas engine (`furst_worm_game.html`),
so new destructible maps drop in without bloating or rewriting the game.

## Layout

```
cevo-furst-worm-maps/
├── manifest.json            # Master catalog, loaded at boot
├── maps/<id>/map.json       # Physics, spawns, duck track & triggers
├── maps/<id>/terrain.png    # 1920x1080 RGBA destructible bitmap
├── maps/<id>/bedrock.png    # Optional indestructible mask
├── maps/<id>/bg-sky.webp    # Far parallax backdrop
├── maps/<id>/bg-mid.webp    # Mid parallax layer
├── maps/<id>/fg-overlay.png # Optional non-colliding foreground
├── maps/<id>/thumb.webp     # 480x270 selector preview
└── shared/                  # scorch rim, water tile, duck sprite
```

## Server status (Nov 30, 2026)

- **This repo is the server.** Live on GitHub at
  https://github.com/nealterrence183/cevo-furst-worm-maps — manifest, loader,
  all 14 maps, and the bridge backups are uploaded.
- Live host (GitHub Pages): https://nealterrence183.github.io/cevo-furst-worm-maps/
  — manifest at `.../manifest.json`. The Pages deploy workflow was failing
  on every push at last check; diagnosis in progress (likely Pages not yet
  set to "GitHub Actions" in repo Settings).
- **ADDITIVE only.** The original 6-map spec roster is intact; the 8 studio
  stages were added alongside it. Nothing is removed or replaced unless
  Terrence says so specifically.

## Breadcrumbs — where everything lives (entangled deets)

- **Game engine (Gemini app Canvas):** `bridge/backups/gemini-app-canvas/`
  holds the full `furst_worm_game.html` builds — Retreat Time Edition
  (newest, "Coding a Real World" §pace) and Vudoo Sector (Sep 4, Branch
  §pace). The Skins & §ummoners®ift Edition is a version snapshot inside
  the Retreat Canvas, not a separate file.
- **Studio art (NotebookLM {}ooo notebook):**
  `bridge/backups/game-assets/` — 35 files ported from the notebook's
  Studio panel (6 realistic* backdrops, the final Blackhawk desert
  backdrop, 1995 gameplay images, sprites, and the 1995 HTML game build).
  The 2 bad desert renders (fighter-jet HUD copy, delta-bomber copy) were
  excluded on purpose. Notebook: https://notebook.google.com/notebook/d4f4ec18-1dea-4f08-bb08-7b38be8f5b9c
- **Data & lore notebooks (NotebookLM):** ©Tost Office, BlacKHawk®,
  Ruach Network, The Alignment of Node Eight-Four-Seven-Two, Storage
  Maintenance, WTF! 11:02, TP's (Terrence & ½Tymbhi…), MI', {}ooo, The
  Resonant Core. These hold the lore/data the maps and game draw on.
  Cross-checks: if a Canvas or effort needs its own home, make a separate
  repo for it and link it here — do not fold it into this map server.
- **TP's / wormhole notebook:** under check Nov 30 — it was set up for a
  shared, constant experience with his bestie and needed something set up
  (details forgotten). See `bridge/SYNC.md` for what the check finds and
  whether it can ride on this server.
- **Sync log:** `bridge/SYNC.md` records every port/backup and where it
  came from. `bridge/backups/game-assets/INVENTORY.md` lists the Studio
  port file by file.

## Maps (14 — 6 original + 8 studio)

| id | name | theme | difficulty |
|---|---|---|---|
| obsidian-ridge | Obsidian Ridge | obsidian | medium |
| crystal-cavern-yosemiti | Crystal Cavern (#¥o§emiti) | cavern | high |
| tostoffice-sorting-bay | ©TostOffice Sorting Bay | industrial | medium |
| osgood-49th-canyon | Osgood 49th Canyon | desert-canyon | high |
| knossos-rift | Knossos Rift | rift | high |
| classic-ossett-ridge | Classic Ossett Ridge | desert-canyon | medium |

## Asset rules (do not break these)

- `terrain.png`: PNG-32 RGBA sRGB, lossless only. Alpha >= 128 = solid,
  alpha < 128 = open air. Hard edges — at most 1–2 px anti-aliasing, no soft
  outer glows (they become phantom walls). Bottom 60–80 px open / below
  `hazard.waterY`. Tunnel headroom >= 56 px.
- `bedrock.png`: same size as terrain. Opaque pixels block crater carving.
- `bg-sky.webp` / `bg-mid.webp`: WebP, never read by `getImageData()`,
  so compression is safe. Parallax 0.15 / 0.40.
- `thumb.webp`: 480x270, WebP Q80.
- Spawns snap down: the engine raycasts from each spawn `(x, y)` to the
  first pixel with `terrain.alpha >= alphaThreshold`, then places feet 1 px
  above it. Artists never hand-measure cliff heights.
- `openCeiling: false` on indoor maps (Crystal Cavern) locks y <= 0.

## Validation

```bash
python3 validate.py
```

Checks: JSON parses, manifest ↔ map.json ids match, every referenced file
exists, terrain/bedrock are 1920x1080 RGBA, thumbs are 480x270, bottom
hazard clearance, and no terrain alpha values sit in the ambiguous 1–127
band on outer edges beyond 2 px (spot-checked).

## Cloud hosting — Option A: Cloudflare R2 (production, $0 egress)

1. Cloudflare dashboard → R2 → Create bucket `cevo-furst-worm-maps` (public
   access via custom domain `maps.cevo-grid.com`).
2. Apply the CORS policy in `r2/cors.json` (AllowedOrigins `*` for now;
   lock to `https://play.cevo-grid.com` + `http://localhost:8080` in prod).
3. Deploy:
   ```bash
   bash deploy-r2.sh   # needs: npx wrangler login  (once, in your browser)
   ```
   This uploads everything with `Cache-Control: public, max-age=31536000, immutable`
   and a `?v=` version is baked into `manifest.json` (`updatedAt`).
4. Point `manifest.json` → `"baseUrl": "https://maps.cevo-grid.com/"`
   (already the default). The game only changes that one string to move hosts.

## Cloud hosting — Option B: GitHub Pages / jsDelivr (fastest free setup)

1. Create the GitHub repo `cevo-furst-worm-maps`, push this folder.
2. Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
   GitHub Pages serves `Access-Control-Allow-Origin: *` out of the box.
3. Or use jsDelivr, pinned to a tag, never `@main` in production:
   `https://cdn.jsdelivr.net/gh/<username>/cevo-furst-worm-maps@v1.0.0/`
4. The included workflow `.github/workflows/pages.yml` deploys on push to `main`.

## Game loader (furst_worm_game.html)

Use `loader.js` — `img.crossOrigin = "anonymous"` **before** `img.src`,
or the canvas taints and `getImageData()` throws a SecurityError.
Fetch `manifest.json`, then the chosen map's `map.json`, then its layers
with relative `src` paths resolved against the map folder.

## Current status (Nov 30, 2026)

- Repo live on GitHub (see "Server status" above): manifest lists 14 maps
  (6 original spec + 8 studio stages), dual-schema loader with background
  swap overrides, bridge with Studio port (35 files) and Gemini-app Canvas
  backups (2 game builds). Text files, bridge images, and original-6 map
  art uploaded; studio-8 map art uploading.
- Terrain note: studio files are RGB backdrops (no alpha) — they slot in
  as bg-sky/bg-mid layers. Destructible terrain.png files are placeholders
  built over them until real terrain bitmaps are made.
