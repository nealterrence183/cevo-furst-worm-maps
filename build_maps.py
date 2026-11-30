#!/usr/bin/env python3
import json, os
ROOT = os.path.dirname(os.path.abspath(__file__))
DUCK_POOL = ["bull_run","hollywood_accounting","sundown_harvest","beige_bag_freeze","mayonnaise_slide","karmamoral_audit"]

def base_map(mid, name, theme, difficulty, tags, **kw):
    m = {
      "schemaVersion": "1.0.0", "id": mid, "name": name, "author": "©€vO Architecture",
      "dimensions": {"width": 1920, "height": 1080, "openCeiling": kw.get("openCeiling", True)},
      "layers": {
        "terrain": {"src": "terrain.png", "alphaThreshold": 128,
                    "scorchColor": kw.get("scorchColor", "#140b1f"),
                    "rimGlowColor": kw.get("rimGlowColor", "#00f0ff"), "craterScale": 1.0},
        "backgrounds": [
          {"src": "bg-sky.webp", "parallaxX": 0.15, "parallaxY": 0.10, "opacity": 1.0},
          {"src": "bg-mid.webp", "parallaxX": 0.40, "parallaxY": 0.25, "opacity": 0.9}
        ],
        "foregroundOverlay": kw.get("foregroundOverlay")
      },
      "physics": {"gravity": kw.get("gravity", 0.25), "windMin": -0.35, "windMax": 0.35,
                  "friction": 0.85, "defaultRetreatSeconds": 3.0, "closeRangeRetreatSeconds": 5.0},
      "hazard": {"type": kw.get("hazardType", "water"), "waterY": 1020,
                 "colorTop": kw.get("hazardTop", "#00a8ff"), "colorBottom": kw.get("hazardBottom", "#04122e"),
                 "suddenDeathRisePerTurn": 24},
      "duck": {"enabled": True, "anchorX": 960, "anchorY": 340, "patrolRadiusX": 180,
               "oscillationAmpY": 28, "raedonFreqHz": 0.45, "shockPool": DUCK_POOL},
      "spawns": {"teamA": [{"x": 320, "y": 540}, {"x": 510, "y": 420}],
                 "teamB": [{"x": 1580, "y": 540}, {"x": 1390, "y": 440}],
                 "crateDropXBounds": [260, 1660]},
      "specialZones": kw.get("specialZones", []),
      "audioTheme": {"ambientHumHz": kw.get("humHz", 58), "reverbMix": 0.35}
    }
    if kw.get("bedrock"):
        m["layers"]["bedrock"] = {"src": "bedrock.png", "alphaThreshold": 128}
    return m

MAPS = {}
MAPS["obsidian-ridge"] = base_map("obsidian-ridge", "Obsidian Ridge", "obsidian", "medium",
    ["open-sky","ridges","visible-truth"], bedrock=True, foregroundOverlay="fg-overlay.png",
    scorchColor="#0a0a12", rimGlowColor="#00f0ff", hazardType="water")
MAPS["crystal-cavern-yosemiti"] = base_map("crystal-cavern-yosemiti", "Crystal Cavern (#¥o§emiti)", "cavern", "high",
    ["enclosed","overhangs","tunnels","vudoo"], bedrock=True, openCeiling=False,
    scorchColor="#140b1f", rimGlowColor="#00f0ff", hazardType="violet-plasma",
    hazardTop="#b026ff", hazardBottom="#1b042e",
    specialZones=[{"type":"wind_corridor","bounds":{"x":760,"y":0,"w":400,"h":1080},"windMultiplier":2.0},
                  {"type":"conveyor","bounds":{"x":420,"y":640,"w":360,"h":24},"shiftPxPerTurn":45},
                  {"type":"knossos_portal","entry":{"x":960,"y":420,"radius":70},"gravityMultiplier":0.65,"exitVelocityBoost":1.25}])
MAPS["tostoffice-sorting-bay"] = base_map("tostoffice-sorting-bay", "©TostOffice Sorting Bay", "industrial", "medium",
    ["multi-deck","catwalks","conveyors"], scorchColor="#1a1408", rimGlowColor="#ffd23e",
    hazardType="water", humHz=72,
    specialZones=[{"type":"conveyor","bounds":{"x":120,"y":300,"w":780,"h":24},"shiftPxPerTurn":45},
                  {"type":"conveyor","bounds":{"x":1020,"y":520,"w":780,"h":24},"shiftPxPerTurn":-45}])
MAPS["osgood-49th-canyon"] = base_map("osgood-49th-canyon", "Osgood 49th Canyon", "desert-canyon", "high",
    ["canyon","wind-corridor","open-sky"], scorchColor="#2a1206", rimGlowColor="#ff8c1a",
    hazardType="water", humHz=44,
    specialZones=[{"type":"wind_corridor","bounds":{"x":620,"y":0,"w":680,"h":1080},"windMultiplier":2.0}])
MAPS["knossos-rift"] = base_map("knossos-rift", "Knossos Rift", "rift", "high",
    ["floating-islands","low-g","portals"], gravity=0.16, scorchColor="#0b1030", rimGlowColor="#b026ff",
    hazardType="violet-plasma", hazardTop="#b026ff", hazardBottom="#1b042e", humHz=50,
    specialZones=[{"type":"knossos_portal","entry":{"x":960,"y":420,"radius":70},"gravityMultiplier":0.65,"exitVelocityBoost":1.25}])
MAPS["classic-ossett-ridge"] = base_map("classic-ossett-ridge", "Classic Ossett Ridge", "desert-canyon", "medium",
    ["open-sky","bridges","retro"], scorchColor="#241608", rimGlowColor="#ffd23e",
    hazardType="water", humHz=60)

for mid, m in MAPS.items():
    p = os.path.join(ROOT, "maps", mid, "map.json")
    with open(p, "w") as f: json.dump(m, f, indent=2, ensure_ascii=False)
    print(p)

manifest = {
  "schemaVersion": "1.0.0", "repoId": "cevo-furst-worm-maps",
  "baseUrl": "https://maps.cevo-grid.com/",
  "updatedAt": "2026-11-30T00:00:00Z",
  "maps": [
    {"id": "obsidian-ridge", "name": "Obsidian Ridge", "theme": "obsidian", "difficulty": "medium",
     "thumb": "maps/obsidian-ridge/thumb.webp", "config": "maps/obsidian-ridge/map.json",
     "tags": ["open-sky", "ridges", "visible-truth"]},
    {"id": "crystal-cavern-yosemiti", "name": "Crystal Cavern (#¥o§emiti)", "theme": "cavern", "difficulty": "high",
     "thumb": "maps/crystal-cavern-yosemiti/thumb.webp", "config": "maps/crystal-cavern-yosemiti/map.json",
     "tags": ["enclosed", "overhangs", "tunnels", "vudoo"]},
    {"id": "tostoffice-sorting-bay", "name": "©TostOffice Sorting Bay", "theme": "industrial", "difficulty": "medium",
     "thumb": "maps/tostoffice-sorting-bay/thumb.webp", "config": "maps/tostoffice-sorting-bay/map.json",
     "tags": ["multi-deck", "catwalks", "conveyors"]},
    {"id": "osgood-49th-canyon", "name": "Osgood 49th Canyon", "theme": "desert-canyon", "difficulty": "high",
     "thumb": "maps/osgood-49th-canyon/thumb.webp", "config": "maps/osgood-49th-canyon/map.json",
     "tags": ["canyon", "wind-corridor", "open-sky"]},
    {"id": "knossos-rift", "name": "Knossos Rift", "theme": "rift", "difficulty": "high",
     "thumb": "maps/knossos-rift/thumb.webp", "config": "maps/knossos-rift/map.json",
     "tags": ["floating-islands", "low-g", "portals"]},
    {"id": "classic-ossett-ridge", "name": "Classic Ossett Ridge", "theme": "desert-canyon", "difficulty": "medium",
     "thumb": "maps/classic-ossett-ridge/thumb.webp", "config": "maps/classic-ossett-ridge/map.json",
     "tags": ["open-sky", "bridges", "retro"]}
  ]
}
with open(os.path.join(ROOT, "manifest.json"), "w") as f: json.dump(manifest, f, indent=2, ensure_ascii=False)
print("manifest.json")
