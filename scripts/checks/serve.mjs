/** Serves out/ at /webify-bharat, the way GitHub Pages does, and opens a browser. Shared by the checks. */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

/* CHROME wins; otherwise use the browser cloud sessions come with, if it is there. */
const CHROME = process.env.CHROME ?? (existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : "");
const BASE = "/webify-bharat";
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml", ".ico": "image/x-icon" };
export const OUT = join(process.cwd(), "out");

/** The file behind a path, or null when the live site would answer 404. */
export function fileFor(path) {
  const clean = normalize(decodeURIComponent(path.split(/[?#]/)[0])).replaceAll("\\", "/");
  if (!clean.startsWith(BASE)) return null;
  const at = join(OUT, clean.slice(BASE.length));
  if (!at.startsWith(OUT)) return null;
  if (existsSync(at) && statSync(at).isFile()) return at;
  const index = join(at, "index.html");
  return existsSync(index) ? index : null;
}

export async function open() {
  if (!existsSync(OUT)) throw new Error("No out/ folder. Run npm run build first.");
  const server = createServer((req, res) => {
    const file = fileFor(req.url);
    if (!file) return res.writeHead(404).end("Not found");
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const browser = await chromium.launch(CHROME ? { executablePath: CHROME, args: ["--no-sandbox"] } : {});
  return { browser, url: `http://127.0.0.1:${server.address().port}${BASE}`, close: async () => { await browser.close(); server.closeAllConnections(); server.close(); } };
}

/** Scrolls through the page so lazy pictures load and entrance motion finishes. */
export async function settle(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 800) { await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y); await page.waitForTimeout(40); }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
}
