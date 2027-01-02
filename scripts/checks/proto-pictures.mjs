/**
 * Pictures of the seven working systems for the slides on the home page.
 *   npm run build && npm run pictures      then build again, so out/ has them
 * Run it after any visible change in components/proto or app/proto.css.
 */
import { mkdirSync } from "node:fs";
import sharp from "sharp";
import { open } from "./serve.mjs";

const TO = "public/images/proto";
mkdirSync(TO, { recursive: true });
const { browser, url, close } = await open();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
for (const id of ["restaurant", "clinic", "dealer", "kirana", "coaching", "exporter", "homes"]) {
  await page.goto("about:blank");
  await page.goto(`${url}/prototypes/#${id}`);
  await page.waitForTimeout(900);
  const scope = page.locator(".pt-all > div:not(.pt-pick):not([hidden])");
  for (const [part, sel, width] of [["desk", ".pt-desk", 1500], ["phone", ".pt-glass", 552]]) {
    const png = await scope.locator(sel).screenshot({ omitBackground: true });
    const done = await sharp(png).resize({ width }).webp({ quality: 84 }).toFile(`${TO}/${id}-${part}.webp`);
    console.log(`${id}-${part}`, done.width, done.height, `${Math.round(done.size / 1024)} KB`);
  }
}
await close();
