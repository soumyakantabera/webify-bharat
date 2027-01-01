/**
 * Uses the restaurant, clinic and dealer systems the way a visitor would and checks every number. The other four are in prototypes-trades.mjs.
 *   npm run build && npm run check:prototypes
 */
import { mkdirSync } from "node:fs";
import { open } from "./serve.mjs";

const { browser, url, close } = await open();
mkdirSync(".shots", { recursive: true });
let bad = 0;
const ok = (pass, what) => { if (!pass) bad++; console.log(`${pass ? "ok   " : "FAIL "}${what}`); };
const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1180 } });
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(`${url}/prototypes/`);
await page.waitForTimeout(600);

const phone = (s) => page.locator(`.pt-phone:visible ${s}`);
const desk = (s) => page.locator(`.pt-desk:visible ${s}`);
const nav = (name) => desk(".pt-rail button").filter({ hasText: name }).click();
const tab = (name) => phone(".pt-tabs button").filter({ hasText: new RegExp(`^${name}`) }).click();
const text = (l) => l.innerText();
const wait = (ms = 250) => page.waitForTimeout(ms);
const shot = async (name) => { await wait(600); await page.locator(".pt:visible").screenshot({ path: `.shots/${name}.png` }); };
const tried = () => page.locator(".pt:visible .pt-guide .is-done").count();
const approve = async () => { await wait(); await phone(".pt-sheet .pt-go").click(); await wait(1700); };

console.log("\nRestaurant");
await phone(".pt-menu li").filter({ hasText: "Kosha mangsho" }).locator(".pt-add").click();
await phone(".pt-choice button").filter({ hasText: "Half" }).click();
await phone(".pt-choice button").filter({ hasText: "Hot" }).click();
await phone(".pt-field input").fill("Less oil");
ok((await text(phone(".pt-sheet .pt-go"))).includes("190"), "half portion is 190");
await phone(".pt-sheet .pt-go").click();
ok((await text(phone(".pt-go"))).includes("₹470"), "180 + 100 + 190 = 470");
await phone(".pt-go").click();
ok((await text(phone(".pt-go"))).includes("₹500"), "30 delivery is added below 500");
await shot("restaurant-cart");
await phone(".pt-go").click();
await approve();
const mine = desk(".pt-board li.is-yours");
ok((await mine.count()) === 1 && (await text(mine)).includes("1043") && (await text(mine)).includes("Less oil"), "order 1043 and its note reach the kitchen");
await shot("restaurant-order");
for (let i = 0; i < 4; i++) { await mine.locator("> button").first().click(); await wait(); }
ok((await text(phone(".pt-trail .is-at"))).includes("Delivered"), "the phone follows it to delivered");
await nav("Menu");
await desk("tr").filter({ hasText: "Fish thali" }).locator(".pt-toggle").click();
await tab("Menu");
ok((await text(phone(".pt-menu li").filter({ hasText: "Fish thali" }))).includes("Sold out"), "sold out reaches the phone menu");
await nav("Customers");
await desk(".pt-card .pt-main").click();
ok((await phone(".pt-offer").count()) === 1, "an offer reaches the phone");
await nav("Day close");
await desk(".pt-note .pt-main").click();
await wait();
const books = await desk(".is-total b").allInnerTexts();
ok(books[0] === books[1], `the day's entry balances at ${books[0]}`);
await desk(".pt-note .pt-main").click();
ok((await tried()) === 4, "all four things to try can be done");

console.log("\nClinic");
await page.locator(".pt-pick button").filter({ hasText: "Clinic" }).click();
await phone(".pt-picks button").filter({ hasText: "Filling" }).click();
await phone(".pt-slots button:not([disabled])").first().click();
await phone(".pt-go").click();
await phone(".pt-field input").fill("Pain on the left side");
await phone(".pt-go").click();
await approve();
ok((await desk(".pt-visit.is-yours").count()) === 1, "the booking is in the calendar");
await shot("clinic-booked");
await phone(".pt-second").filter({ hasText: "Move" }).click();
await phone(".pt-days button").nth(2).click();
if (!(await phone(".pt-slots button:not([disabled])").count())) await phone(".pt-choice button").first().click();
await phone(".pt-slots button:not([disabled])").first().click();
await phone(".pt-go").click();
ok((await text(desk(".pt-work-top h3"))).includes("Thursday") && (await desk(".pt-visit.is-yours").count()) === 1, "moving it moves the calendar");
await desk(".pt-chips button").first().click();
await desk(".pt-visit").filter({ hasText: "Aarav" }).click();
await desk(".pt-card .pt-main").click();
await desk(".pt-card .pt-main").click();
ok(/Done[\s\S]*Cash/.test(await text(desk(".pt-card"))), "a visit can be finished and paid in cash");
await desk(".pt-visit").filter({ hasText: "Joseph" }).click();
await desk(".pt-card .pt-main").click();
const before = await desk(".pt-visit").count();
await desk(".pt-free").first().click();
ok((await desk(".pt-visit").count()) === before + 1, "a walk-in can be added");
await nav("Patients");
await desk(".pt-card .pt-main").click();
await nav("Reminders");
const rows = await desk("tbody tr").count();
await desk(".pt-toggle").first().click();
ok((await desk("tbody tr").count()) < rows, "switching a rule off drops its reminders");
ok((await tried()) === 4, "all four things to try can be done");
await tab("My visits");
await phone(".pt-second").filter({ hasText: "Cancel" }).click();
await phone(".pt-second.is-bad").click();
ok((await text(phone(".pt-mine").first())).includes("Cancelled"), "a visit can be cancelled");

console.log("\nDealer portal");
await page.locator(".pt-pick button").filter({ hasText: "Dealer" }).click();
ok((await text(phone(".pt-go"))).includes("₹46,814"), "22,250 + 24,564 = 46,814");
await phone(".pt-go").click();
ok((await text(phone(".pt-bill"))).includes("55,240.52"), "with 18% GST it is 55,240.52");
const first = phone(".pt-lines li").first();
for (let i = 0; i < 14; i++) await first.getByRole("button", { name: /One more/ }).click();
ok(await phone(".pt-go").isDisabled(), "an order over the credit limit is stopped");
for (let i = 0; i < 14; i++) await first.getByRole("button", { name: /One less/ }).click();
await phone(".pt-go").click();
await wait();
ok((await text(desk(".pt-card h4"))).includes("D-218"), "D-218 reaches the factory");
ok((await phone(".pt-sheet").count()) === 0, "no invoice opens by itself");
await desk(".pt-card .pt-main").click();
ok((await text(desk(".pt-card .pt-main"))).includes("3 boxes made"), "the 3 missing boxes go to production");
await desk(".pt-card .pt-main").click();
await desk(".pt-card .pt-main").click();
ok((await text(desk(".pt-card"))).includes("INV-0232"), "dispatch makes invoice 0232");
await phone(".pt-second").filter({ hasText: "See invoice" }).first().click();
ok((await text(phone(".pt-paper"))).includes("55,240.52"), "the invoice matches the order");
await shot("dealer-invoice");
await phone(".pt-round").click();
await phone(".pt-second").filter({ hasText: "Goods received" }).click();
await nav("Dealers");
await desk(".pt-dealers li").first().locator(".pt-tiers button").first().click();
await tab("Order");
ok((await text(phone(".pt-shop"))).includes("12% below"), "a new price tier reaches the phone");
await tab("Account");
ok((await text(phone(".pt-plain .is-total b"))) === "₹1,67,640.52", "the ledger balance is 1,67,640.52");
await phone(".pt-second").click();
await approve();
ok((await text(phone(".pt-plain .is-total b"))) === "₹0.00", "paying clears it to zero");
await nav("Books");
await desk(".pt-note .pt-main").click();
ok((await tried()) === 4, "all four things to try can be done");
await page.locator(".pt:visible .pt-reset").click();
ok((await tried()) === 0, "start again puts everything back");

console.log("\nPhone width");
const small = await browser.newPage({ viewport: { width: 390, height: 900 } });
await small.goto(`${url}/prototypes/`);
for (const [i, name] of ["Restaurant", "Kirana store", "Clinic", "Coaching", "Dealer portal", "Exporter", "Real estate"].entries()) {
  await small.locator(".pt-pick button").nth(i).click();
  await small.locator(".pt-switch:visible").waitFor();
  for (const k of [0, 1]) { await small.locator(".pt-switch:visible button").nth(k).click(); ok(await small.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}, ${k ? "owner" : "customer"}: no sideways scroll`); }
}
ok(!errors.length, `no errors ${errors.slice(0, 2).join(" ")}`);
await close();
console.log(bad ? `\n${bad} failed` : "\nEverything passed");
process.exit(bad ? 1 : 0);
