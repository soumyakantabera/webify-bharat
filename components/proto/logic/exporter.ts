import { round2, sum, type Message, type Notice } from "./shared";

/** Neel Handlooms, Panipat: quotes in the buyer's currency, advance, papers, shipment. All sample data and sample rates. */
export type Cur = "USD" | "EUR" | "GBP";
/** Rupees for one unit. Sample rates, fixed so the sums can be checked. */
export const RATE: Record<Cur, number> = { USD: 85, EUR: 92, GBP: 108 };
export const SIGN: Record<Cur, string> = { USD: "$", EUR: "€", GBP: "£" };
export const money = (n: number, c: Cur) => `${SIGN[c]}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export type Product = { id: string; name: string; note: string; inr: number; min: number; step: number };
export const PRODUCTS: Product[] = [
  { id: "throw", name: "Cotton throw", note: "130 × 170 cm, handwoven", inr: 680, min: 50, step: 50 },
  { id: "rug", name: "Flat-weave rug", note: "120 × 180 cm, cotton", inr: 1870, min: 20, step: 20 },
  { id: "runner", name: "Table runner", note: "35 × 180 cm, block print", inr: 340, min: 100, step: 50 },
  { id: "cushion", name: "Cushion cover", note: "45 × 45 cm, zip", inr: 255, min: 100, step: 50 },
];
export const product = (id: string) => PRODUCTS.find((p) => p.id === id)!;
/** Unit price in the buyer's money, to two decimals. The line total uses this rounded price, so the quote always adds up. */
export const unit = (id: string, c: Cur) => round2(product(id).inr / RATE[c]);
export const PAPERS = ["Commercial invoice", "Packing list", "Shipping bill", "Bill of lading"];
export const STAGES = ["Asked", "Quoted", "Advance paid", "Shipped", "Paid in full"];
export type Stage = 0 | 1 | 2 | 3 | 4;
export type Deal = { id: number; buyer: string; place: string; item: string; qty: number; cur: Cur; off: number; freight: number; stage: Stage; papers: string[]; inr: number };
/** 30% in advance, the rest against the bill of lading. The balance is what is left, so the two always make the total. */
export function quote(d: Deal) {
  const goods = round2(unit(d.item, d.cur) * d.qty);
  const off = round2((goods * d.off) / 100);
  const total = round2(goods - off + d.freight);
  const advance = round2(total * 0.3);
  return { goods, off, total, advance, balance: round2(total - advance) };
}
export type State = { deals: Deal[]; messages: Message[]; notice: Notice | null; next: number };
export const YOU = "Clara B.";
const D = (id: number, buyer: string, place: string, item: string, qty: number, cur: Cur, off: number, freight: number, stage: Stage, papers: string[], inr: number): Deal => ({ id, buyer, place, item, qty, cur, off, freight, stage, papers, inr });
const seed = [
  D(118, "Hartwell Home", "Leeds", "rug", 60, "GBP", 5, 210, 2, ["Commercial invoice"], 0),
  D(117, "Maison Petit", "Lyon", "cushion", 300, "EUR", 0, 140, 3, PAPERS, 0),
  D(116, "Oak & Linen", "Austin", "throw", 200, "USD", 3, 260, 4, PAPERS, 0),
];
/** Rupees received so far, at the sample rate. */
const received = (d: Deal) => { const q = quote(d); return Math.round((d.stage >= 4 ? q.total : d.stage >= 2 ? q.advance : 0) * RATE[d.cur]); };
export const initial: State = { deals: seed.map((d) => ({ ...d, inr: received(d) })), messages: [], notice: null, next: 119 };
export const bank = (s: State) => sum(s.deals.map((d) => d.inr));

export type Action =
  | { type: "ask"; item: string; qty: number; cur: Cur }
  | { type: "quote"; id: number; off: number; freight: number }
  | { type: "pay"; id: number }
  | { type: "paper"; id: number; paper: string }
  | { type: "ship"; id: number }
  | { type: "reset" };
export function reducer(s: State, a: Action): State {
  if (a.type === "reset") return initial;
  const tell = (side: Notice["side"], title: string, text: string): Notice => ({ id: (s.notice?.id ?? 0) + 1, side, title, text });
  const say = (text: string): Message[] => [{ at: "3:20 pm", text }, ...s.messages];
  if (a.type === "ask") {
    if (a.qty < product(a.item).min) return s;
    const d = D(s.next, YOU, "Hamburg", a.item, a.qty, a.cur, 0, 0, 0, [], 0);
    return { ...s, next: s.next + 1, deals: [d, ...s.deals], messages: say(`Thank you, Clara. We have your request for ${a.qty} × ${product(a.item).name.toLowerCase()} and will send a quote today.`), notice: tell("desk", "A new enquiry", `${a.qty} × ${product(a.item).name}, Hamburg`) };
  }
  const d = s.deals.find((x) => x.id === a.id);
  if (!d) return s;
  const yours = d.buyer === YOU;
  const put = (x: Deal) => s.deals.map((y) => (y === d ? { ...x, inr: received(x) } : y));
  const q = quote(d);
  switch (a.type) {
    case "quote": {
      if (d.stage !== 0) return s;
      const x: Deal = { ...d, off: Math.min(15, Math.max(0, a.off)), freight: Math.max(0, a.freight), stage: 1 };
      return { ...s, deals: put(x), messages: say(`Quote ${d.id}: ${money(quote(x).total, d.cur)} with sea freight to ${d.place}. 30% now, the rest after shipping.`), notice: tell("phone", "Your quote is ready", money(quote(x).total, d.cur)) };
    }
    case "pay": {
      if (d.stage !== 1 && d.stage !== 3) return s;
      const last = d.stage === 3;
      const amount = last ? q.balance : q.advance;
      const x: Deal = { ...d, stage: last ? 4 : 2 };
      return { ...s, deals: put(x), messages: yours ? say(last ? `Balance of ${money(amount, d.cur)} received. Your papers are released.` : `Advance of ${money(amount, d.cur)} received. Weaving starts tomorrow.`) : s.messages, notice: tell("desk", last ? "Balance received" : "Advance received", `${money(amount, d.cur)} from ${d.buyer}`) };
    }
    case "paper": {
      if (d.stage !== 2 || !PAPERS.includes(a.paper)) return s;
      return { ...s, deals: put({ ...d, papers: d.papers.includes(a.paper) ? d.papers.filter((p) => p !== a.paper) : [...d.papers, a.paper] }) };
    }
    case "ship": {
      if (d.stage !== 2 || d.papers.length < PAPERS.length) return s;
      return { ...s, deals: put({ ...d, stage: 3 }), messages: yours ? say(`Order ${d.id} left Mundra port. Balance ${money(q.balance, d.cur)}.`) : s.messages, notice: yours ? tell("phone", "Your order is at sea", `Balance ${money(q.balance, d.cur)}`) : tell("desk", "Shipped", `Order ${d.id} to ${d.place}`) };
    }
  }
}
