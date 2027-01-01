"""Build the off-site brand kit into public/brand/kit/.

Plain SVG with all text outlined (Archivo / IBM Plex Sans), so it prints the
same without the fonts installed. Business details come from lib/site.ts;
placeholders ([[...]]) are left out. Flat colour only, no gradients.

    python3 scripts/brand/build_kit.py      (needs: pip install fonttools brotli uharfbuzz)
    node scripts/brand/rasterize_kit.mjs
"""
import re

from build_logos import ARCHIVO, BLUE, DARK, INK, LIGHT, MARK_H, MARK_W, NAVY, OCHRE, PERIWINKLE, ROOT, WHITE, Face, horizontal, mark, n

OUT = ROOT / "public/brand/kit"
OUT.mkdir(parents=True, exist_ok=True)
GREY, RULE = "#46536A", "#D3DAE6"
P4, P6 = Face("app/fonts/plex-400.woff2"), Face("app/fonts/plex-600.woff2")
site = (ROOT / "lib/site.ts").read_text()


def field(name):
    m = re.search(rf'{name}: "([^"]*)"', site)
    return None if not m or "[[" in m[1] or not m[1].strip() else m[1]


EMAIL, WA, LEGAL, ADDRESS, GSTIN, UDYAM = map(field, ("email", "whatsappDisplay", "legalName", "address", "gstin", "udyam"))
WA_FMT = f"+91 {WA[:5]} {WA[5:]}" if WA else None
WEB = "soumyakantabera.github.io/webify-bharat"
LINE = ["Stop renting your", "own customers."]
SUB = "Websites, orders, payments and records in one system."


def text(face, s, size, x, y, fill, anchor="start", tracking=0.0):
    w = face.text(s, size, 0, 0, tracking)[1]
    x -= {"start": 0, "middle": w / 2, "end": w}[anchor]
    return f'<path fill="{fill}" d="{face.text(s, size, x, y, tracking)[0]}"/>'


def head(s, size, x, y, fill, anchor="start"):
    return text(ARCHIVO, s, size, x, y, fill, anchor, -0.025)


def logo(x, y, h, dark=False, anchor="start"):
    """Logo with its mark h high and the mark's top-left at (x, y)."""
    w, _, body = horizontal(mark(DARK if dark else LIGHT), WHITE if dark else INK)
    s = h / MARK_H
    x -= {"start": 0, "middle": w * s / 2, "end": w * s}[anchor]
    return f'<g transform="translate({n(x)} {n(y)}) scale({n(s)})">{body}</g>'


def big(x, y, h, colours):
    return f'<g transform="translate({n(x)} {n(y)}) scale({n(h / MARK_H)})">{mark(colours)}</g>'


def rect(x, y, w, h, fill):
    return f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" fill="{fill}"/>'


files = {}


def save(name, w, h, body, label, mm=False):
    u = "mm" if mm else ""
    files[name] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" width="{n(w)}{u}" height="{n(h)}{u}" role="img" aria-label="{label}">{body}</svg>\n'


def contact(x, y, size, fill, anchor="start", gap=1.6):
    rows = [v for v in (WA_FMT and f"WhatsApp {WA_FMT}", EMAIL, WEB) if v]
    return "".join(text(P4, v, size, x, y + i * size * gap, fill, anchor) for i, v in enumerate(rows))


# Profile picture: the mark sits inside the circle WhatsApp crops to.
save("whatsapp-profile-640.svg", 640, 640, rect(0, 0, 640, 640, NAVY) + big((640 - 352) / 2, (640 - 256) / 2, 256, DARK), "Webify Bharat profile picture")

b = rect(0, 0, 1080, 1080, NAVY) + logo(84, 84, 72, True)
b += "".join(head(s, 112, 84, 400 + i * 116, WHITE) for i, s in enumerate(LINE)) + text(P4, SUB, 34, 84, 596, PERIWINKLE)
b += text(P6, "Free first chat. We reply in a few hours.", 30, 84, 996, WHITE)
save("whatsapp-catalogue-cover-1080.svg", 1080, 1080, b, "Webify Bharat catalogue cover")

b = rect(0, 0, 1024, 576, NAVY) + logo(72, 72, 54, True)
b += "".join(head(s, 68, 72, 300 + i * 72, WHITE) for i, s in enumerate(LINE)) + text(P4, SUB, 24, 72, 424, PERIWINKLE)
save("google-business-cover-1024x576.svg", 1024, 576, b, "Webify Bharat Google Business cover")

b = rect(0, 0, 1584, 396, NAVY)
b += head(" ".join(LINE), 54, 420, 176, WHITE) + text(P4, SUB, 26, 420, 226, PERIWINKLE) + logo(420, 282, 40, True)
save("linkedin-banner-1584x396.svg", 1584, 396, b, "Webify Bharat LinkedIn banner")

b = rect(0, 0, 1080, 1080, WHITE) + rect(0, 700, 1080, 380, NAVY) + big(84, 96, 300, LIGHT)
b += "".join(head(s, 92, 84, 530 + i * 98, INK) for i, s in enumerate(LINE)) + text(P4, SUB, 32, 84, 800, WHITE) + logo(84, 930, 60, True)
save("social-square-1080.svg", 1080, 1080, b, "Webify Bharat social post")

b = rect(0, 0, 90, 50, NAVY) + logo(8, 20.5, 9, True)
save("business-card-front-90x50mm.svg", 90, 50, b, "Webify Bharat business card, front", True)
b = rect(0, 0, 90, 50, WHITE) + big(8, 7, 7, LIGHT) + head("Your name", 4.4, 8, 24, INK) + text(P4, "Role", 2.8, 8, 28.4, GREY) + contact(8, 35.4, 2.6, INK, gap=1.65)
save("business-card-back-90x50mm.svg", 90, 50, b, "Webify Bharat business card, back", True)

foot = ", ".join(p for p in (LEGAL, ADDRESS, GSTIN and f"GSTIN {GSTIN}", UDYAM and f"Udyam {UDYAM}") if p)
b = rect(0, 0, 210, 297, WHITE) + logo(20, 18, 10) + contact(190, 20.6, 2.8, GREY, "end") + rect(20, 36, 170, 0.25, RULE)
b += rect(20, 279, 170, 0.25, RULE) + text(P4, foot, 2.6, 20, 285, GREY)
save("letterhead-a4.svg", 210, 297, b, "Webify Bharat letterhead", True)

b = rect(0, 0, 210, 297, NAVY) + logo(20, 22, 12, True)
b += head("Proposal and", 19, 20, 96, WHITE) + head("written scope", 19, 20, 116, WHITE)
for i, s in enumerate(("Prepared for", "Date", "Prepared by")):
    b += text(P6, s, 3.4, 20, 152 + i * 20, PERIWINKLE) + rect(20, 161 + i * 20, 96, 0.3, WHITE)
b += contact(20, 270, 3, WHITE)
save("proposal-cover-a4.svg", 210, 297, b, "Webify Bharat proposal cover", True)

b = rect(0, 0, 210, 48, WHITE) + logo(20, 14, 10) + head("Invoice", 9, 190, 21, INK, "end")
rows = [v for v in (LEGAL, ADDRESS, GSTIN and f"GSTIN {GSTIN}", ", ".join(v for v in (EMAIL, WA_FMT) if v)) if v]
b += "".join(text(P4, v, 2.7, 190, 28 + i * 4.2, GREY, "end") for i, v in enumerate(rows)) + rect(20, 45, 170, 0.5, INK)
save("invoice-header-210x48mm.svg", 210, 48, b, "Webify Bharat invoice header", True)

w = horizontal(mark(LIGHT), INK)[0]
save("email-signature-logo.svg", w * 96 / MARK_H + 2, 140, logo(0, 20, 96), "Webify Bharat")

for name, content in files.items():
    (OUT / name).write_text(content)
    print("wrote", name)

link = f"color:{BLUE};text-decoration:none"
(OUT / "email-signature.html").write_text(f"""<!-- Webify Bharat email signature. Replace YOUR NAME and ROLE, then paste into your mail client's signature settings. -->
<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;color:{INK};font-size:13px;line-height:1.5">
  <tr><td style="padding-bottom:10px"><strong style="font-size:15px">YOUR NAME</strong><br><span style="color:{GREY}">ROLE</span></td></tr>
  <tr><td style="border-top:1px solid {RULE};padding-top:10px">
    <img src="https://{WEB}/brand/kit/email-signature-logo.png" width="150" alt="Webify Bharat" style="display:block;border:0;margin-bottom:8px">
    {f'<a href="https://wa.me/91{WA}" style="{link}">WhatsApp {WA_FMT}</a><br>' if WA else ''}
    {f'<a href="mailto:{EMAIL}" style="{link}">{EMAIL}</a><br>' if EMAIL else ''}
    <a href="https://{WEB}" style="{link}">{WEB}</a>
  </td></tr>
</table>
""")
