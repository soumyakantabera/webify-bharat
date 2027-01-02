import { inr, round2, sum, type Message, type Notice } from "./shared";

/** Sharma Kirana, Jaipur: repeat orders, packing, monthly accounts. All names, prices and tax rates are sample data. */
export type Group = "Staples" | "Oil and ghee" | "Snacks" | "Home care";
export type Item = { id: string; name: string; size: string; price: number; tax: 0 | 5 | 18; group: Group; from: string; low: number; sub?: string };
const T = (id: string, name: string, size: string, price: number, tax: Item["tax"], group: Group, from: string, low: number, sub?: string): Item => ({ id, name, size, price, tax, group, from, low, sub });
export const ITEMS: Item[] = [
  T("dal", "Toor dal", "1 kg", 165, 5, "Staples", "Mandi Traders", 10, "moong"),
  T("moong", "Moong dal", "1 kg", 140, 5, "Staples", "Mandi Traders", 8, "dal"),
  T("rice", "Basmati rice", "5 kg", 640, 5, "Staples", "Mandi Traders", 6, "sona"),
  T("sona", "Sona masoori rice", "5 kg", 410, 5, "Staples", "Mandi Traders", 6, "rice"),
  T("atta", "Wheat atta", "10 kg", 510, 5, "Staples", "Mandi Traders", 8),
  T("sugar", "Sugar", "1 kg", 48, 5, "Staples", "Mandi Traders", 12),
  T("milk", "Fresh milk", "1 L", 66, 0, "Staples", "City Dairy", 15),
  T("oil", "Sunflower oil", "1 L", 155, 5, "Oil and ghee", "Jaipur Oils", 8, "nut"),
  T("nut", "Groundnut oil", "1 L", 180, 5, "Oil and ghee", "Jaipur Oils", 6, "oil"),
  T("ghee", "Cow ghee", "500 ml", 340, 5, "Oil and ghee", "City Dairy", 5),
  T("tea", "Assam tea", "500 g", 270, 5, "Snacks", "City Wholesale", 6),
  T("bhujia", "Aloo bhujia", "400 g", 110, 5, "Snacks", "City Wholesale", 8),
  T("rusk", "Milk rusk", "300 g", 55, 5, "Snacks", "City Wholesale", 8),
  T("biscuit", "Glucose biscuits", "800 g", 90, 5, "Snacks", "City Wholesale", 10),
  T("soap", "Bath soap", "4 pack", 168, 5, "Home care", "City Wholesale", 8),
  T("powder", "Washing powder", "1 kg", 130, 18, "Home care", "City Wholesale", 8, "liquid"),
  T("liquid", "Dish wash liquid", "500 ml", 115, 18, "Home care", "City Wholesale", 6),
  T("mop", "Floor cleaner", "1 L", 199, 18, "Home care", "City Wholesale", 5),
];
export const GROUPS: Group[] = ["Staples", "Oil and ghee", "Snacks", "Home care"];
export const item = (id: string) => ITEMS.find((i) => i.id === id)!;
export type Basket = Record<string, number>;
export const LAST: Basket = { dal: 2, rice: 1, oil: 2, tea: 1 };
export const YOU = "Meena D.";

export type Line = { id: string; qty: number; packed: boolean; ask: "asked" | "yes" | "no" | null };
export type Stage = 0 | 1 | 2 | 3;
export const STAGES = ["To pack", "Packed", "Out", "Delivered"];
export type Order = { id: number; who: string; lines: Line[]; slot: string; pay: "UPI" | "Account"; paid: number; stage: Stage; at: number };
/** What the customer really gets: the substitute once they accept it, nothing if they decline. */
export const given = (l: Line) => (l.ask === "yes" ? item(item(l.id).sub!) : item(l.id));
export const lineTotal = (l: Line) => (l.ask === "no" ? 0 : given(l).price * l.qty);
export const orderTotal = (o: Order) => sum(o.lines.map(lineTotal));
export const basketTotal = (b: Basket) => sum(Object.entries(b).map(([id, q]) => item(id).price * q));
/** Money still to settle on a UPI order after a change: below zero goes back to the customer. */
export const gap = (o: Order) => (o.pay === "UPI" ? orderTotal(o) - o.paid : 0);
export const ready = (o: Order) => o.lines.every((l) => l.packed || l.ask === "no") && !o.lines.some((l) => l.ask === "asked");

export type Family = { name: string; limit: number; owed: number; due: string; late: boolean };
export type Regular = { name: string; days: number[]; basket: Basket };
/** Days since each order. Due means 28 days or more since the last one. */
export const DUE = 28;
export const isDue = (r: Regular) => r.days[0] >= DUE;

export type State = { now: number; stock: Record<string, number>; orders: Order[]; families: Family[]; regulars: Regular[]; reminded: string[]; taken: number; messages: Message[]; notice: Notice | null; next: number };
const L = (id: string, qty: number, packed = false): Line => ({ id, qty, packed, ask: null });
const O = (id: number, who: string, lines: Line[], slot: string, pay: Order["pay"], stage: Stage, at: number): Order => { const o: Order = { id, who, lines, slot, pay, paid: 0, stage, at }; return { ...o, paid: pay === "UPI" ? orderTotal(o) : 0 }; };
export const initial: State = {
  now: 995,
  stock: { dal: 24, moong: 15, rice: 9, sona: 12, atta: 7, sugar: 30, milk: 18, oil: 14, nut: 11, ghee: 4, tea: 9, bhujia: 16, rusk: 20, biscuit: 22, soap: 0, powder: 3, liquid: 12, mop: 9 },
  orders: [
    O(2207, "Arjun S.", [L("atta", 1, true), L("milk", 2), L("biscuit", 1)], "Today, 6 to 9 pm", "UPI", 0, 940),
    O(2206, "Farida K.", [L("dal", 1, true), L("sugar", 2, true), L("ghee", 1, true)], "Today, 6 to 9 pm", "Account", 1, 905),
    O(2205, "Joseph M.", [L("tea", 1, true), L("rusk", 2, true)], "Today, 12 to 3 pm", "UPI", 3, 690),
  ],
  families: [
    { name: YOU, limit: 5000, owed: 2100, due: "10 January", late: false },
    { name: "Farida K.", limit: 4000, owed: 3180, due: "10 January", late: false },
    { name: "Imran Q.", limit: 3000, owed: 2860, due: "28 December", late: true },
    { name: "Kavita R.", limit: 6000, owed: 1240, due: "10 January", late: false },
  ],
  regulars: [
    { name: YOU, days: [30, 62, 93], basket: LAST },
    { name: "Imran Q.", days: [29, 58, 88], basket: { atta: 1, oil: 2, sugar: 2 } },
    { name: "Kavita R.", days: [17, 46, 75], basket: { rice: 1, ghee: 1, tea: 1 } },
    { name: "Arjun S.", days: [0, 14, 29, 43, 58, 72, 87], basket: { atta: 1, milk: 2, biscuit: 1 } },
    { name: "Lata P.", days: [33, 54, 76], basket: { sona: 1, moong: 1, powder: 1 } },
  ],
  reminded: [], taken: 0, messages: [], notice: null, next: 2208,
};

export const owes = (s: State, who: string) => s.families.find((f) => f.name === who)!;
/** An account order is refused when it would pass the family's limit. */
export const onAccount = (s: State, who: string, total: number) => owes(s, who).owed + total <= owes(s, who).limit;

export type Action =
  | { type: "order"; basket: Basket; slot: string; pay: Order["pay"] }
  | { type: "pack"; order: number; item: string }
  | { type: "missing"; order: number; item: string }
  | { type: "answer"; order: number; item: string; yes: boolean }
  | { type: "forward"; order: number }
  | { type: "remind"; who: string }
  | { type: "take"; who: string; amount: number }
  | { type: "restock"; item: string }
  | { type: "reset" };

export function reducer(s: State, a: Action): State {
  const tell = (side: Notice["side"], title: string, text: string): Notice => ({ id: (s.notice?.id ?? 0) + 1, side, title, text });
  const say = (text: string): Message[] => [{ at: "4:35 pm", text }, ...s.messages];
  const order = "order" in a ? s.orders.find((o) => o.id === a.order) : undefined;
  const put = (o: Order) => s.orders.map((x) => (x.id === o.id ? o : x));
  switch (a.type) {
    case "reset": return initial;
    case "order": {
      const lines = Object.entries(a.basket).filter(([id, q]) => q > 0 && s.stock[id] >= q).map(([id, q]) => L(id, q));
      const total = sum(lines.map(lineTotal));
      if (!total || (a.pay === "Account" && !onAccount(s, YOU, total))) return s;
      const o: Order = { id: s.next, who: YOU, lines, slot: a.slot, pay: a.pay, paid: a.pay === "UPI" ? total : 0, stage: 0, at: s.now };
      return { ...s, next: s.next + 1, orders: [o, ...s.orders], families: a.pay === "Account" ? s.families.map((f) => (f.name === YOU ? { ...f, owed: f.owed + total } : f)) : s.families, regulars: s.regulars.map((r) => (r.name === YOU ? { ...r, days: [0, ...r.days] } : r)), messages: say(`Order ${o.id} received: ${inr(total)}, ${a.slot.toLowerCase()}.`), notice: tell("desk", `Order ${o.id} from Meena`, `${lines.length} items, ${inr(total)}`) };
    }
    case "pack": {
      if (!order || order.stage) return s;
      return { ...s, orders: put({ ...order, lines: order.lines.map((l) => (l.id === a.item && (!l.ask || l.ask === "yes") ? { ...l, packed: !l.packed } : l)) }) };
    }
    case "missing": {
      const l = order?.lines.find((x) => x.id === a.item);
      const sub = l && item(l.id).sub;
      if (!order || order.stage || !l || l.ask || !sub || s.stock[sub] < l.qty) return s;
      const yours = order.who === YOU;
      // Only the visitor's own phone can answer, so other customers' replies come straight back.
      const done = { ...order, lines: order.lines.map((x) => (x === l ? { ...x, packed: false, ask: yours ? ("asked" as const) : ("yes" as const) } : x)) };
      return { ...s, stock: { ...s.stock, [l.id]: 0 }, orders: put(done), messages: yours ? say(`${item(l.id).name} is finished. Is ${item(sub).name.toLowerCase()} all right? Answer in My orders.`) : s.messages, notice: yours ? tell("phone", "One item is finished", `${item(sub).name} instead?`) : tell("desk", `${order.who} said yes`, `${item(sub).name} instead`) };
    }
    case "answer": {
      const l = order?.lines.find((x) => x.id === a.item);
      if (!order || !l || l.ask !== "asked") return s;
      const was = orderTotal(order);
      const done = { ...order, lines: order.lines.map((x) => (x === l ? { ...x, ask: a.yes ? ("yes" as const) : ("no" as const) } : x)) };
      const change = orderTotal(done) - was;
      return { ...s, orders: put(done), families: order.pay === "Account" ? s.families.map((f) => (f.name === order.who ? { ...f, owed: f.owed + change } : f)) : s.families, notice: tell("desk", a.yes ? "Meena said yes" : "Meena said no", a.yes ? `Pack ${given({ ...l, ask: "yes" }).name.toLowerCase()} instead` : `Leave out ${item(l.id).name.toLowerCase()}`) };
    }
    case "forward": {
      if (!order || order.stage === 3 || (order.stage === 0 && !ready(order))) return s;
      const stage = (order.stage + 1) as Stage;
      const stock = { ...s.stock };
      if (stage === 1) for (const l of order.lines) if (l.ask !== "no") stock[given(l).id] = Math.max(0, stock[given(l).id] - l.qty);
      const yours = order.who === YOU;
      const g = gap(order);
      const text = ["", `Order ${order.id} is packed.${g < 0 ? ` ${inr(-g)} comes back to you by UPI.` : g > 0 ? ` ${inr(g)} more to pay at the door.` : ""}`, `Order ${order.id} is on its way with Ramesh.`, `Order ${order.id} delivered. Thank you, Meena.`][stage];
      return { ...s, stock, orders: put({ ...order, stage, lines: order.lines.map((l) => ({ ...l, packed: true })) }), messages: yours ? say(text) : s.messages, notice: yours ? tell("phone", STAGES[stage], text) : s.notice };
    }
    case "remind": {
      const r = s.regulars.find((x) => x.name === a.who);
      if (!r || !isDue(r) || s.reminded.includes(a.who)) return s;
      const text = `Time for your monthly list? Last time: ${Object.entries(r.basket).map(([id, q]) => `${q} ${item(id).name.toLowerCase()}`).join(", ")}. Order with one tap.`;
      return { ...s, reminded: [...s.reminded, a.who], messages: a.who === YOU ? say(text) : s.messages, notice: a.who === YOU ? tell("phone", "Sharma Kirana", "Time for your monthly list?") : tell("desk", "Reminder sent", `${a.who}, on WhatsApp`) };
    }
    case "take": {
      const f = s.families.find((x) => x.name === a.who);
      const amount = Math.min(a.amount, f?.owed ?? 0);
      if (!f || amount <= 0) return s;
      return { ...s, taken: s.taken + amount, families: s.families.map((x) => (x === f ? { ...x, owed: x.owed - amount, late: x.owed - amount > 0 && x.late } : x)), messages: a.who === YOU ? say(`${inr(amount)} received on your account. Balance ${inr(f.owed - amount)}.`) : s.messages, notice: tell(a.who === YOU ? "phone" : "desk", "Payment received", `${inr(amount)} from ${a.who}`) };
    }
    case "restock": return { ...s, stock: { ...s.stock, [a.item]: s.stock[a.item] + 20 } };
  }
}

/** Sales this month before today's deliveries, tax included, by rate. */
const SEED_SALES: Record<number, number> = { 0: 6336, 5: 84210, 18: 14160 };
/** Prices include tax, so the taxable value is the sale divided by one plus the rate. */
export function gst(s: State) {
  return ([0, 5, 18] as const).map((rate) => {
    const sales = SEED_SALES[rate] + sum(s.orders.filter((o) => o.stage === 3 && o.id > 2205).flatMap((o) => o.lines.filter((l) => l.ask !== "no" && given(l).tax === rate).map(lineTotal)));
    const taxable = round2(sales / (1 + rate / 100));
    return { rate, sales, taxable, tax: round2(sales - taxable) };
  });
}
export const toBuy = (s: State) => ITEMS.filter((i) => s.stock[i.id] <= i.low);
