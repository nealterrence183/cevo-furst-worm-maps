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

## Maps (6)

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

- Repo built locally with all 6 maps, manifest, and working procedural
  placeholder artwork (terrain / backgrounds / thumbs are real, valid files
  in the right sizes — replace `terrain.png` / `bg-*.webp` with studio art
  when it's ready, same filenames, same sizes).
- **Not yet pushed anywhere:** no GitHub login is connected on this machine
  (`gh auth status` = not logged in) and no Cloudflare/R2 account is
  connected. Pushing needs Terrence to sign in once (GitHub) or connect
  Cloudflare (R2) — see `CLOUD_SETUP.md`.
