# Fürst Worm — pickup from here (after the Dec 7, 2026 usage reset)

Written Dec 3, 2026, ~4:30 PM ET, by Muse (Shameere) for Terrence. Read this first before editing anything.

## Where things stand

- **Source of truth: the GitHub repo** — https://github.com/nealterrence183/cevo-furst-worm-maps (main, 104 commits). The live game is https://nealterrence183.github.io/cevo-furst-worm-maps/playtest/live-repo-edition.html. 14 maps, ADDITIVE — do not gut-rip unless Terrence says so specifically. Boot map: Sands of Moadib.
- **The repo code is current, but the live SITE is behind.** GitHub Pages deploys FAILED for: harder terrain (a548cb7, 2:57 PM), 5v5 map.json (5f461df, 2:59 PM), scale fix (4781eb1, 3:28 PM), camera 20x (e5afd80, 3:39 PM). Failure emails are in Gmail. The crawl sheets + HTML (7afcc1d / b2b6010 / 1b57da0, ~3:52 PM) have no failure email yet — live status UNVERIFIED.
- **The Gemini Canvas and the NotebookLM Studio artifact are reconstructions, NOT copies of the repo.** Gemini ("Live Repo Sync Edition", Coding a Real World §pace, turn 11) could not read the repo file directly (its browse hit PERMISSION_DENIED) and rebuilt from a message. NotebookLM {}ooo ("Dec 3 Live Sync" Studio artifact, ~4:15 PM) synced from WORKLOG-2026-12-03.md + existing sources — its live-game Website source did not stick, and its artifact could not fetch the live manifest (used a Studio fallback). Do not treat either as the source of truth.

## First steps after the reset (in this order)

1. **Fresh deploy.** Trigger a FRESH Pages deploy with a NEW commit (a small change or an empty commit). Re-running a failed deploy never fixes it — it only adds duplicate github-pages artifacts. Wait for the deploy success email.
2. **Re-verify live.** Load the live game and confirm: scale fix (field fits a short landscape phone), camera 20x on AIM and RETREAT, the central gully pit in Sands terrain, the animated crawl sheets cycling, 5v5 rosters with Soldier helmets. The earlier "all five checks passed" verdict (3:24 PM) ran the OLDER terrain/map because those deploys had failed — it does NOT count for the new build.
3. **Re-sync Gemini and the notebook** from the verified live state only after step 2 passes.

## Open work (paused, pick up only if Terrence wants it)

- Worm cutout (transparent background, no capsule box) + facing flip (turn left/right when moving). Started locally, PAUSED to save usage. The cutout script is ~/workspace/cevo-furst-worm-maps/cutout_worms.py — its flood-fill leaks on the stretched crawl panels (panels 0 and 3 of crawl-slim); the entry path is unidentified. A broken crawl-slim-cutout.webp (worm fully transparent) exists locally in bridge/backups/game-assets/ and must NOT be uploaded.
- Portrait pill/hint/fullscreen NOT verified on a real phone (cloud window cannot resize).
- GitHub-side clutter deletion: 3 files moved locally to bridge/backups/game-assets/removed/ — delete the GitHub-side copies.
- TP's notebook still lacks the live-site source. README has 2 stale lines (Pages "diagnosis in progress"; "studio-8 map art uploading").

## The six Dec 3 patches (all committed, see WORKLOG-2026-12-03.md)

1. Fluid motion (c9d743e) — squash & stretch fixed (was inverted); undulation + lean while scooching; breathing + sway while idle; animPhase fast while moving, slow while idle.
2. Camera 20x (e5afd80) — tzoom 20 for AIM and RETREAT.
3. Scale fix (4781eb1) — field width capped by viewport height (min(100%, 177.78vh)); fullscreen rejection logs FULLSCREEN_UNAVAILABLE, button reads "ROTATE FOR FULL VIEW".
4. Orientation (3a94015) — landscape/portrait detection, LANDSCAPE/PORTRAIT pill, portrait hint, 16:9 fullscreen.
5. Animated crawl (7afcc1d + 1b57da0) — seven 4-panel crawl sheets (*-clean.webp) cycled by animPhase.
6. 5v5 + Soldier (a39fc4c–846b153) — 5v5 rosters (A: Lawanda, Marvin, Karen, Marcus, Miguel; B: Swain-Bot, Zathras-X, Scrouge-Unit, Rommie, Quorum), Soldier skin (March), harder Sands terrain with central gully pit, fullscreen button.

## Rules that stay in force

- Terrence's words are literal — never reinterpret or guess what he "really" meant; say it back and confirm before acting.
- Nothing counts as finished until tested in the finished Canvas/game — map loads, images render from the repo, game plays.
- Usage: weekly limit resets Dec 7, 2026, 5:03 AM EST. Keep replies light/short; no big builds or image work unless he says otherwise.
