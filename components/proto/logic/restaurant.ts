import { clock, inr, round2, sum, type Message, type Notice } from "./shared";

/** Annapurna Rasoi, Kolkata: direct ordering. All names, prices and orders are sample data. */
export type Cat = "Thalis" | "Mains" | "Rice and breads" | "Sweets";
export type Portion = "Full" | "Half";
export type Spice = "Mild" | "Medium" | "Hot";
export type Dish = { id: string; name: string; note: string; veg: boolean; cat: Cat; price: number; half?: number; spice?: boolean };
export type Line = { dish: string; portion: Portion; spice: Spice | null; note: string; qty: number };
export type Mode = "Delivery" | "Pickup";
export type Pay = "UPI" | "Cash" | "App";
export type Stage = "new" | "cooking" | "ready" | "out" | "done" | "refused";
export type Order = { no: number; who: string; source: "Direct" | "Counter" | "Delivery app"; mode: Mode; lines: Line[]; off: number; pay: Pay; paid: boolean; stage: Stage; at: number; due: number | null; closedAt: number | null };
export type Customer = { name: string; phone: string; area: string; past: number; spent: number; last: string };

export const CATS: Cat[] = ["Thalis", "Mains", "Rice and breads", "Sweets"];
export const DISHES: Dish[] = [
  { id: "veg-thali", name: "Veg thali", note: "Rice, dal, two sabzi, papad, chutney", veg: true, cat: "Thalis", price: 180 },
  { id: "fish-thali", name: "Fish thali", note: "Rice, dal, rui kalia, bhaja, chutney", veg: false, cat: "Thalis", price: 260 },
  { id: "kosha", name: "Kosha mangsho", note: "Slow-cooked mutton, thick gravy", veg: false, cat: "Mains", price: 340, half: 190, spice: true },
  { id: "chicken", name: "Chicken curry", note: "Home style, with potato", veg: false, cat: "Mains", price: 220, half: 130, spice: true },
  { id: "paneer", name: "Paneer masala", note: "Tomato and cashew gravy", veg: true, cat: "Mains", price: 240, half: 140, spice: true },
  { id: "dal", name: "Cholar dal", note: "With coconut", veg: true, cat: "Mains", price: 110 },
  { id: "rice", name: "Steamed rice", note: "Gobindobhog", veg: true, cat: "Rice and breads", price: 70 },
  { id: "luchi", name: "Luchi", note: "Four pieces", veg: true, cat: "Rice and breads", price: 60 },
  { id: "pulao", name: "Basanti pulao", note: "Ghee, cashew, raisin", veg: true, cat: "Rice and breads", price: 130 },
  { id: "doi", name: "Mishti doi", note: "Set in clay cups", veg: true, cat: "Sweets", price: 50 },
  { id: "rosogolla", name: "Rosogolla", note: "Two pieces", veg: true, cat: "Sweets", price: 40 },
];
export const dish = (id: string) => DISHES.find((d) => d.id === id)!;
export const priceOf = (l: Pick<Line, "dish" | "portion">) => (l.portion === "Half" ? dish(l.dish).half ?? dish(l.dish).price : dish(l.dish).price);

export const DELIVERY = 30;
export const FREE_FROM = 500;
export const OFFER = 50;
export const OFFER_FROM = 300;

export type Bill = { items: number; off: number; delivery: number; total: number; gst: number };
/** Menu prices include 5% GST, so the tax is taken out of the total, not added to it. */
export function bill(lines: Line[], mode: Mode, off = 0): Bill {
  const items = sum(lines.map((l) => priceOf(l) * l.qty));
  const cut = items >= OFFER_FROM ? off : 0;
  const delivery = !items || mode === "Pickup" || items - cut >= FREE_FROM ? 0 : DELIVERY;
  const total = items - cut + delivery;
  return { items, off: cut, delivery, total, gst: round2(total - total / 1.05) };
}
export const orderTotal = (o: Order) => bill(o.lines, o.mode, o.off).total;
export const lineText = (l: Line) => `${l.qty} ${l.portion === "Half" ? "half " : ""}${dish(l.dish).name.toLowerCase()}`;
export const isOpen = (o: Order) => o.stage === "new" || o.stage === "cooking" || o.stage === "ready" || o.stage === "out";

const L = (d: string, qty: number, portion: Portion = "Full"): Line => ({ dish: d, qty, portion, spice: dish(d).spice ? "Medium" : null, note: "" });
const O = (no: number, who: string, source: Order["source"], mode: Mode, pay: Pay, stage: Stage, at: number, lines: Line[]): Order => ({ no, who, source, mode, lines, off: 0, pay, paid: pay !== "Cash" || stage === "done", stage, at, due: stage === "cooking" ? at + 30 : null, closedAt: stage === "done" ? at + 42 : null });

const SEED: Order[] = [
  O(1042, "Dev K.", "Direct", "Delivery", "UPI", "cooking", 1201, [L("veg-thali", 2)]),
  O(1041, "Farida K.", "Delivery app", "Delivery", "App", "ready", 1189, [L("chicken", 1), L("rice", 2)]),
  O(1040, "Mohan L.", "Direct", "Delivery", "Cash", "out", 1181, [L("kosha", 1), L("luchi", 2)]),
  O(1039, "Anita B.", "Counter", "Pickup", "UPI", "done", 1164, [L("paneer", 1), L("luchi", 1)]),
  O(1038, "Table 4", "Counter", "Pickup", "Cash", "done", 1146, [L("fish-thali", 2), L("doi", 2)]),
  O(1037, "Imran Q.", "Direct", "Delivery", "UPI", "done", 1139, [L("kosha", 2), L("pulao", 2)]),
  O(1036, "Nisha R.", "Delivery app", "Delivery", "App", "done", 842, [L("veg-thali", 1)]),
  O(1035, "Table 2", "Counter", "Pickup", "UPI", "done", 818, [L("fish-thali", 3)]),
  O(1034, "Lata P.", "Direct", "Delivery", "UPI", "done", 806, [L("veg-thali", 2), L("rosogolla", 2)]),
  O(1033, "Vikram S.", "Delivery app", "Delivery", "App", "done", 794, [L("chicken", 2), L("rice", 2)]),
  O(1032, "Dev K.", "Direct", "Pickup", "UPI", "done", 771, [L("fish-thali", 1)]),
  O(1031, "Table 1", "Counter", "Pickup", "Cash", "done", 758, [L("veg-thali", 3)]),
];

/** Before today. Today's orders are added on top. */
export const CUSTOMERS: Customer[] = [
  { name: "Ritu S.", phone: "98300 xxx41", area: "Salt Lake, Sector 2", past: 3, spent: 1240, last: "28 Dec" },
  { name: "Dev K.", phone: "98311 xxx07", area: "Salt Lake, Sector 1", past: 22, spent: 9180, last: "4 Jan" },
  { name: "Imran Q.", phone: "90070 xxx63", area: "Lake Town", past: 11, spent: 7460, last: "1 Jan" },
  { name: "Mohan L.", phone: "98745 xxx18", area: "Salt Lake, Sector 3", past: 6, spent: 2890, last: "30 Dec" },
  { name: "Lata P.", phone: "97480 xxx55", area: "Salt Lake, Sector 2", past: 9, spent: 3320, last: "2 Jan" },
];

export const YOU = "Ritu S.";

export type State = { now: number; orders: Order[]; soldOut: string[]; offers: string[]; messages: Message[]; notice: Notice | null; closed: boolean };
export const initial: State = { now: 1212, orders: SEED, soldOut: ["rosogolla"], offers: [], messages: [], notice: null, closed: false };

export type Action =
  | { type: "place"; lines: Line[]; mode: Mode; pay: "UPI" | "Cash" }
  | { type: "advance"; no: number }
  | { type: "refuse"; no: number }
  | { type: "finish-all" }
  | { type: "stock"; dish: string }
  | { type: "offer"; who: string }
  | { type: "close" }
  | { type: "reset" };

const NEXT: Partial<Record<Stage, Stage>> = { new: "cooking", cooking: "ready", ready: "out", out: "done" };
export const nextStage = (o: Order): Stage | undefined => (o.stage === "ready" && o.mode === "Pickup" ? "done" : NEXT[o.stage]);
const TAKES: Partial<Record<Stage, number>> = { cooking: 1, ready: 14, out: 2, done: 16 };

function step(s: State, no: number): State {
  const o = s.orders.find((x) => x.no === no);
  const stage = o && nextStage(o);
  if (!o || !stage) return s;
  const now = s.now + (TAKES[stage] ?? 0);
  const due = stage === "cooking" ? now + 25 : o.due;
  const next: Order = { ...o, stage, due, paid: o.paid || stage === "done", closedAt: stage === "done" ? now : null };
  const text =
    stage === "cooking" ? `Order ${no} is accepted. ${o.mode === "Pickup" ? "Ready to collect" : "With you"} by about ${clock((due ?? now) + (o.mode === "Pickup" ? 0 : 15))}.`
    : stage === "ready" ? (o.mode === "Pickup" ? `Order ${no} is packed. Come and collect it.` : `Order ${no} is packed and waiting for the rider.`)
    : stage === "out" ? `Sanjay is on the way with order ${no}.${o.pay === "Cash" ? ` Please keep ${inr(orderTotal(o))} ready.` : ""}`
    : `Order ${no} is ${o.mode === "Pickup" ? "collected" : "delivered"}. Thank you, and see you again.`;
  const yours = o.who === YOU && o.source === "Direct";
  const title = { cooking: "Accepted", ready: "Packed", out: "On the way", done: o.mode === "Pickup" ? "Collected" : "Delivered" }[stage as "cooking"];
  return {
    ...s,
    now,
    orders: s.orders.map((x) => (x.no === no ? next : x)),
    messages: yours ? [...s.messages, { at: clock(now), text }] : s.messages,
    notice: yours ? { id: (s.notice?.id ?? 0) + 1, side: "phone", title, text } : s.notice,
  };
}

export function reducer(s: State, a: Action): State {
  const id = (s.notice?.id ?? 0) + 1;
  switch (a.type) {
    case "place": {
      const lines = a.lines.filter((l) => l.qty > 0 && !s.soldOut.includes(l.dish));
      if (!lines.length || s.closed) return s;
      const no = Math.max(...s.orders.map((o) => o.no)) + 1;
      const off = s.offers.includes(YOU) ? OFFER : 0;
      const o: Order = { no, who: YOU, source: "Direct", mode: a.mode, lines, off, pay: a.pay, paid: a.pay === "UPI", stage: "new", at: s.now, due: null, closedAt: null };
      const b = bill(lines, a.mode, off);
      return {
        ...s,
        orders: [o, ...s.orders],
        offers: b.off ? s.offers.filter((n) => n !== YOU) : s.offers,
        messages: [...s.messages, { at: clock(s.now), text: a.pay === "UPI" ? `We have your order ${no} and ${inr(b.total)} by UPI. We'll confirm it in a minute.` : `We have your order ${no}. Pay ${inr(b.total)} in cash. We'll confirm it in a minute.` }],
        notice: { id, side: "desk", title: `New order ${no}`, text: `${YOU}, ${inr(b.total)}, ${a.pay === "UPI" ? "paid by UPI" : "cash"}` },
      };
    }
    case "advance":
      return step(s, a.no);
    case "refuse": {
      const o = s.orders.find((x) => x.no === a.no);
      if (!o || o.stage !== "new") return s;
      const back = o.paid ? ` ${inr(orderTotal(o))} is on its way back to you.` : "";
      const text = `Sorry, we can't make order ${o.no} tonight.${back}`;
      return { ...s, orders: s.orders.map((x) => (x.no === a.no ? { ...x, stage: "refused", paid: false, closedAt: s.now } : x)), messages: o.who === YOU ? [...s.messages, { at: clock(s.now), text }] : s.messages, notice: o.who === YOU ? { id, side: "phone", title: "Order declined", text } : s.notice };
    }
    case "finish-all": {
      let next = s;
      for (const o of s.orders) for (let guard = 0; guard < 5 && nextStage(next.orders.find((x) => x.no === o.no)!); guard++) next = { ...step(next, o.no), now: next.now + 3 };
      return { ...next, now: Math.max(next.now, 1350) };
    }
    case "stock":
      return { ...s, soldOut: s.soldOut.includes(a.dish) ? s.soldOut.filter((d) => d !== a.dish) : [...s.soldOut, a.dish] };
    case "offer": {
      if (s.offers.includes(a.who)) return s;
      const text = `${inr(OFFER)} off your next order of ${inr(OFFER_FROM)} or more. Order from our own menu to use it.`;
      const yours = a.who === YOU;
      return { ...s, offers: [...s.offers, a.who], messages: yours ? [...s.messages, { at: clock(s.now), text }] : s.messages, notice: yours ? { id, side: "phone", title: "An offer for you", text } : s.notice };
    }
    case "close":
      return s.orders.some(isOpen) ? s : { ...s, closed: true };
    case "reset":
      return initial;
  }
}

/* ---------- What the owner reads off the day ---------- */
const counted = (s: State) => s.orders.filter((o) => o.stage !== "refused");
export function today(s: State) {
  const list = counted(s);
  const by = (f: (o: Order) => boolean) => sum(list.filter(f).map(orderTotal));
  return {
    orders: list.length,
    open: list.filter(isOpen).length,
    sales: by(() => true),
    upi: by((o) => o.pay === "UPI" && o.paid),
    cash: by((o) => o.pay === "Cash" && o.paid),
    cashDue: by((o) => o.pay === "Cash" && !o.paid),
    app: by((o) => o.pay === "App"),
    direct: by((o) => o.source === "Direct"),
    counter: by((o) => o.source === "Counter"),
  };
}
export function sold(s: State): Record<string, number> {
  const n: Record<string, number> = {};
  for (const o of counted(s)) for (const l of o.lines) n[l.dish] = (n[l.dish] ?? 0) + l.qty;
  return n;
}
/** Orders by the hour they came in, split by where they came from. */
export function hours(s: State) {
  return [12, 13, 14, 18, 19, 20, 21, 22].map((h) => {
    const at = counted(s).filter((o) => Math.floor(o.at / 60) === h);
    return { hour: `${h > 12 ? h - 12 : h}`, own: at.filter((o) => o.source !== "Delivery app").length, app: at.filter((o) => o.source === "Delivery app").length };
  });
}
export function customers(s: State) {
  const known = CUSTOMERS.map((c) => {
    const mine = counted(s).filter((o) => o.who === c.name);
    return { ...c, orders: c.past + mine.length, total: c.spent + sum(mine.map(orderTotal)), last: mine.length ? "Today" : c.last, today: mine };
  });
  return known.sort((a, b) => b.total - a.total);
}
/** The day's entry for the books. Delivery app orders are settled by the app, so they stand on their own line. */
export function dayEntry(s: State) {
  const t = today(s);
  const own = t.upi + t.cash;
  const taxable = round2(own / 1.05);
  const cgst = round2((own - taxable) / 2);
  const sgst = round2(own - taxable - cgst);
  return {
    debit: [["UPI, in your bank", t.upi], ["Cash in the drawer", t.cash], ["Delivery app, to be settled", t.app]] as [string, number][],
    credit: [["Food sales, own orders", taxable], ["CGST 2.5%", cgst], ["SGST 2.5%", sgst], ["Food sales through the app", t.app]] as [string, number][],
  };
}
