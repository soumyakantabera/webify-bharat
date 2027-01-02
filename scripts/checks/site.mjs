/**
 * Opens every page at desktop and phone width and looks for errors, failed
 * files, sideways scroll, broken links, borders around tiles, and pale text.
 *   npm run build && npm run check            every page
 *   npm run check -- /pricing/ /about/        only these pages
 *   PART=1/3 npm run check                    a third of the pages; run the three parts side by side
 */
import { readdirSync } from "node:fs";
import { fileFor, open, OUT, settle } from "./serve.mjs";

const only = process.argv.slice(2).filter((a) => a.startsWith("/"));
const all = only.length ? only : readdirSync(OUT, { recursive: true }).map((f) => `/${String(f).replaceAll("\\", "/")}`).filter((f) => f.endsWith("/index.html") && !f.startsWith("/_next")).map((f) => f.slice(0, -10)).sort();
const [part, parts] = (process.env.PART ?? "1/1").split("/").map(Number);
const pages = all.filter((_, i) => i % parts === part - 1);
const { browser, url, close } = await open();
const found = { errors: [], failed: [], overflow: [], links: new Set(), borders: new Map(), contrast: [] };
const note = (map, key, page) => map.set(key, [...new Set([...(map.get(key) ?? []), page])]);

/** Every visible piece of text with its colour and place. */
const readTexts = () => {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
  const out = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const e = n.parentElement;
    const text = n.textContent.trim();
    if (!text || e.closest("script,style,.sr-only,.skip-link,[hidden],[aria-hidden=true],svg,button:disabled") || !e.getClientRects().length) continue;
    const s = getComputedStyle(e);
    let o = 1;
    for (let p = e; p; p = p.parentElement) o *= +getComputedStyle(p).opacity;
    if (s.visibility === "hidden" || o < 0.7) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    for (const b of r.getClientRects()) {
      if (b.width < 4 || b.height < 6) continue;
      let cut = false;
      for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") { const q = p.getBoundingClientRect(); if (b.right > q.right + 1 || b.left < q.left - 1 || b.bottom > q.bottom + 1 || b.top < q.top - 1) cut = true; }
      if (!cut) out.push({ text: text.slice(0, 40), x: b.left + scrollX, y: b.top + scrollY, w: b.width, h: b.height, c: rgba(s.color), size: parseFloat(s.fontSize), weight: +s.fontWeight, cls: `${e.tagName.toLowerCase()}.${[...e.classList].join(".")}` });
    }
  }
  return out;
};
/** Compares each text with the lightest and darkest pixels behind it. */
const measure = async ({ shot, texts }) => {
  const img = new Image();
  img.src = `data:image/png;base64,${shot}`;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return texts.flatMap((t) => {
    const x = Math.max(0, Math.round(t.x)), y = Math.max(0, Math.round(t.y + t.h * 0.15)), w = Math.min(Math.round(t.w), c.width - x), h = Math.round(t.h * 0.7);
    if (w < 1 || h < 1 || y + h > c.height) return [];
    const d = ctx.getImageData(x, y, w, h).data;
    const all = [];
    for (let i = 0; i < d.length; i += 12) all.push(lum(d[i], d[i + 1], d[i + 2]));
    all.sort((a, b) => a - b);
    const mid = (w * Math.floor(h / 2) + Math.floor(w / 2)) * 4, a = t.c[3] / 255;
    const f = lum(...[0, 1, 2].map((k) => t.c[k] * a + d[mid + k] * (1 - a)));
    const ratio = Math.min(...[0.03, 0.97].map((q) => { const v = all[Math.floor((all.length - 1) * q)]; return (Math.max(f, v) + 0.05) / (Math.min(f, v) + 0.05); }));
    const need = t.size >= 24 || (t.size >= 18.6 && t.weight >= 600) ? 3 : 4.5;
    return ratio < need ? [`${ratio.toFixed(1)} "${t.text}" ${t.cls} ${Math.round(t.size)}px`] : [];
  });
};

const lab = await browser.newPage();
/* Four browser tabs for each width share the pages, so a full run takes about a minute. */
const TABS = 4;
await Promise.all([1440, 390].flatMap((width) => Array.from({ length: Math.min(TABS, pages.length) }, async (_, tab) => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  let at = "";
  page.on("pageerror", (e) => found.errors.push(`${at} ${e.message}`));
  page.on("console", (m) => m.type() === "error" && found.errors.push(`${at} ${m.text()}`));
  page.on("response", (r) => r.status() >= 400 && found.failed.push(`${at} ${r.status()} ${r.url()}`));
  for (const path of pages.filter((_, i) => i % TABS === tab)) {
    at = `${path} at ${width}`;
    await page.goto(url + path);
    await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
    /* Sections drawn late change height, which moves text between reading its place and taking the picture. */
    await page.addStyleTag({ content: "* { content-visibility: visible !important; }" });
    await settle(page);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) found.overflow.push(`${at} by ${over}px`);
    if (width === 1440) {
      for (const l of await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")))) if (l.startsWith("/") && !fileFor(l)) found.links.add(`${l} on ${path}`);
      /* Left out on purpose: form fields and tick boxes, phone frames, and the ring that marks a free or low slot in a chart. */
      const boxed = await page.evaluate(() => [...document.querySelectorAll("main *")].filter((e) => {
        if (e.closest("svg") || e.matches("input, select, textarea, a, button, .logo-chip *, .logo-badge, .fm-field > div, .sc-phone, .pt-glass, i.slot, i.r-ochre")) return false;
        const c = getComputedStyle(e), r = e.getBoundingClientRect();
        return r.width > 60 && r.height > 30 && (["Top", "Right", "Bottom", "Left"].every((s) => parseFloat(c[`border${s}Width`]) > 0 && !/, 0\)$|transparent/.test(c[`border${s}Color`])) || c.boxShadow !== "none");
      }).map((e) => `${e.tagName.toLowerCase()}.${[...e.classList].join(".")}`));
      for (const k of boxed) note(found.borders, k, path);
    }
    {
      await page.addStyleTag({ content: ".wa-cta--float { display: none !important; }" });
      const texts = await page.evaluate(readTexts);
      await page.addStyleTag({ content: "*, *::before, *::after { -webkit-text-fill-color: transparent !important; text-decoration-color: transparent !important; }" });
      const shot = (await page.screenshot({ fullPage: true })).toString("base64");
      for (const line of new Set(await lab.evaluate(measure, { shot, texts }))) found.contrast.push(`${at} ${line}`);
    }
  }
  await page.close();
})));
for (const list of [found.errors, found.failed, found.overflow, found.contrast]) list.sort();
await close();

const show = (name, list, max = 40) => { console.log(`\n${name}: ${list.length || "none"}`); list.slice(0, process.env.ALL ? 999 : max).forEach((l) => console.log(`  ${l}`)); if (list.length > max) console.log(`  and ${list.length - max} more`); };
console.log(`${pages.length} pages at 1440 and 390`);
show("Errors", found.errors); show("Failed files", found.failed); show("Sideways scroll", found.overflow); show("Broken links", [...found.links]);
show("Boxes with a border or shadow", [...found.borders].map(([k, v]) => `${k} on ${v.length} (${v.slice(0, 2).join(", ")})`));
show("Text that is too pale", found.contrast);
process.exit(found.errors.length + found.failed.length + found.overflow.length + found.links.size ? 1 : 0);
