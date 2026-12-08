#!/usr/bin/env python3
"""Cut worms out of crawl sheets: transparent background, no capsule/bubble.

Hybrid segmentation per panel:
 1. GrabCut seeded by the pink worm body (clean body mask).
 2. rembg (isnet) foreground, minus sky/sand-coloured background,
    which retains hair/hats/helmets/droid gear GrabCut drops.
Union, keep pink-touching components, fill enclosed gear interiors.
Writes *-cutout.webp (RGBA) next to the *-clean.webp sheets.
Requires: pillow, numpy, scipy, opencv-python-headless, rembg.
"""
from PIL import Image
import numpy as np, os, sys, cv2
from scipy import ndimage
from rembg import remove, new_session

D = '/home/hatch/workspace/cevo-furst-worm-maps/bridge/backups/game-assets'
SESSION = new_session('isnet-general-use')

def pink_mask(a):
    return (a[:, :, 0] > 150) & (a[:, :, 0] - a[:, :, 1] > 50) & (a[:, :, 2] - a[:, :, 1] > -25)

def grabcut_fg(panel_rgb):
    h, w = panel_rgb.shape[:2]
    small = np.asarray(Image.fromarray(panel_rgb).resize((w // 2, h // 2))).astype(int)
    sh, sw = small.shape[:2]
    pink = pink_mask(small)
    mask = np.full((sh, sw), cv2.GC_PR_BGD, np.uint8)
    mask[ndimage.binary_dilation(pink, iterations=18)] = cv2.GC_PR_FGD
    mask[ndimage.binary_erosion(pink, iterations=2)] = cv2.GC_FGD
    mask[:4, :] = mask[-4:, :] = mask[:, :4] = mask[:, -4:] = cv2.GC_BGD
    sky = (small[:, :, 2] > 140) & (small[:, :, 2] - small[:, :, 0] > 15)
    mask[sky] = cv2.GC_BGD
    bgd = np.zeros((1, 65), np.float64); fgd = np.zeros((1, 65), np.float64)
    cv2.grabCut(small[:, :, ::-1].astype(np.uint8).copy(), mask, None, bgd, fgd, 5, cv2.GC_INIT_WITH_MASK)
    fg = (mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD)
    return np.asarray(Image.fromarray((fg * 255).astype(np.uint8)).resize((w, h))) > 127

def cutout_panel(panel):
    a = np.asarray(panel).astype(int)
    pink = pink_mask(a)
    sand = (a[:, :, 0] > 165) & (a[:, :, 1] > 125) & ((a[:, :, 0] - a[:, :, 1]) > 8) & \
           ((a[:, :, 0] - a[:, :, 1]) < 68) & ((a[:, :, 1] - a[:, :, 2]) > 18) & ((a[:, :, 0] - a[:, :, 2]) < 115)
    sky = (a[:, :, 2] - a[:, :, 0] > 12) & (a[:, :, 2] > 130)
    rem = np.asarray(remove(panel, session=SESSION))
    fg = grabcut_fg(np.asarray(panel)) | ((rem[:, :, 3] > 120) & ~sand & ~sky)
    # Drop sky/sand-coloured regions that touch the panel border (dunes/sky),
    # keep enclosed sand-coloured gear (hair, straw hat) interiors.
    lab, n = ndimage.label(sand | sky)
    remove_bg = np.zeros_like(fg)
    for j in range(1, n + 1):
        comp = lab == j
        if comp[0, :].any() or comp[-1, :].any() or comp[:, 0].any() or comp[:, -1].any() or comp.sum() > 25000:
            remove_bg |= comp
    fg &= ~remove_bg
    fg |= pink
    lab, n = ndimage.label(fg)
    keep = np.zeros_like(fg)
    for j in range(1, n + 1):
        comp = lab == j
        if (comp & pink).sum() > 80:
            keep |= comp
    filled = ndimage.binary_fill_holes(keep)
    lab, n = ndimage.label(filled & ~keep)
    for j in range(1, n + 1):
        comp = lab == j
        if comp.sum() < 45000:
            keep |= comp
    alpha = ndimage.gaussian_filter(keep.astype(np.float32) * 255, 0.7)
    rgba = np.dstack([a.astype(np.uint8), alpha.astype(np.uint8)])
    return Image.fromarray(rgba, 'RGBA'), keep.mean()

def cutout_sheet(src_name, out_name, panels):
    im = Image.open(os.path.join(D, src_name)).convert('RGB')
    W, H = im.size
    pw = W // panels
    out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for i in range(panels):
        cut, frac = cutout_panel(im.crop((i * pw, 0, (i + 1) * pw, H)))
        out.paste(cut, (i * pw, 0))
        print(f'  {out_name} panel {i}: foreground {frac:.1%}', flush=True)
    out.save(os.path.join(D, out_name), 'WEBP', quality=90)
    print(f'{out_name}: {out.size}')

if __name__ == '__main__':
    jobs = [(f'crawl-{n}-clean.webp', f'crawl-{n}-cutout.webp', 4)
            for n in ['slim', 'raiden', 'blahwanda', 'max-painery', 'i2-d2', 'soldier-a', 'soldier-b']]
    jobs.append(('media-generation-moadib-mouse-crawl-0-78770cf3-9286-4bb7-ab7c-a8da0d67014b.webp',
                 'crawl-mouse-cutout.webp', 2))
    wanted = sys.argv[1:]
    for src, dst, panels in jobs:
        if not wanted or dst in wanted:
            cutout_sheet(src, dst, panels)
