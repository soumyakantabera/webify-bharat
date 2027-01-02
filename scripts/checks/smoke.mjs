/**
 * Smoke test: looks at the main pages at three widths and uses every sample on them.
 *   npm run build && npm run smoke
 * PART=1/2 splits the pages. ALL=1 prints full lists.
 */
import { open, settle } from "./serve.mjs";

const PAGES = ["", "prototypes", "what-we-do", "marketing", "marketing/local", "marketing/ads", "marketing/ai-visibility", "systems", "systems/store", "systems/pulse", "systems/team", "systems/ledger", "systems/pay", "systems/chat", "systems/desk", "marketing/campaigns", "industries", "industries/retail", "industries/restaurant", "industries/healthcare", "industries/education", "industries/manufacturing", "industries/exporters", "industries/real-estate", "cities", "cities/jaipur", "cities/shimla", "cities/kolkata", "pricing", "pricing/business", "pricing/starter", "pricing/command", "pricing/custom", "solutions/launch", "solutions/organise", "solutions/grow", "registrations", "strategy", "how-we-work", "integrations", "contact", "faq", "blog", "blog/upi-payment-gateway-msme", "blog/zomato-commission-vs-own-ordering", "blog/clinic-whatsapp-appointments-india", "registrations/gst", "registrations/charges", "registrations/uk-vat", "about"];
const [part, of] = (process.env.PART ?? "1/1").split("/").map(Number);
const mine = PAGES.filter((_, i) => i % of === part - 1);
const WIDTHS = [[360, 740], [768, 1024], [1440, 900]];
const { browser, url, close } = await open();
let good = 0;
const bad = [];
const check = (where, what, list) => { if (!list.length) good++; else bad.push([where, what, list]); };

/** Everything that can be judged by looking at the finished page. */
const look = () => {
  const seen = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest(".sr-only, [aria-hidden='true']"); };
  const name = (e) => `${e.tagName.toLowerCase()}.${String(e.className?.baseVal ?? e.className).split(" ")[0]} "${(e.getAttribute("aria-label") || e.textContent || e.getAttribute("placeholder") || "").trim().slice(0, 34)}"`;
  const all = [...document.querySelectorAll("body *")].filter(seen);
  const own = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const texts = all.filter((e) => own(e) && !e.closest("svg"));
  const W = innerWidth;
  const heads = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter((h) => seen(h) || h.closest(".sr-only"));
  const inline = (e) => e.tagName === "A" && getComputedStyle(e).display === "inline";
  const controls = all.filter((e) => e.matches("a[href],button,select,input:not([type=hidden]),summary,textarea"));
  const size = (e) => { const t = e.matches("input[type=checkbox],input[type=radio]") ? e.closest("label") ?? e : e; const r = t.getBoundingClientRect(); const a = getComputedStyle(t, "::after"); const grow = a.position === "absolute" && a.content !== "none" ? Math.max(0, -parseFloat(a.top) || 0) * 2 : 0; return [r.width + grow, r.height + grow]; };
  const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
  return {
    "no sideways scroll": document.documentElement.scrollWidth > W + 1 ? [`${document.documentElement.scrollWidth - W}px too wide`] : [],
    "one main heading": heads.filter((h) => h.tagName === "H1").length === 1 ? [] : ["h1 count is wrong"],
    "headings go down one level at a time": heads.filter((h, i) => i && +h.tagName[1] - +heads[i - 1].tagName[1] > 1).map(name),
    "pictures have a description": [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src),
    "controls have a name": controls.filter((e) => !(e.getAttribute("aria-label") || e.textContent.trim() || e.labels?.length || e.title || e.querySelector("img[alt]:not([alt=''])"))).map(name),
    "text is 12.5px or larger": texts.filter((e) => { const f = parseFloat(getComputedStyle(e).fontSize); return f > 0 && f < 12.5; }).map((e) => `${name(e)} ${getComputedStyle(e).fontSize}`),
    "controls are big enough to tap": controls.filter((e) => !inline(e) && !e.closest("svg") && !e.matches(".skip-link, .skip") && size(e)[1] < (W < 900 ? 40 : 32)).map((e) => `${name(e)} ${size(e).map(Math.round).join("x")}`),
    "nothing sticks out of the screen": texts.filter((e) => { const r = e.getBoundingClientRect(); if (r.right <= W + 1 && r.left >= -1) return false; for (let p = e.parentElement; p; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)) return false; return true; }).map(name),
    "no text is cut off": texts.filter((e) => { const c = getComputedStyle(e); return /hidden|clip/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 2 && c.textOverflow !== "ellipsis"; }).map(name),
    "no text spills out of its button": controls.filter((e) => e.matches("button,a") && !inline(e) && e.scrollWidth > e.clientWidth + 3 && e.clientWidth > 0 && !/auto|scroll/.test(getComputedStyle(e).overflowX) && getComputedStyle(e).textOverflow !== "ellipsis").map(name),
    "no id is used twice": [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))],
    "no placeholder words": texts.filter((e) => /lorem|undefined|\bNaN\b|\[object|TODO|YOUR SHOP/.test(e.textContent)).map(name),
  };
};

/** Presses every button in every sample. A press must change something on the page. */
async function use(page) {
  const dead = [];
  let pressed = 0;
  const roots = page.locator(".vw:visible, .pt:visible, .es:visible, .kf:visible, .rl:visible, .km:visible, .cf:visible, .pc-nav:visible, .tbs-nav:visible, .pt-pick:visible, .gn:visible, .cs:visible, .cv:visible");
  for (let i = 0; i < (await roots.count()); i++) {
    const r = await roots.nth(i).evaluate(async (root) => {
      const out = { n: 0, dead: [] };
      const wait = (ms) => new Promise((d) => setTimeout(d, ms));
      const done = new Set();
      const key = (b) => `${b.className}|${b.textContent.trim()}|${b.getAttribute("aria-label") ?? ""}`;
      const press = async (b) => {
        const before = root.outerHTML;
        b.click(); await wait(25);
        if (root.outerHTML === before) await wait(260);
        out.n++;
        if (root.outerHTML === before && b.isConnected) out.dead.push(b.textContent.trim().slice(0, 40) || b.getAttribute("aria-label"));
      };
      const sweep = async (scope, limit) => {
        for (let k = 0; k < limit; k++) {
          const b = [...scope.querySelectorAll("button")].find((x) => !x.disabled && x.checkVisibility() && x.getAttribute("aria-pressed") !== "true" && x.getAttribute("aria-current") === null && !done.has(key(x)) && !x.closest(".pt-rail, .pt-tabs, .pt-guide"));
          if (!b) break;
          done.add(key(b)); await press(b);
        }
      };
      const tabs = [...root.querySelectorAll(".pt-rail button, .pt-tabs button")];
      if (!tabs.length) await sweep(root, 40);
      else for (const t of tabs) { t.click(); await wait(30); await sweep(root, 24); }
      return out;
    });
    pressed += r.n; dead.push(...r.dead);
  }
  return { pressed, dead };
}

let pressed = 0;
const jobs = mine.flatMap((p) => WIDTHS.map(([w, h]) => [p, w, h]));
await Promise.all([0, 1, 2, 3].map(async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const [p, w, h] = job;
    const where = `/${p} at ${w}`;
    const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 160)));
    try {
      const r = await page.goto(`${url}/${p}${p ? "/" : ""}`);
      if (r.status() !== 200) { check(where, "page opens", [String(r.status())]); continue; }
      await page.addStyleTag({ content: "*{content-visibility:visible!important}" });
      await settle(page);
      for (const [what, list] of Object.entries(await page.evaluate(look))) check(where, what, list);
      if (w !== 768) {
        const u = await use(page);
        pressed += u.pressed;
        if (u.pressed) {
          check(where, "every sample button does something", u.dead);
          const after = await page.evaluate(look);
          for (const what of ["no sideways scroll", "no text spills out of its button", "nothing sticks out of the screen", "no placeholder words"]) check(where, `${what}, after use`, after[what]);
        }
      }
      check(where, "no errors", errors);
    } catch (e) { check(where, "check finished", [e.message.slice(0, 160)]); }
    await page.close();
  }
}));
await close();
for (const [where, what, list] of bad.sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))) console.log(`FAIL ${what} | ${where}: ${[...new Set(list)].slice(0, process.env.ALL ? 99 : 5).join(" ; ")}${list.length > 5 && !process.env.ALL ? ` (+${list.length - 5})` : ""}`);
console.log(`\n${good} of ${good + bad.length} checks passed, ${pressed} sample buttons pressed.`);
process.exitCode = bad.length ? 1 : 0;
