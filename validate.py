#!/usr/bin/env python3
"""Validate cevo-furst-worm-maps (additive: 6 original spec maps + 8 studio stages).

Original spec-6 maps use the layers schema (terrain + backgrounds[] in WebP
1920x1080, bedrock where present). Studio-8 maps use the files schema
(terrain/bgSky/bgMid/thumb, studio PNG backgrounds 1376x768 as measured).
Both rosters are validated; nothing is gutted. Terrain is always
1920x1080 RGBA with the 1011-1020 band open above the hazard waterY.
"""
import json, os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.abspath(__file__))
errs = []
def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond: errs.append(msg)

man = json.load(open(os.path.join(ROOT, "manifest.json")))
check(man["schemaVersion"] == "1.0.0", "manifest schemaVersion 1.0.0")
check(len(man["maps"]) == 14, f"manifest has 14 maps (6 original + 8 studio) ({len(man['maps'])})")
check(set(man["rosters"]["spec-6-original"]) == {
    "obsidian-ridge", "crystal-cavern-yosemiti", "tostoffice-sorting-bay",
    "osgood-49th-canyon", "knossos-rift", "classic-ossett-ridge"},
    "original 6-map roster intact")
check(len(man["rosters"]["studio-8"]) == 8, "studio-8 roster has 8 stages")
for e in man["maps"]:
    mid = e["id"]
    mdir = os.path.join(ROOT, "maps", mid)
    check(os.path.isdir(mdir), f"{mid}: folder exists")
    cfg = json.load(open(os.path.join(mdir, "map.json")))
    check(cfg["id"] == mid, f"{mid}: map.json id matches manifest")
    check("backgroundOptions" in cfg, f"{mid}: backgroundOptions present (swap capacity)")
    terr = Image.open(os.path.join(mdir, "terrain.png"))
    check(terr.size == (1920, 1080) and terr.mode == "RGBA", f"{mid}: terrain 1920x1080 RGBA ({terr.size} {terr.mode})")
    band = terr.crop((0, 1011, 1920, 1020)).getdata()
    check(all(p[3] == 0 for p in band), f"{mid}: 1011-1020 band open above hazard waterY")
    thumb = Image.open(os.path.join(mdir, "thumb.webp"))
    check(thumb.size == (480, 270), f"{mid}: thumb 480x270 ({thumb.size})")
    if "layers" in cfg:
        for bg in cfg["layers"]["backgrounds"]:
            im = Image.open(os.path.join(mdir, bg["src"]))
            check(im.size == (1920, 1080), f"{mid}: {bg['src']} 1920x1080 ({im.size})")
    elif "files" in cfg:
        for bg in ("bg-sky.png", "bg-mid.png"):
            im = Image.open(os.path.join(mdir, bg))
            check(im.size == (1376, 768), f"{mid}: {bg} 1376x768 studio art ({im.size})")
    else:
        check(False, f"{mid}: has layers or files schema")
print("\n" + ("ALL CHECKS PASSED" if not errs else f"{len(errs)} FAILURES"))
sys.exit(1 if errs else 0)
