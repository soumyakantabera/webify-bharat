/** Helpers shared by the sample systems. Plain functions, no React, so they can be tested alone. */
export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const inr2 = (n: number) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const round2 = (n: number) => Math.round(n * 100) / 100;
export const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

/** Minutes after midnight, as a shop would say it: 1212 is "8:12 pm". */
export function clock(m: number) {
  const h = Math.floor(m / 60) % 24;
  return `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

export type Message = { at: string; text: string };
/** What just happened, and whose screen should announce it. */
export type Notice = { id: number; side: "phone" | "desk"; title: string; text: string };
