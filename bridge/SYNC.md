# ©€vO Fürst Worm — Bridge Sync

Bridged repository: **nealterrence183/cevo-furst-worm-maps** (GitHub Pages, free)
Purpose: cross-game syncing — one repo holds the maps, the game assets,
and backups of the Gemini sources they came from, so the game, Gemini app,
and NotebookLM stay in sync.

## Sources of truth
- **Gemini app Canvases** (gemini.google.com) — Fürst Worm Canvas documents.
  Backups land in `bridge/backups/gemini-app-canvas/` as exported text/code.
- **NotebookLM `{ }ooo` notebook** — Studio map art + sources.
  Backups land in `bridge/backups/notebooklm-ooo/` (source list + Studio inventory).
- **Game assets** — the real studio art ported from `{ }ooo` Studio.
  Backups land in `bridge/backups/game-assets/` (original filenames preserved).

## Rules
- Studio art is the original: never overwrite a studio file with a placeholder.
- Bad renders are EXCLUDED, never ported: any `blackhawk_desert_dunes_map_backdrop`
  copy with a false Blackhawk chassis/ship render is left out; only the final
  official desert backdrop ships.
- Images are stored as raw binary files, never as text/base64.
- `manifest.json` is the map catalog the game loader reads at boot.
- Every sync run records date, source, and file list in `bridge/sync-log.md`.

## Sync log
- 2026-11-30: repo created (public, empty). Bridge folders created. Awaiting
  `{ }ooo` Studio port (all realistic* + pre-loading game images, final desert
  backdrop only) and Gemini-app Canvas inventory.
- 2026-11-30: Studio port DONE — 35 files in bridge/backups/game-assets/
  (INVENTORY.md). Bad desert renders excluded (fighter jet + delta bomber).
- 2026-11-30: MANIFEST REBUILT at Terrence's word — 8 real Stage Vault stages
  (sands-of-moadib, midtown-manhattan, nondairy-standpipe, atlanta-peachtree,
  gem-crystal-cavern, volcanic-hell-caldera, arctic-ice-glacier,
  orbital-starport-basin), each with real studio bg-sky/bg-mid PNGs
  (1376x768 measured), thumb 480x270, terrain.png still a placeholder bitmap.
  validate.py updated to the new schema — ALL CHECKS PASSED.
- 2026-11-30: CORRECTED to ADDITIVE at Terrence's word — the original 6-map
  roster was restored in full (it had been deleted in the rebuild) and the 8
  studio stages sit ALONGSIDE it: manifest now has 14 maps, rosters
  "spec-6-original" + "studio-8". Rule going forward: ADD, don't gut-rip,
  unless he says so specifically. Every map (all 14) now carries
  backgroundOptions — his studio images can be swapped in as backgrounds;
  defaults stay unless he says swap. loader.js updated to read BOTH map
  schemas (layers + files) and entry.path or entry.config, plus an
  overrides argument for swaps. validate.py updated for 14 maps, both
  schemas — ALL CHECKS PASSED (also re-applied the 1011-1079 hazard-band
  clear to the 4 restored original terrains).
- BLOCKED: GitHub push — Muse GitHub App has no write access to the new repo
  (403). Terrence must install the app on cevo-furst-worm-maps first.
- BLOCKED: Gemini Canvas backup — sign-in waiting on Terrence's device
  approval (tap Yes, then number 17).
