#!/usr/bin/env python3
"""Generate cevo-furst-worm-maps assets procedurally.
Terrain: 1920x1080 RGBA, hard alpha (255 solid / 0 air), textured solid rock,
bottom 60-80px open for hazard, >=56px headroom in tunnels.
Backgrounds: 1920x1080 WebP. Thumbs: 480x270 WebP composites.
"""
import json, math, os, random
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))
W, H = 1920, 1080
random.seed(49)

def noise_texture(img, solid_color, speck_colors, density=0.06):
    d = ImageDraw.Draw(img)
    px = img.load()
    for _ in range(int(W*H*density)):
        x = random.randrange(W); y = random.randrange(H)
        if px[x, y][3] >= 128:
            c = random.choice(speck_colors)
            px[x, y] = c
    return img

def save_terrain(path, draw_fn, base, specks):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(img), base)
    noise_texture(img, base, specks)
    img.save(path, optimize=True)
    print(path, img.size, os.path.getsize(path)//1024, "KB")

def ridge(draw, base):
    # two peaks + valley floor, bottom 70px open
    pts = [(0,1080),(0,700),(180,620),(420,480),(640,560),(820,430),(1020,520),
           (1220,380),(1440,540),(1680,470),(1920,620),(1920,1080)]
    draw.polygon(pts, fill=base)
    # valley floor band
    draw.rectangle([0, 940, 1920, 1010], fill=base)

def cavern(draw, base):
    # enclosed cavern: ceiling + floor + side walls, tunnel headroom >=80px
    draw.rectangle([0, 0, 1920, 150], fill=base)
    draw.rectangle([0, 900, 1920, 1010], fill=base)
    draw.rectangle([0, 0, 90, 1080], fill=base)
    draw.rectangle([1830, 0, 1920, 1080], fill=base)
    # stalactites (hanging, leave 80px+ clearance below tips at y~230)
    for x, w, l in [(250,90,90),(480,70,70),(760,110,110),(1050,80,80),(1330,100,95),(1620,75,75)]:
        draw.polygon([(x-w//2,150),(x+w//2,150),(x,150+l)], fill=base)
    # stalagmites
    for x, w, l in [(350,80,80),(700,90,95),(1150,75,70),(1500,90,85)]:
        draw.polygon([(x-w//2,900),(x+w//2,900),(x,900-l)], fill=base)
    # mid rock shelf (tunnel roof above it, floor below, headroom ~120px)
    draw.rectangle([560, 560, 1360, 620], fill=base)

def sorting_bay(draw, base):
    # multi-deck catwalks: 3 decks, each 24px thick, >=120px headroom between
    draw.rectangle([0, 900, 1920, 1010], fill=base)
    for y, x0, x1 in [(300, 120, 900), (520, 1020, 1800), (700, 200, 1100)]:
        draw.rectangle([x0, y, x1, y+24], fill=base)
        # support pillars
        draw.rectangle([x0+20, y+24, x0+44, y+120], fill=base)
    # side walls / girders
    draw.rectangle([0, 0, 60, 1080], fill=base)
    draw.rectangle([1860, 0, 1920, 1080], fill=base)

def canyon(draw, base):
    # left + right canyon walls, open center wind corridor, floor
    draw.polygon([(0,0),(620,0),(560,1010),(0,1010)], fill=base)
    draw.polygon([(1300,0),(1920,0),(1920,1010),(1360,1010)], fill=base)
    draw.rectangle([0, 940, 1920, 1010], fill=base)

def rift(draw, base):
    # floating islands, low-g
    for (x0,y0,x1,y1) in [(80,760,620,1010),(700,420,1220,560),(1300,700,1840,1010),(300,300,700,400)]:
        draw.rounded_rectangle([x0,y0,x1,y1], radius=40, fill=base)
    draw.rectangle([0, 940, 1920, 1010], fill=base)

def ossett(draw, base):
    # open ridge + stone arch bridge across a gap
    draw.polygon([(0,1080),(0,760),(500,640),(900,700),(1920,760),(1920,1080)], fill=base)
    # arch bridge deck
    draw.arc([700, 560, 1220, 900], start=180, end=360, fill=base, width=28)
    draw.rectangle([700, 700, 760, 1010], fill=base)
    draw.rectangle([1160, 700, 1220, 1010], fill=base)
    # destructible sign post
    draw.rectangle([1500, 560, 1520, 720], fill=base)
    draw.rectangle([1420, 520, 1600, 560], fill=base)

TERRAINS = {
    "obsidian-ridge": (ridge, (16, 18, 28, 255), [(0,240,255,255),(255,200,60,255),(40,50,70,255)]),
    "crystal-cavern-yosemiti": (cavern, (38, 12, 52, 255), [(0,240,255,255),(176,38,255,255),(20,120,80,255)]),
    "tostoffice-sorting-bay": (sorting_bay, (42, 44, 52, 255), [(255,200,60,255),(0,240,255,255),(90,95,105,255)]),
    "osgood-49th-canyon": (canyon, (74, 44, 28, 255), [(255,200,60,255),(200,120,60,255),(120,70,40,255)]),
    "knossos-rift": (rift, (24, 16, 48, 255), [(0,240,255,255),(176,38,255,255),(255,200,60,255)]),
    "classic-ossett-ridge": (ossett, (96, 74, 48, 255), [(255,220,140,255),(60,45,30,255),(180,150,100,255)]),
}

def bg(path, top, bottom, accent, label):
    img = Image.new("RGB", (W, H), top)
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        c = tuple(int(top[i] + (bottom[i]-top[i])*t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c)
    # distant silhouettes
    for i in range(14):
        x = i*140 + random.randrange(-30, 30)
        hgt = random.randrange(80, 260)
        d.rectangle([x, H-hgt-220, x+90, H-220], fill=accent)
    img.save(path, "WEBP", quality=85)
    print(path, os.path.getsize(path)//1024, "KB")

def thumb(map_dir, terrain_path, bg_path):
    bgimg = Image.open(bg_path).convert("RGBA")
    terr = Image.open(terrain_path).convert("RGBA")
    comp = Image.alpha_composite(bgimg, terr)
    comp = comp.resize((480, 270), Image.LANCZOS)
    out = os.path.join(map_dir, "thumb.webp")
    comp.convert("RGB").save(out, "WEBP", quality=80)
    print(out, os.path.getsize(out)//1024, "KB")

def bedrock(path, kind):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if kind == "cavern":
        d.rectangle([0, 0, 1920, 60], fill=(200, 200, 210, 255))
        d.rectangle([0, 0, 40, 1080], fill=(200, 200, 210, 255))
        d.rectangle([1880, 0, 1920, 1080], fill=(200, 200, 210, 255))
    else:  # obsidian: steel girders at base
        d.rectangle([0, 980, 1920, 1010], fill=(180, 190, 200, 255))
    img.save(path, optimize=True)
    print(path, os.path.getsize(path)//1024, "KB")

BGS = {
    "obsidian-ridge": ((8, 10, 20), (20, 40, 70), (0, 60, 90)),
    "crystal-cavern-yosemiti": ((10, 4, 26), (40, 10, 60), (20, 40, 30)),
    "tostoffice-sorting-bay": ((16, 18, 26), (50, 55, 70), (30, 35, 45)),
    "osgood-49th-canyon": ((30, 16, 10), (90, 50, 25), (60, 30, 15)),
    "knossos-rift": ((6, 8, 24), (30, 16, 60), (10, 20, 50)),
    "classic-ossett-ridge": ((40, 28, 16), (120, 85, 45), (70, 50, 25)),
}

for mid, (fn, base, specks) in TERRAINS.items():
    mdir = os.path.join(ROOT, "maps", mid)
    os.makedirs(mdir, exist_ok=True)
    save_terrain(os.path.join(mdir, "terrain.png"), fn, base, specks)
    top, bot, acc = BGS[mid]
    bg(os.path.join(mdir, "bg-sky.webp"), top, bot, acc, mid)
    # mid layer: translucent crystal/rooftop silhouettes
    midimg = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(midimg)
    for i in range(10):
        x = i*200 + 40
        d.polygon([(x, 1080), (x+60, 700), (x+120, 1080)], fill=acc+(140,))
    midimg.save(os.path.join(mdir, "bg-mid.webp"), "WEBP", quality=85)
    thumb(mdir, os.path.join(mdir, "terrain.png"), os.path.join(mdir, "bg-sky.webp"))

bedrock(os.path.join(ROOT, "maps", "obsidian-ridge", "bedrock.png"), "obsidian")
bedrock(os.path.join(ROOT, "maps", "crystal-cavern-yosemiti", "bedrock.png"), "cavern")

# shared tiles
os.makedirs(os.path.join(ROOT, "shared"), exist_ok=True)
for name, col in [("scorch-rim-noise.png", (20, 8, 12)), ("water-surface-tile.png", (30, 10, 70))]:
    im = Image.new("RGBA", (256, 256), col+(255,))
    dd = ImageDraw.Draw(im)
    for _ in range(800):
        dd.point((random.randrange(256), random.randrange(256)), fill=(random.randrange(255), random.randrange(255), random.randrange(255), 255))
    im.save(os.path.join(ROOT, "shared", name), optimize=True)
# duck sprite: simple gold duck silhouette 128x128
duck = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
dd = ImageDraw.Draw(duck)
dd.ellipse([20, 60, 100, 110], fill=(255, 200, 60, 255))
dd.ellipse([70, 25, 110, 65], fill=(255, 200, 60, 255))
dd.polygon([(105, 45), (125, 52), (105, 60)], fill=(255, 140, 0, 255))
dd.ellipse([88, 38, 96, 46], fill=(0, 0, 0, 255))
duck.save(os.path.join(ROOT, "shared", "duck-sprite.png"), optimize=True)
print("done")
