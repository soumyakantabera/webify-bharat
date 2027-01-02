import { round2, sum } from "./shared";

/** Rules behind the small samples in components/try. Plain functions, no React. */

/* ---------- Tax invoice ---------- */
export type BillLine = { name: string; hsn: string; rate: number; qty: number };
export const BILL: BillLine[] = [{ name: "Ball valve 20 mm", hsn: "8481", rate: 210, qty: 12 }, { name: "CPVC pipe 3 m", hsn: "3917", rate: 340, qty: 10 }];
/** 18% GST: half central and half state inside the seller's state, one integrated tax to any other. */
export function invoice(lines: BillLine[], sameState: boolean) {
  const net = sum(lines.map((l) => l.rate * l.qty));
  const tax: [string, number][] = sameState ? [["CGST 9%", round2(net * 0.09)], ["SGST 9%", round2(net * 0.09)]] : [["IGST 18%", round2(net * 0.18)]];
  return { net, tax, total: round2(net + sum(tax.map((t) => t[1]))) };
}

/* ---------- Ads ---------- */
export type Ad = { name: string; cost: number; spend: number };
/** `cost` is what one order has cost so far. The sample assumes it stays the same, which real ads do not promise. */
export const ADS: Ad[] = [{ name: "Weekend thali", cost: 165, spend: 1800 }, { name: "Party orders", cost: 235, spend: 1400 }, { name: "New menu", cost: 400, spend: 800 }];
export const adOrders = (a: Ad) => Math.floor(a.spend / a.cost);
export function adTotals(list: Ad[]) {
  const spent = sum(list.map((a) => a.spend)), orders = sum(list.map(adOrders));
  return { spent, orders, each: orders ? Math.round(spent / orders) : 0 };
}

/* ---------- One message to many ---------- */
export type Audience = { id: string; name: string; agreed: number; rates: [number, number, number] };
export const AUDIENCES: Audience[] = [
  { id: "all", name: "All regulars", agreed: 240, rates: [0.95, 0.75, 0.2] },
  { id: "quiet", name: "No order in 30 days", agreed: 80, rates: [0.95, 0.7, 0.15] },
  { id: "party", name: "Ordered for a party", agreed: 40, rates: [1, 0.9, 0.3] },
];
/** Sent, delivered, read, ordered: each a share of the one before it. */
export function results(a: Audience): [string, number][] {
  const got = Math.round(a.agreed * a.rates[0]), read = Math.round(got * a.rates[1]);
  return [["Sent", a.agreed], ["Delivered", got], ["Read", read], ["Ordered", Math.round(read * a.rates[2])]];
}

/* ---------- Near me: streets and walking distance ---------- */
export const ME: [number, number] = [96, 258];
/** People walk along streets, so distance is across plus up. One unit on the map is one metre. */
export const walk = ([x, y]: [number, number]) => Math.round((Math.abs(x - ME[0]) + Math.abs(y - ME[1])) / 10) * 10;
export const walkMins = (metres: number) => Math.max(1, Math.ceil(metres / 75));
