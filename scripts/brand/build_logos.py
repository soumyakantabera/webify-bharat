#!/usr/bin/env python3
"""Generate the Webify Bharat logo files (needs `pip install fonttools brotli`).

The mark is a W hanging from a top bar, the way Devanagari letters hang from
their headline, with one vermilion square. Text is outlined from Archivo 600.
Writes: public/images/logo/wb-mark.svg, public/brand/logo/*.svg, app/icon.svg,
public/favicon.svg, public/logo.svg, scripts/brand/{maskable,apple}.svg and
the static OG fonts in assets/og/.
"""
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
INK, WHITE, SIGNAL = "#0E1628", "#FFFFFF", "#E2B04A"

font = instantiateVariableFont(TTFont(ROOT / "app/fonts/archivo.woff2"), {"wght": 600})
glyphs, cmap, upm = font.getGlyphSet(), font.getBestCmap(), font["head"].unitsPerEm


def text(t, size, x, baseline, tracking=-0.03):
    s, d = size / upm, []
    for ch in t:
        g = glyphs[cmap[ord(ch)]]
        pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        g.draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
        d.append(pen.getCommands())
        x += g.width * s + tracking * size
    return "".join(d), x - tracking * size


def mark(colour, accent=SIGNAL, simple=False):
    """56 × 44 units. `simple` drops the square and opens the strokes for tiny sizes."""
    w = 7 if simple else 8
    bar = 56 if simple else 44
    square = "" if simple else f'<path d="M48 0H56V8H48Z" fill="{accent}"/>'
    last = "M48 4V28" if simple else "M48 16V28"
    return (
        f'<g fill="none" stroke="{colour}" stroke-width="{w}"><path d="M0 4H{bar}"/>'
        f'<path d="M8 4V28A12 12 0 0 0 28 37.5A12 12 0 0 0 48 28"/><path d="{last}"/><path d="M28 4V40"/></g>{square}'
    )


def svg(w, h, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" width="{w:g}" height="{h:g}" '
        f'role="img" aria-label="Webify Bharat">{body}</svg>\n'
    )


def horizontal(c, accent=SIGNAL, bg=None):
    d, end = text("Webify Bharat", 50, 78, 40)
    w, pad = round(end) + 1, 20 if bg else 0
    body = f'<g transform="translate({pad} {pad + 2})">{mark(c, accent)}<path d="{d}" fill="{c}"/></g>'
    rect = f'<rect width="100%" height="100%" fill="{bg}"/>' if bg else ""
    return svg(w + 2 * pad, 54 + 2 * pad, rect + body)


def stacked(c):
    d, end = text("Webify Bharat", 34, 0, 106)
    w = round(end) + 1
    return svg(w, 118, f'<g transform="translate({(w - 84) / 2:g} 0) scale(1.5)">{mark(c)}</g><path d="{d}" fill="{c}"/>')


def tile(size, scale, radius=0, simple=False):
    x, y = (size - 56 * scale) / 2, (size - 42 * scale) / 2
    return svg(size, size, f'<rect width="{size}" height="{size}" rx="{radius}" fill="{INK}"/><g transform="translate({x:g} {y:g}) scale({scale})">{mark(WHITE, simple=simple)}</g>')


def main():
    out = ROOT / "public/brand/logo"
    files = {
        out / "webify-bharat-horizontal.svg": horizontal(INK),
        out / "webify-bharat-stacked.svg": stacked(INK),
        out / "webify-bharat-mark.svg": svg(56, 44, mark(INK)),
        out / "webify-bharat-mono-ink.svg": horizontal(INK, INK),
        out / "webify-bharat-mono-white.svg": horizontal(WHITE, WHITE),
        out / "webify-bharat-on-gradient.svg": horizontal(WHITE, SIGNAL, INK),
        ROOT / "public/images/logo/wb-mark.svg": svg(56, 44, mark(INK)),
        ROOT / "public/logo.svg": horizontal(INK),
        ROOT / "app/icon.svg": tile(300, 4, 54),
        ROOT / "public/favicon.svg": tile(300, 4, 54),
        ROOT / "scripts/brand/favicon-small.svg": tile(300, 4.6, 48, simple=True),
        ROOT / "scripts/brand/maskable.svg": tile(512, 5),
        ROOT / "scripts/brand/apple.svg": tile(300, 3.6),
    }
    for path, content in files.items():
        path.write_text(content)
        print("wrote", path.relative_to(ROOT))
    og = ROOT / "assets/og"
    font.flavor = None
    font.save(og / "archivo-600.ttf")
    plex = TTFont(ROOT / "app/fonts/plex-500.woff2")
    plex.flavor = None
    plex.save(og / "plex-500.ttf")


if __name__ == "__main__":
    main()
