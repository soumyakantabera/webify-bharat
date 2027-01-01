import { inr, round2, sum, type Message, type Notice } from "./shared";

/** Gupta Traders, Ludhiana: dealer orders, stock, dispatch and books. All names, prices and orders are sample data. */
export type Tier = "A" | "B" | "C";
export const TIERS: Record<Tier, number> = { A: 12, B: 8, C: 4 };
export const SLAB = { from: 10, off: 3 };
export const GST = 18;
export type Sku = { id: string; name: string; group: "Valves" | "Taps" | "Fittings"; pack: number; list: number; min: number };
export const SKUS: Sku[] = [
  { id: "GT-104", name: "Brass valve 1/2 in", group: "Valves", pack: 20, list: 2500, min: 2 },
  { id: "GT-118", name: "Ball valve 3/4 in", group: "Valves", pack: 12, list: 2300, min: 2 },
  { id: "GT-131", name: "Gate valve 1 in", group: "Valves", pack: 10, list: 3200, min: 1 },
  { id: "GT-160", name: "Bib cock, long body", group: "Taps", pack: 24, list: 4100, min: 1 },
  { id: "GT-168", name: "Pillar cock", group: "Taps", pack: 12, list: 3600, min: 1 },
  { id: "GT-220", name: "PTFE tape", group: "Fittings", pack: 100, list: 1000, min: 1 },
  { id: "GT-236", name: "Brass nipple 1/2 in", group: "Fittings", pack: 50, list: 1400, min: 2 },
];
export const sku = (id: string) => SKUS.find((x) => x.id === id)!;

export type DealerId = "verma" | "khan" | "shree" | "nair";
export type Account = { id: DealerId; name: string; city: string; state: string; tier: Tier; limit: number; due: number; overdue: number };
export const HOME_STATE = "Punjab";
export type Line = { sku: string; qty: number; rate: number };
/** A rate depends on the dealer's tier, and drops again when a line is 10 boxes or more. */
export const rateFor = (id: string, tier: Tier, qty: number) => Math.round(sku(id).list * (1 - (TIERS[tier] + (qty >= SLAB.from ? SLAB.off : 0)) / 100));
export type Bill = { goods: number; cgst: number; sgst: number; igst: number; total: number };
/** Inside Punjab the tax is split into CGST and SGST; to another state it is IGST. */
export function bill(lines: Line[], state: string): Bill {
  const goods = sum(lines.map((l) => l.qty * l.rate));
  const tax = round2((goods * GST) / 100);
  const local = state === HOME_STATE;
  const half = round2(tax / 2);
  return { goods, cgst: local ? half : 0, sgst: local ? round2(tax - half) : 0, igst: local ? 0 : tax, total: round2(goods + tax) };
}

export const STAGES = ["To confirm", "In production", "Packing", "On the way", "Delivered"] as const;
export type StageNo = 0 | 1 | 2 | 3 | 4;
export type Order = { no: number; dealer: DealerId; lines: Line[]; pay: "Credit" | "UPI"; stage: StageNo; day: string; lr: string | null; transport: string | null; invoice: number | null };
export type Stock = Record<string, { hand: number; low: number }>;
export type Voucher = { no: string; kind: "Sales" | "Receipt"; who: string; amount: number; posted: boolean };
export type Entry = { day: string; what: string; debit: number; credit: number };

const R = (d: Tier, id: string, qty: number): Line => ({ sku: id, qty, rate: rateFor(id, d, qty) });
const ACCOUNTS: Account[] = [
  { id: "verma", name: "Verma Hardware", city: "Patiala", state: "Punjab", tier: "B", limit: 200000, due: 112400, overdue: 0 },
  { id: "khan", name: "Khan Sanitary", city: "Amritsar", state: "Punjab", tier: "A", limit: 400000, due: 186500, overdue: 12 },
  { id: "shree", name: "Shree Tools", city: "Jaipur", state: "Rajasthan", tier: "C", limit: 100000, due: 41300, overdue: 0 },
  { id: "nair", name: "Nair & Sons", city: "Kochi", state: "Kerala", tier: "B", limit: 250000, due: 63720, overdue: 31 },
];
const SEED: Order[] = [
  { no: 217, dealer: "khan", lines: [R("A", "GT-160", 12), R("A", "GT-220", 10)], pay: "Credit", stage: 1, day: "4 Jan", lr: null, transport: null, invoice: null },
  { no: 216, dealer: "shree", lines: [R("C", "GT-131", 4), R("C", "GT-236", 4)], pay: "UPI", stage: 2, day: "4 Jan", lr: null, transport: null, invoice: null },
  { no: 215, dealer: "nair", lines: [R("B", "GT-168", 8), R("B", "GT-104", 6)], pay: "Credit", stage: 3, day: "2 Jan", lr: "LR 88231", transport: "Green Roadlines", invoice: 231 },
  { no: 214, dealer: "verma", lines: [R("B", "GT-104", 6), R("B", "GT-118", 4)], pay: "Credit", stage: 4, day: "28 Dec", lr: "LR 88102", transport: "Punjab Carriers", invoice: 230 },
];
export const ME: DealerId = "verma";
export type State = { accounts: Account[]; orders: Order[]; stock: Stock; vouchers: Voucher[]; ledger: Entry[]; messages: Message[]; notice: Notice | null; invoiceNo: number };
export const initial: State = {
  accounts: ACCOUNTS,
  orders: SEED,
  stock: { "GT-104": { hand: 42, low: 20 }, "GT-118": { hand: 9, low: 12 }, "GT-131": { hand: 18, low: 8 }, "GT-160": { hand: 6, low: 10 }, "GT-168": { hand: 22, low: 10 }, "GT-220": { hand: 64, low: 25 }, "GT-236": { hand: 30, low: 12 } },
  vouchers: [{ no: "INV-0231", kind: "Sales", who: "Nair & Sons", amount: bill(SEED[2].lines, "Kerala").total, posted: true }, { no: "INV-0230", kind: "Sales", who: "Verma Hardware", amount: bill(SEED[3].lines, "Punjab").total, posted: true }],
  ledger: [
    { day: "1 Dec", what: "Opening balance", debit: round2(112400 + 20000 - bill(SEED[3].lines, "Punjab").total), credit: 0 },
    { day: "12 Dec", what: "UPI received", debit: 0, credit: 20000 },
    { day: "28 Dec", what: "INV-0230", debit: bill(SEED[3].lines, "Punjab").total, credit: 0 },
  ],
  messages: [],
  notice: null,
  invoiceNo: 231,
};
export const account = (s: State, id: DealerId) => s.accounts.find((a) => a.id === id)!;

/** Boxes promised to orders that are confirmed but have not left yet. */
export const reserved = (s: State, id: string) => sum(s.orders.filter((o) => o.stage === 1 || o.stage === 2).flatMap((o) => o.lines.filter((l) => l.sku === id).map((l) => l.qty)));
export const free = (s: State, id: string) => s.stock[id].hand - reserved(s, id);
/** What is missing before this order can be packed. */
export const short = (s: State, o: Order) => o.lines.flatMap((l) => {
  const others = reserved(s, l.sku) - (o.stage === 1 || o.stage === 2 ? l.qty : 0);
  const gap = l.qty - Math.max(0, s.stock[l.sku].hand - others);
  return gap > 0 ? [{ sku: l.sku, gap }] : [];
});
export const orderTotal = (s: State, o: Order) => bill(o.lines, account(s, o.dealer).state).total;
/** Unpaid invoices plus every order that is not invoiced yet. An order paid by UPI has already lowered the dues, so it nets to zero. */
export const used = (s: State, id: DealerId) => round2(account(s, id).due + sum(s.orders.filter((o) => o.dealer === id && o.stage < 3).map((o) => orderTotal(s, o))));
export const room = (s: State, id: DealerId) => round2(Math.max(0, account(s, id).limit - used(s, id)));

export type Action =
  | { type: "place"; cart: Record<string, number>; pay: "Credit" | "UPI" }
  | { type: "confirm"; no: number }
  | { type: "made"; no: number }
  | { type: "dispatch"; no: number; transport: string; lr: string }
  | { type: "received"; no: number }
  | { type: "pay"; amount: number }
  | { type: "tier"; id: DealerId; tier: Tier }
  | { type: "stock"; sku: string; add: number }
  | { type: "post" }
  | { type: "reset" };

export function cartLines(s: State, cart: Record<string, number>): Line[] {
  const tier = account(s, ME).tier;
  return SKUS.filter((k) => (cart[k.id] ?? 0) > 0).map((k) => ({ sku: k.id, qty: cart[k.id], rate: rateFor(k.id, tier, cart[k.id]) }));
}

export function reducer(s: State, a: Action): State {
  const id = (s.notice?.id ?? 0) + 1;
  const say = (text: string): Message[] => [...s.messages, { at: "Today", text }];
  const find = (no: number) => s.orders.find((o) => o.no === no);
  const put = (o: Order) => s.orders.map((x) => (x.no === o.no ? o : x));
  const tell = (o: Order, title: string, text: string) => (o.dealer === ME ? { messages: say(text), notice: { id, side: "phone", title, text } as Notice } : {});
  switch (a.type) {
    case "place": {
      const lines = cartLines(s, a.cart);
      if (!lines.length || lines.some((l) => l.qty < sku(l.sku).min)) return s;
      const me = account(s, ME);
      const b = bill(lines, me.state);
      if (a.pay === "Credit" && b.total > room(s, ME)) return s;
      const no = Math.max(...s.orders.map((o) => o.no)) + 1;
      const o: Order = { no, dealer: ME, lines, pay: a.pay, stage: 0, day: "Today", lr: null, transport: null, invoice: null };
      const receipt: Voucher[] = a.pay === "UPI" ? [{ no: `RCT-${no}`, kind: "Receipt", who: me.name, amount: b.total, posted: false }] : [];
      return {
        ...s,
        orders: [o, ...s.orders],
        vouchers: [...receipt, ...s.vouchers],
        ledger: a.pay === "UPI" ? [...s.ledger, { day: "Today", what: `UPI for D-${no}`, debit: 0, credit: b.total }] : s.ledger,
        accounts: a.pay === "UPI" ? s.accounts.map((x) => (x.id === ME ? { ...x, due: round2(x.due - b.total) } : x)) : s.accounts,
        messages: say(`Order D-${no} for ${inr(b.total)} has reached us. ${a.pay === "UPI" ? "Payment received." : "It is on your credit."}`),
        notice: { id, side: "desk", title: `New order D-${no}`, text: `${me.name}, ${inr(b.total)}, ${a.pay === "UPI" ? "paid by UPI" : "on credit"}` },
      };
    }
    case "confirm": {
      const o = find(a.no);
      if (!o || o.stage !== 0) return s;
      const gaps = short(s, o);
      const next: Order = { ...o, stage: gaps.length ? 1 : 2 };
      const text = gaps.length ? `D-${o.no} is confirmed. ${gaps.map((g) => `${g.gap} boxes of ${sku(g.sku).name.toLowerCase()}`).join(" and ")} are being made, so it leaves in 3 days.` : `D-${o.no} is confirmed. Everything is in stock and it leaves tomorrow.`;
      return { ...s, orders: put(next), ...tell(o, "Confirmed", text) };
    }
    case "made": {
      const o = find(a.no);
      if (!o || o.stage !== 1) return s;
      const stock = { ...s.stock };
      for (const g of short(s, o)) stock[g.sku] = { ...stock[g.sku], hand: stock[g.sku].hand + g.gap };
      return { ...s, stock, orders: put({ ...o, stage: 2 }), ...tell(o, "Ready to pack", `D-${o.no} is made and being packed.`) };
    }
    case "dispatch": {
      const o = find(a.no);
      if (!o || o.stage !== 2 || short(s, o).length || !a.lr.trim()) return s;
      const acc = account(s, o.dealer);
      const total = orderTotal(s, o);
      const invoice = s.invoiceNo + 1;
      const no = `INV-0${invoice}`;
      const stock = { ...s.stock };
      for (const l of o.lines) stock[l.sku] = { ...stock[l.sku], hand: stock[l.sku].hand - l.qty };
      return {
        ...s,
        stock,
        invoiceNo: invoice,
        orders: put({ ...o, stage: 3, lr: a.lr.trim(), transport: a.transport, invoice }),
        accounts: s.accounts.map((x) => (x.id === acc.id ? { ...x, due: round2(x.due + total) } : x)),
        vouchers: [{ no, kind: "Sales", who: acc.name, amount: total, posted: false }, ...s.vouchers],
        ledger: o.dealer === ME ? [...s.ledger, { day: "Today", what: no, debit: total, credit: 0 }] : s.ledger,
        ...tell(o, "On the way", `D-${o.no} left by ${a.transport}, ${a.lr.trim()}. Invoice ${no} is attached.`),
      };
    }
    case "received": {
      const o = find(a.no);
      if (!o || o.stage !== 3) return s;
      return { ...s, orders: put({ ...o, stage: 4 }), notice: { id, side: "desk", title: `D-${o.no} received`, text: `${account(s, o.dealer).name} has confirmed the goods` } };
    }
    case "pay": {
      const me = account(s, ME);
      const amount = round2(Math.min(a.amount, me.due));
      if (amount <= 0) return s;
      const no = `RCT-${500 + s.vouchers.length}`;
      return { ...s, accounts: s.accounts.map((x) => (x.id === ME ? { ...x, due: round2(x.due - amount) } : x)), vouchers: [{ no, kind: "Receipt", who: me.name, amount, posted: false }, ...s.vouchers], ledger: [...s.ledger, { day: "Today", what: "UPI received", debit: 0, credit: amount }], messages: say(`${inr(amount)} received. Thank you.`), notice: { id, side: "desk", title: `${inr(amount)} received`, text: `${me.name}, by UPI against dues` } };
    }
    case "tier": {
      const yours = a.id === ME;
      const text = `Your price list is now tier ${a.tier}: ${TIERS[a.tier]}% below list price.`;
      if (account(s, a.id).tier === a.tier) return s;
      return { ...s, accounts: s.accounts.map((x) => (x.id === a.id ? { ...x, tier: a.tier } : x)), ...(yours ? { messages: say(text), notice: { id, side: "phone", title: "New prices", text } as Notice } : {}) };
    }
    case "stock":
      return { ...s, stock: { ...s.stock, [a.sku]: { ...s.stock[a.sku], hand: s.stock[a.sku].hand + a.add } } };
    case "post":
      return { ...s, vouchers: s.vouchers.map((v) => ({ ...v, posted: true })) };
    case "reset":
      return initial;
  }
}
export const balance = (s: State) => round2(sum(s.ledger.map((e) => e.debit - e.credit)));
