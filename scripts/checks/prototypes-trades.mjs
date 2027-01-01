/**
 * Uses the kirana, coaching, exporter and real-estate systems the way a visitor would and checks every number.
 *   npm run check:prototypes
 */
import { mkdirSync } from "node:fs";
import { open } from "./serve.mjs";

const { browser, url, close } = await open();
mkdirSync(".shots", { recursive: true });
let bad = 0;

async function run(slug, name, steps) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1180 } });
  const errors = [], log = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const ok = (pass, what) => { if (!pass) bad++; log.push(`${pass ? "ok   " : "FAIL "}${what}`); };
  const phone = (s) => page.locator(`.pt-phone ${s}`), desk = (s) => page.locator(`.pt-desk ${s}`);
  const wait = (ms = 250) => page.waitForTimeout(ms);
  const t = {
    page, ok, phone, desk, wait,
    nav: (n) => desk(".pt-rail button").filter({ hasText: n }).click(),
    tab: (n) => phone(".pt-tabs button").filter({ hasText: n }).click(),
    go: () => phone(".pt-foot .pt-go").click(),
    press: (where, n) => where("button").filter({ hasText: n }).first().click(),
    approve: async () => { await wait(); await phone(".pt-sheet .pt-go").click(); await wait(1700); },
    text: async (l) => (await l.innerText()).replace(/\s+/g, " "),
    tried: () => page.locator(".pt-guide .is-done").count(),
    shot: async (n) => { await wait(600); await page.locator(".pt").screenshot({ path: `.shots/${n}.png` }); },
  };
  try {
    page.setDefaultTimeout(6000);
    await page.goto(`${url}/industries/${slug}/`);
    await phone(".pt-tabs").waitFor();
    await wait(500);
    await steps(t);
    ok((await t.tried()) === 4, "all four things to try can be done");
    await page.locator(".pt-reset").click();
    ok((await t.tried()) === 0, "start again puts everything back");
  } catch (e) { ok(false, e.message.split("\n").slice(0, 9).join(" ")); }
  ok(!errors.length, `no errors ${errors.slice(0, 2).join(" ")}`);
  console.log(`\n${name}\n${log.join("\n")}`);
  await page.close();
}

await Promise.all([
  run("retail", "Kirana store", async ({ ok, phone, desk, nav, tab, go, press, approve, text, wait, shot }) => {
    ok((await text(phone(".pt-foot .pt-go"))).includes("₹1,550"), "last month's basket is 330 + 640 + 310 + 270 = 1,550");
    await go(); await go(); await approve();
    const bag = desk(".pt-card").first();
    ok((await text(bag)).includes("2208"), "order 2208 reaches the shop");
    await bag.locator("button").filter({ hasText: "Finished" }).first().click();
    ok((await text(phone(".pt-offer"))).includes("₹140"), "the phone is asked about moong dal at 140");
    ok((await text(phone(".pt-mine header").first())).includes("1,550"), "the total waits for the answer");
    await press(phone, "Yes, send it");
    ok((await text(phone(".pt-mine header").first())).includes("1,500"), "after yes it is 1,500");
    ok((await text(phone(".pt-mine").first())).includes("₹50 comes back"), "and 50 goes back");
    for (const b of await bag.locator("[role=checkbox]").all()) await b.click();
    await shot("kirana-pack");
    await press(desk, "Close the bag"); await wait();
    ok((await text(phone(".pt-trail .is-at").first())) === "Packed", "the phone sees it packed");
    await nav("Regulars");
    await desk(".pt-regs button:not([disabled])").first().click();
    await shot("kirana-regulars");
    await nav("Accounts");
    const imran = desk(".pt-dealers li").filter({ hasText: "Imran" });
    await imran.locator("button").first().click();
    ok((await text(imran)).includes("₹1,860 used"), "1,000 taken from 2,860 leaves 1,860");
    await nav("Stock"); await shot("kirana-stock");
    await nav("GST");
    const r = (await desk("tbody tr").last().innerText()).match(/[\d,]+\.?\d*/g).map((x) => +x.replaceAll(",", ""));
    ok(Math.abs(r[0] - r[1] - r[2]) < 0.02, `sales ${r[0]} = value ${r[1]} + tax ${r[2]}`);
    await tab("My list");
    for (const n of ["Basmati"]) { await press(phone, "Use last month"); await phone(".pt-lines li").filter({ hasText: n }).getByRole("button", { name: /One more/ }).click(); for (let i = 0; i < 4; i++) await phone(".pt-lines li").filter({ hasText: n }).getByRole("button", { name: /One more/ }).click(); }
    await go(); await press(phone, "Monthly account");
    ok(await phone(".pt-foot .pt-go").isDisabled(), "an order over the account limit is stopped");
  }),
  run("education", "Coaching", async ({ ok, phone, desk, nav, tab, go, press, approve, text, wait, shot }) => {
    await press(phone, "Class 10"); 
    ok((await text(phone(".pt-page"))).includes("₹7,500, ₹7,500, ₹7,500, ₹7,500"), "30,000 splits into four of 7,500");
    await phone(".pt-page .pt-back").click(); await press(phone, "Class 12");
    ok((await text(phone(".pt-page"))).includes("₹6,668, ₹6,666, ₹6,666"), "20,000 in three adds up exactly");
    await phone(".pt-page .pt-back").click(); await press(phone, "Class 10");
    await press(phone, "Mon, Wed, Fri"); await phone(".pt-days button").nth(1).click();
    await go(); await wait();
    const you = desk(".pt-board li.is-yours");
    ok((await text(you)).includes("7 Jan"), "the demo on 7 January reaches the office");
    await you.locator("button").click(); await wait(); await you.locator("button").click(); await wait();
    ok((await text(phone(".pt-page h4").first())).includes("has a seat"), "the phone hears about the seat");
    await nav("Batches");
    ok((await text(desk("tbody tr").nth(2))).includes("20 Full"), "her batch is now full");
    await tab("Fees"); await go(); await approve();
    ok((await text(phone(".pt-mine").first())).includes("Receipt 501"), "receipt 501 for the first instalment");
    await nav("Fees"); await shot("coaching-fees");
    await press(desk, "Take it"); await tab("Messages");
    ok((await text(phone(".pt-page, .pt-chat").first())).includes("Receipt 502"), "the next receipt is 502, never 501 again");
    await nav("Attendance"); await desk(".pt-roll button").filter({ hasText: "Anya" }).click(); await press(desk, "Save, tell"); await wait();
    await tab("Class");
    ok((await text(phone(".pt-page"))).includes("Absent today"), "the parent sees the absence");
    await shot("coaching-roll");
    await nav("Month");
    ok((await text(desk(".pt-rank em").last())) === "1", "the month counts one admission");
  }),
  run("exporters", "Exporter", async ({ ok, phone, desk, nav, tab, go, press, approve, text, wait, shot }) => {
    await press(phone, "Cotton throw");
    ok((await text(phone(".pt-bill"))).includes("€739.00"), "100 throws at 7.39 are 739.00");
    await go(); await wait();
    const t = () => text(desk(".pt-card").first());
    const n = (s) => [...s.matchAll(/€([\d,.]+)/g)].map((m) => +m[1].replaceAll(",", ""));
    const [, goods, off, freight, total, adv, rest] = n(await t());
    ok(Math.abs(goods - off + freight - total) < 0.001, `${goods} − ${off} + ${freight} = ${total}`);
    ok(Math.abs(adv + rest - total) < 0.001, `advance ${adv} + balance ${rest} = total`);
    await shot("exporter-quote");
    await press(desk, "Send the quote"); await wait();
    ok((await text(phone(".pt-foot .pt-go"))).includes(String(adv)), "the phone is asked for the same advance");
    await go(); await approve();
    const card = desk(".pt-two .pt-card").filter({ hasText: "Clara" });
    ok(await card.locator(".pt-main").isDisabled(), "nothing ships without its papers");
    for (const b of await card.locator("[role=checkbox]").all()) await b.click();
    await shot("exporter-papers");
    await card.locator(".pt-main").click(); await wait();
    await go(); await approve();
    ok((await text(phone(".pt-trail li").last())) === "Paid in full", "the balance finishes the order");
    const row = await text(desk("tbody tr").first());
    ok(row.includes(Math.round(total * 92).toLocaleString("en-IN")), "the rupees match the sample rate");
  }),
  run("real-estate", "Real estate", async ({ ok, phone, desk, nav, tab, go, press, approve, text, wait, shot }) => {
    await press(phone, "Flat 201");
    ok((await text(phone(".pt-page"))).includes("₹48.4 lakh"), "second floor is 48.4 lakh");
    const p = 4840000 * 0.8, r = 8.5 / 1200, e = Math.round((p * r * (1 + r) ** 240) / ((1 + r) ** 240 - 1));
    ok((await text(phone(".pt-pay b"))) === `₹${e.toLocaleString("en-IN")}`, `the loan payment is ₹${e.toLocaleString("en-IN")}`);
    await shot("homes-flat");
    await go(); await phone(".pt-slots button").first().click(); await go(); await wait();
    const you = desk(".pt-dealers li.is-yours");
    ok(await you.locator(".pt-tiers button").first().isDisabled(), "Rina is busy then and cannot be double booked");
    await you.locator(".pt-tiers button").nth(1).click(); await wait();
    ok((await text(phone(".pt-mine"))).includes("Sameer"), "the phone hears who is coming");
    await shot("homes-visits");
    await you.locator(".pt-second").click(); await wait();
    await go(); await approve();
    ok((await text(desk(".pt-floors .is-yours"))).includes("Held"), "flat 201 is held");
    await shot("homes-grid");
    await press(phone, "Release it"); await wait();
    ok((await desk(".pt-floors .is-yours").count()) === 0, "and can be released");
    await go(); await approve();
  }),
]);
await close();
console.log(bad ? `\n${bad} failed` : "\nEverything passed");
process.exit(bad ? 1 : 0);
