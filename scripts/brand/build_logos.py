#!/usr/bin/env python3
"""Generate the Webify Bharat logo files (needs `pip install fonttools brotli uharfbuzz`).

The mark is a folded W on a 66 x 48 grid: four strokes, each 14 wide and
leaning 13 over the full height. The two down strokes sit behind in blue, the
middle stroke rises in navy, and the last one rises in ochre. The one-colour
version cuts a 1.6 gap along each fold so the strokes stay separate.
Text is Archivo 600, shaped with its own kerning and outlined.

Writes public/images/logo/wb-mark.svg, public/brand/logo/*.svg, app/icon.svg,
public/favicon.svg, public/logo.svg, scripts/brand/{maskable,apple,favicon-small}.svg
and the static OG fonts in assets/og/.
"""
import io
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
NAVY, BLUE, OCHRE, INK, WHITE, PERIWINKLE, AMBER = "#0F1C3F", "#1F45C9", "#E2A42E", "#0E1628", "#FFFFFF", "#9DB4FF", "#F0B94A"
LIGHT = (BLUE, NAVY, BLUE, OCHRE)  # on white
DARK = (PERIWINKLE, WHITE, PERIWINKLE, AMBER)  # on navy
MARK_W, MARK_H, STROKE, RUN, GAP = 66, 48, 14, 13, 1.6


def n(v):
    return f"{v:.3f}".rstrip("0").rstrip(".")


class Face:
    def __init__(self, path, wght=None):
        font = TTFont(ROOT / path)
        self.font = instantiateVariableFont(font, {"wght": wght}) if wght else font
        self.font.flavor = None
        buf = io.BytesIO()
        self.font.save(buf)
        self.hb = hb.Font(hb.Face(buf.getvalue()))
        self.glyphs, self.upm, self.order = self.font.getGlyphSet(), self.font["head"].unitsPerEm, self.font.getGlyphOrder()
        self.cap = self.font["OS/2"].sCapHeight / self.upm

    def text(self, t, size, x=0.0, baseline=0.0, tracking=-0.02):
        """Outline a line of text. Returns (path data, end x)."""
        b = hb.Buffer()
        b.add_str(t)
        b.guess_segment_properties()
        hb.shape(self.hb, b, {"kern": True, "liga": False})
        s, d = size / self.upm, []
        for info, pos in zip(b.glyph_infos, b.glyph_positions):
            pen = SVGPathPen(self.glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
            self.glyphs[self.order[info.codepoint]].draw(TransformPen(pen, (s, 0, 0, -s, x + pos.x_offset * s, baseline)))
            d.append(pen.getCommands())
            x += pos.x_advance * s + tracking * size
        return "".join(d), x - tracking * size


ARCHIVO = Face("app/fonts/archivo.woff2", 600)


def poly(points, fill):
    return f'<path fill="{fill}" d="M{"L".join(f"{n(x)} {n(y)}" for x, y in points)}Z"/>'


def mark(colours):
    """Full-colour mark, 66 x 48."""
    w, r, h = STROKE, RUN, MARK_H
    down = lambda i: [(r * i, 0), (r * i + w, 0), (r * i + r + w, h), (r * i + r, h)]
    up = lambda i: [(r * i, h), (r * i + w, h), (r * i + r + w, 0), (r * i + r, 0)]
    return "".join(poly(p, c) for p, c in [(down(0), colours[0]), (down(2), colours[2]), (up(1), colours[1]), (up(3), colours[3])])


def mark_mono(colour):
    """One colour. The down strokes are cut back from the folds, so nothing relies on a second colour."""
    w, r, h, k, g = STROKE, RUN, MARK_H, RUN / MARK_H, GAP
    left = lambda i, y: r * i + (h - y) * k  # left edge of an up stroke at height y
    meet = lambda x0, x1: h * (x1 - x0) / (2 * r)  # where a falling edge from x0 meets a rising edge that is at x1 when y = 0
    a_top = left(1, 0) - g  # cut line beside stroke 1, left side
    y1, y2 = meet(w, a_top), meet(0, a_top)
    first = [(0, 0), (w, 0), (w + y1 * k, y1), (y2 * k, y2)]
    b_right, c_left = left(1, 0) + w + g, left(3, 0) - g
    x0 = 2 * r
    ya, yb = meet(x0, b_right), meet(x0 + w, c_left)
    yt, ye = meet(x0 + w, b_right), meet(x0, c_left)
    third = [(x0 + w + max(yt, 0) * k, max(yt, 0)), (x0 + w + yb * k, yb), (x0 + ye * k, ye), (x0 + ya * k, ya)]
    up = lambda i: [(r * i, h), (r * i + w, h), (r * i + r + w, 0), (r * i + r, 0)]
    return "".join(poly(p, colour) for p in (first, third, up(1), up(3)))


def svg(w, h, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" width="{n(w)}" height="{n(h)}" '
        f'role="img" aria-label="Webify Bharat">{body}</svg>\n'
    )


def horizontal(m, ink):
    """(width, height, body). Capitals are two thirds of the mark's height and centred on it."""
    size = MARK_H * 0.66 / ARCHIVO.cap
    d, end = ARCHIVO.text("Webify Bharat", size, MARK_W + 17, MARK_H * 0.83)
    drop = size * 0.22 - MARK_H * 0.17
    return end, MARK_H + max(0, drop), f'{m}<path d="{d}" fill="{ink}"/>'


def stacked(m, ink):
    size = 34
    d, end = ARCHIVO.text("Webify Bharat", size, 0, 110)
    return end, 118, f'<g transform="translate({n((end - MARK_W * 1.5) / 2)} 0) scale(1.5)">{m}</g><path d="{d}" fill="{ink}"/>'


def on_ground(w, h, body, pad, fill):
    return svg(w + 2 * pad, h + 2 * pad, f'<rect width="100%" height="100%" fill="{fill}"/><g transform="translate({pad} {pad})">{body}</g>')


def tile(size, mark_width, radius=0):
    s = mark_width / MARK_W
    x, y = (size - mark_width) / 2, (size - MARK_H * s) / 2
    return svg(size, size, f'<rect width="{size}" height="{size}" rx="{radius}" fill="{NAVY}"/><g transform="translate({n(x)} {n(y)}) scale({n(s)})">{mark(DARK)}</g>')


def main():
    out = ROOT / "public/brand/logo"
    files = {
        out / "webify-bharat-horizontal.svg": svg(*horizontal(mark(LIGHT), INK)),
        out / "webify-bharat-stacked.svg": svg(*stacked(mark(LIGHT), INK)),
        out / "webify-bharat-mark.svg": svg(MARK_W, MARK_H, mark(LIGHT)),
        out / "webify-bharat-mono-ink.svg": svg(*horizontal(mark_mono(INK), INK)),
        out / "webify-bharat-mono-white.svg": svg(*horizontal(mark_mono(WHITE), WHITE)),
        out / "webify-bharat-on-navy.svg": svg(*horizontal(mark(DARK), WHITE)),
        ROOT / "public/images/logo/wb-mark.svg": svg(MARK_W, MARK_H, mark(LIGHT)),
        ROOT / "public/logo.svg": svg(*horizontal(mark(LIGHT), INK)),
        ROOT / "app/icon.svg": tile(300, 196, 62),
        ROOT / "public/favicon.svg": tile(300, 196, 62),
        ROOT / "scripts/brand/favicon-small.svg": tile(300, 252, 48),
        ROOT / "scripts/brand/maskable.svg": tile(512, 280),
        ROOT / "scripts/brand/apple.svg": tile(300, 188),
    }
    for path, content in files.items():
        path.write_text(content)
        print("wrote", path.relative_to(ROOT))
    og = ROOT / "assets/og"
    ARCHIVO.font.save(og / "archivo-600.ttf")
    Face("app/fonts/plex-500.woff2").font.save(og / "plex-500.ttf")


if __name__ == "__main__":
    main()
