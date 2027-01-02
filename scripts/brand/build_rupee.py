#!/usr/bin/env python3
"""Draw a rupee sign that matches Sora (needs `pip install fonttools brotli`).

Sora has no U+20B9, so this builds a one-glyph variable companion font with
Sora's cap height, bar thickness and weight range. Writes app/fonts/sora-rupee.woff2.
"""
from pathlib import Path
from tempfile import TemporaryDirectory

from fontTools.designspaceLib import AxisDescriptor, DesignSpaceDocument, SourceDescriptor
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.varLib import build

OUT = Path(__file__).resolve().parents[2] / "app/fonts/sora-rupee.woff2"
CAP = 730
K = 0.5523  # circle handle length


def glyph(bar, stem, width):
    """Two bars, an R-shaped bowl and a straight leg. Same point structure at every weight."""
    pen = TTGlyphPen(None)
    left, right = 42, width - 42
    low = 262 + (88 - bar) * 0.35  # underside of the bowl
    mid = (CAP + low) / 2

    def box(x0, y0, x1, y1):
        pen.moveTo((x0, y0)); pen.lineTo((x0, y1)); pen.lineTo((x1, y1)); pen.lineTo((x1, y0)); pen.closePath()

    box(left, CAP - bar, right, CAP)
    box(left, mid - bar / 2, right, mid + bar / 2)
    # bowl: half ring from the top bar round to the lower bar
    ro, cx = (CAP - low) / 2, left + (right - left) * 0.42
    rx, ry, ix, iy = ro * 1.02, ro, ro * 1.02 - stem, ro - bar
    q = lambda r: r * 0.4142  # quadratic handles, two per quarter turn
    pen.moveTo((left, low)); pen.lineTo((left, low + bar)); pen.lineTo((cx, low + bar))
    pen.qCurveTo((cx + q(ix), mid - iy), (cx + ix, mid - q(iy)), (cx + ix, mid))
    pen.qCurveTo((cx + ix, mid + q(iy)), (cx + q(ix), mid + iy), (cx, mid + iy))
    pen.lineTo((cx, CAP))
    pen.qCurveTo((cx + q(rx), CAP), (cx + rx, mid + q(ry)), (cx + rx, mid))
    pen.qCurveTo((cx + rx, mid - q(ry)), (cx + q(rx), low), (cx, low))
    pen.closePath()
    # leg
    w = stem * 1.32
    x0, x1, top = left + 8, right - w - 24, low + bar * 0.5
    pen.moveTo((x1, 0)); pen.lineTo((x0, top)); pen.lineTo((x0 + w, top)); pen.lineTo((x1 + w, 0)); pen.closePath()
    return pen.glyph()


def master(path, style, bar, stem, width):
    fb = FontBuilder(1000, isTTF=True)
    order = [".notdef", "uni20B9"]
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap({0x20B9: "uni20B9"})
    empty = TTGlyphPen(None).glyph()
    fb.setupGlyf({".notdef": empty, "uni20B9": glyph(bar, stem, width)})
    fb.setupHorizontalMetrics({".notdef": (500, 0), "uni20B9": (width, 42)})
    fb.setupHorizontalHeader(ascent=970, descent=-290)
    fb.setupNameTable({"familyName": "Sora Rupee", "styleName": style})
    fb.setupOS2(sTypoAscender=970, sTypoDescender=-290, usWinAscent=970, usWinDescent=290, sCapHeight=CAP, sxHeight=534)
    fb.setupPost()
    fb.save(path)


def main():
    with TemporaryDirectory() as tmp:
        doc = DesignSpaceDocument()
        axis = AxisDescriptor()
        axis.tag, axis.name, axis.minimum, axis.default, axis.maximum = "wght", "Weight", 300, 300, 800
        doc.addAxis(axis)
        # bar and stem follow Sora: 88 and 98 at 400, 16 and 22 more for every 100
        for style, w, bar, stem, width in (("Light", 300, 68, 76, 566), ("ExtraBold", 800, 122, 176, 640)):
            path = f"{tmp}/{style}.ttf"
            master(path, style, bar, stem, width)
            s = SourceDescriptor()
            s.path, s.name, s.location = path, style, {"Weight": w}
            s.familyName, s.styleName = "Sora Rupee", style
            doc.addSource(s)
        doc.write(f"{tmp}/r.designspace")
        font, _, _ = build(f"{tmp}/r.designspace")
        font.flavor = "woff2"
        font.save(OUT)
    print("wrote", OUT, OUT.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
