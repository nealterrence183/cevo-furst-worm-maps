# Cloud setup — what Shameere did, and what still needs Terrence

## Done (Nov 30, 2026)

- Full repo built at `~/workspace/cevo-furst-worm-maps/`:
  `manifest.json`, 6 × `maps/<id>/map.json`, real 1920×1080 `terrain.png`
  files, `bedrock.png` (obsidian + crystal cavern), `bg-sky.webp`,
  `bg-mid.webp`, `fg-overlay.png` (obsidian), `thumb.webp` (480×270),
  `shared/` textures + duck sprite, `loader.js`, `validate.py` (passes),
  `r2/cors.json`, `wrangler.toml`, `deploy-r2.sh`,
  `.github/workflows/pages.yml`.
- Checked the machine: `gh` is installed but **not logged in**,
  `wrangler` is **not installed**, no Cloudflare account is connected.
  No repo or bucket was created — creating one needs his account.

## To go live — pick ONE (5–10 min, his sign-in only)

### A. Cloudflare R2 (recommended, $0 egress)
1. Cloudflare dashboard → R2 → Create bucket `cevo-furst-worm-maps`.
2. R2 → Custom domain → `maps.cevo-grid.com` (DNS already needs to point
   at Cloudflare for this domain; if `cevo-grid.com` isn't his yet, use
   the R2 public URL instead and change `baseUrl` in `manifest.json`).
3. R2 → bucket → Settings → CORS → paste `r2/cors.json`.
4. On this machine: `npx wrangler login` (opens his browser once),
   then `bash deploy-r2.sh`.

### B. GitHub Pages (fastest, free)
1. `gh auth login` (once, browser) — or create the repo on github.com.
2. `gh repo create cevo-furst-worm-maps --public --source=. --push`
3. Settings → Pages → Deploy from `main`. Live at
   `https://<username>.github.io/cevo-furst-worm-maps/manifest.json`
4. Change `baseUrl` in `manifest.json` to that URL (or the jsDelivr
   pinned-tag URL) and re-push.

## After either route
- Open `furst_worm_game.html`, set its map base URL to the live
  `manifest.json` URL, and load Obsidian Ridge first as the smoke test.
- New map = new folder under `maps/` + one entry in `manifest.json`.
  No game code changes. Bump `?v=` / `updatedAt` on revisions.
