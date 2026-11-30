// Fürst Worm Game — CORS-safe map loader for cevo-furst-worm-maps.
// img.crossOrigin = "anonymous" MUST come before img.src, or the canvas
// taints and getImageData() throws a SecurityError.
//
// Two rosters live side by side in manifest.json (additive, nothing gutted):
//   - "spec-6-original": the original 6 maps, layers schema (terrain + backgrounds[])
//   - "studio-8": the 8 studio stages, files schema (terrain/bgSky/bgMid/thumb)
// loadMap handles BOTH schemas, so the original manifest stays fully usable.
// Backgrounds can be swapped with Terrence's studio images via
//   loadMap(baseUrl, entry, { bgSky: "bridge/backups/game-assets/realistic_hell_volcanic_backdrop.png" })
// or { bgMid: ... } — defaults are untouched unless a swap is passed in.
function loadCorsImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // MUST come before img.src
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load asset: ${url}`));
    img.src = url;
  });
}

async function loadManifest(baseUrl) {
  const res = await fetch(`${baseUrl}manifest.json?v=1.0.0`);
  if (!res.ok) throw new Error(`manifest fetch failed: ${res.status}`);
  return res.json();
}

async function loadMap(baseUrl, entry, overrides) {
  // entry.path (new) or entry.config (original) is relative,
  // e.g. "maps/crystal-cavern-yosemiti/map.json"
  const rel = entry.path || entry.config;
  const cfgRes = await fetch(`${baseUrl}${rel}?v=1.0.0`);
  if (!cfgRes.ok) throw new Error(`map config fetch failed: ${cfgRes.status}`);
  const cfg = await cfgRes.json();
  const dir = `${baseUrl}${rel.split("/").slice(0, -1).join("/")}/`;
  const swap = (overrides || {}).bgSky || (overrides || {}).bgMid;
  // Background swap: resolve an override against the repo root when it
  // points at bridge/backups/game-assets/, otherwise against the map dir.
  const resolveBg = (src) => (src.startsWith("bridge/") ? `${baseUrl}${src}` : dir + src);

  let terrainSrc;
  let bgSrcs = [];
  if (cfg.layers) {
    // Original spec-6 schema.
    terrainSrc = cfg.layers.terrain.src;
    bgSrcs = (cfg.layers.backgrounds || []).map((bg) => bg.src);
  } else if (cfg.files) {
    // Studio-8 schema.
    terrainSrc = cfg.files.terrain;
    bgSrcs = [cfg.files.bgSky, cfg.files.bgMid].filter(Boolean);
  } else {
    throw new Error(`map ${cfg.id}: no layers or files schema found`);
  }
  if (overrides && overrides.bgSky && bgSrcs.length > 0) bgSrcs[0] = overrides.bgSky;
  if (overrides && overrides.bgMid && bgSrcs.length > 1) bgSrcs[1] = overrides.bgMid;

  const terrain = await loadCorsImage(dir + terrainSrc);
  const backgrounds = [];
  for (const src of bgSrcs) {
    backgrounds.push(await loadCorsImage(resolveBg(src)));
  }
  return { cfg, terrain, backgrounds };
}
