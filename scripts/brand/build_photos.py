#!/usr/bin/env python3
"""Make the two web sizes of every photo the site uses (needs `pip install pillow`).

Reads public/images/v2 and public/images/snapshots, writes public/images/p/<name>-{640,1200}.webp.
public/images/real is left out on purpose: the old logo and invented brands are painted into those scenes.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2] / "public/images"
OUT = ROOT / "p"
# Keep this list in step with PHOTOS in lib/photos.ts.
NAMES = """
IMG-A03 IMG-B02 IMG-B03 IMG-B04 IMG-B05 IMG-B06 IMG-B07 IMG-B08 IMG-B11 IMG-BL01 IMG-BL02 IMG-BL03 IMG-BL04 IMG-BL05 IMG-BL06 IMG-BL07
IMG-H01 IMG-H02 IMG-H03 IMG-H04 IMG-H05 IMG-I-CLI-1 IMG-I-CLI-2 IMG-I-EDU-1 IMG-I-EXP-2 IMG-I-MFG-1 IMG-I-RE-1 IMG-I-RES-1 IMG-I-RET-2
IMG-N01 IMG-P02 IMG-P03 IMG-R03 IMG-R04 IMG-R05 blog contact market-counter market-textile market-spice
""".split()


def main():
    OUT.mkdir(exist_ok=True)
    total = 0
    for name in NAMES:
        src = next(p for p in (ROOT / "v2" / f"{name}.webp", ROOT / "snapshots" / f"{name}.webp") if p.exists())
        im = Image.open(src).convert("RGB")
        for w in (640, 1200):
            out = OUT / f"{name}-{w}.webp"
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out, "WEBP", quality=70, method=6)
            total += out.stat().st_size
    print(f"{len(NAMES)} photos, {total / 1e6:.1f} MB in two sizes")


if __name__ == "__main__":
    main()
