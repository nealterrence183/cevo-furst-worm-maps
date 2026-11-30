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

## 2026-11-30 ~07:13 ET — Gemini-app Canvas backup (signed in as nealterrence183@gmail.com, approved via device verify 83)
- bridge/backups/gemini-app-canvas/furst_worm_game-retreat-time-edition.html (180,490 bytes) — "©€vO Fürst Worm Game — Retreat Time Edition", "Coding a Real World" §pace, Nov 30 3:06 AM. Full game: 6 maps, 10 weapons, duck shocks, roster, Daily Seed/Contracts, PW Skins, Retreat Time state machine. Local check: proper <!DOCTYPE html>, closes </html>, JS parses clean (node --check). NOTE: Gemini's own preview flags "Something went wrong" on this version — treat as suspect until played, even though the file is structurally complete.
- bridge/backups/gemini-app-canvas/furst_worm_game-vudoo-sector.html (31,474 bytes) — "Fürst Worm Game (Vudoo Sector)", Branch §pace, Sep 4. Earlier playable build; preview renders cleanly, JS parses clean.
- "MoBettaDanDyk Skins & §ummoners®ift Edition" (Nov 30 2:52 AM) is a Library version snapshot only — no separate file exists to download. Its content (Load-All expansion + Skins suite) is already inside the Retreat build, which was made directly on top of it. Canvas version history in Gemini untouched; newest version restored and verified at end of run.

## 2026-11-30 — Server-availability breadcrumbs (per Terrence)
- This repo IS the server: https://github.com/nealterrence183/cevo-furst-worm-maps (live host: https://nealterrence183.github.io/cevo-furst-worm-maps/ — Pages deploy under diagnosis, see README).
- Data & lore repositories to note it in: the 10 NotebookLM notebooks (©Tost Office, BlacKHawk®, Ruach Network, Node 8472, Storage Maintenance, WTF! 11:02, TP's, MI', {}ooo, Resonant Core) — this server is the shared sync/backup hub they can link to and check in with. Game repos / Canvas efforts that need their own home get separate repos, linked from README, not folded into this map server.
- TP's (Terrence & ½Tymbhi…) / "wormhole" notebook: check pending — it was set up for a shared, constant experience with his bestie and needed something set up; details forgotten. Findings go here when the check lands.
