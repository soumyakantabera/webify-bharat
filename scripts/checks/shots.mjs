/**
 * Full-page pictures, to look at before saying a page is done.
 *   npm run build && npm run shots -- /pricing/ /about/      saved in .shots/
 */
import { mkdirSync } from "node:fs";
import { open, settle } from "./serve.mjs";

const pages = process.argv.slice(2).filter((a) => a.startsWith("/"));
const { browser, url, close } = await open();
mkdirSync(".shots", { recursive: true });
for (const path of pages.length ? pages : ["/"]) for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(url + path);
  await settle(page);
  await page.waitForTimeout(1800);
  const name = `.shots/${path.replaceAll("/", " ").trim().replaceAll(" ", "-") || "home"}-${width}.png`;
  await page.screenshot({ path: name, fullPage: true });
  console.log(name);
  await page.close();
}
await close();
