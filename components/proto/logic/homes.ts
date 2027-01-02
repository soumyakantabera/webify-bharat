import { inr, type Message, type Notice } from "./shared";

/** Banyan Court Homes, Bhubaneswar: flats, site visits, agents and follow-ups. All sample data. */
export type Kind = "2 BHK" | "3 BHK";
export const KINDS: Record<Kind, { size: string; base: number }> = { "2 BHK": { size: "980 sq ft", base: 4800000 }, "3 BHK": { size: "1,360 sq ft", base: 6900000 } };
export type Status = "free" | "held" | "sold";
export type Flat = { id: string; floor: number; kind: Kind; status: Status; who: string };
/** Each floor above the first adds ₹40,000. */
export const price = (f: Flat) => KINDS[f.kind].base + (f.floor - 1) * 40000;
export const TOKEN = 25000;
export const lakh = (n: number) => `₹${(n / 100000).toLocaleString("en-IN", { maximumFractionDigits: 2 })} lakh`;
/** The usual equal-instalment sum: loan, yearly rate, years. */
export function emi(loan: number, rate: number, years: number) {
  const r = rate / 1200, n = years * 12;
  return Math.round((loan * r * (1 + r) ** n) / ((1 + r) ** n - 1));
}
const TAKEN: Record<string, [Status, string]> = { "101": ["sold", "Mohan L."], "103": ["sold", "Farida K."], "202": ["sold", "Dev K."], "204": ["held", "Kavita R."], "301": ["sold", "Lata P."], "403": ["held", "Arun P."], "501": ["sold", "Joseph M."] };
export const FLATS: Flat[] = [1, 2, 3, 4, 5].flatMap((floor) => [1, 2, 3, 4].map((n): Flat => { const id = `${floor}0${n}`; return { id, floor, kind: n < 3 ? "2 BHK" : "3 BHK", status: TAKEN[id]?.[0] ?? "free", who: TAKEN[id]?.[1] ?? "" }; }));
export type Agent = "Rina" | "Sameer";
export const AGENTS: Agent[] = ["Rina", "Sameer"];
export const DAYS: [string, number][] = [["Wed", 6], ["Thu", 7], ["Fri", 8], ["Sat", 9], ["Sun", 10]];
export const TIMES = ["10:30 am", "12:00 pm", "3:00 pm", "4:30 pm"];
export type Visit = { id: number; who: string; flat: string; day: number; time: string; agent: Agent | null; done: boolean; from: string };
export type Lead = { who: string; from: string; wants: string; next: string; done: boolean };
export type State = { flats: Flat[]; visits: Visit[]; leads: Lead[]; messages: Message[]; notice: Notice | null; next: number };
export const YOU = "Nisha R.";
export const initial: State = {
  flats: FLATS,
  visits: [
    { id: 61, who: "Imran Q.", flat: "302", day: 0, time: "10:30 am", agent: "Rina", done: false, from: "Property portal" },
    { id: 62, who: "Tara S.", flat: "404", day: 0, time: "12:00 pm", agent: "Sameer", done: false, from: "Website" },
    { id: 63, who: "Vikram S.", flat: "201", day: 3, time: "10:30 am", agent: null, done: false, from: "Hoarding" },
  ],
  leads: [
    { who: "Sana M.", from: "Property portal", wants: "2 BHK, under ₹50 lakh", next: "Send the floor plan", done: false },
    { who: "Rohan T.", from: "Website", wants: "3 BHK, high floor", next: "Call before 6 pm", done: false },
    { who: "Anita B.", from: "Referral", wants: "2 BHK, ground or first floor", next: "Invite for Saturday", done: false },
  ],
  messages: [], notice: null, next: 64,
};
/** An agent can take one visit at a time. */
export const busy = (s: State, a: Agent, day: number, time: string, except?: number) => s.visits.some((v) => v.id !== except && !v.done && v.agent === a && v.day === day && v.time === time);
/** A time is open while at least one agent could still take it, counting visits nobody has been given yet. */
export const open = (s: State, day: number, time: string) => s.visits.filter((v) => !v.done && v.day === day && v.time === time).length < AGENTS.length;
export const when = (v: { day: number; time: string }) => `${DAYS[v.day][0]} ${DAYS[v.day][1]} Jan, ${v.time}`;
export type Action =
  | { type: "visit"; flat: string; day: number; time: string }
  | { type: "assign"; id: number; agent: Agent }
  | { type: "done"; id: number }
  | { type: "hold"; flat: string }
  | { type: "release"; flat: string }
  | { type: "follow"; who: string }
  | { type: "reset" };
export function reducer(s: State, a: Action): State {
  const tell = (side: Notice["side"], title: string, text: string): Notice => ({ id: (s.notice?.id ?? 0) + 1, side, title, text });
  const say = (text: string): Message[] => [{ at: "11:40 am", text }, ...s.messages];
  switch (a.type) {
    case "reset": return initial;
    case "visit": {
      if (!open(s, a.day, a.time) || s.visits.some((v) => v.who === YOU && !v.done)) return s;
      const v: Visit = { id: s.next, who: YOU, flat: a.flat, day: a.day, time: a.time, agent: null, done: false, from: "Website" };
      return { ...s, next: s.next + 1, visits: [v, ...s.visits], messages: say(`Your visit to flat ${a.flat} is booked: ${when(v)}. We will send the location and the agent's name.`), notice: tell("desk", "A site visit is booked", `${YOU}, flat ${a.flat}, ${when(v)}`) };
    }
    case "assign": {
      const v = s.visits.find((x) => x.id === a.id);
      if (!v || v.done || busy(s, a.agent, v.day, v.time, v.id)) return s;
      const yours = v.who === YOU;
      return { ...s, visits: s.visits.map((x) => (x === v ? { ...x, agent: a.agent } : x)), messages: yours ? say(`${a.agent} will meet you at the gate, ${when(v)}. Location: Banyan Court, Patia.`) : s.messages, notice: yours ? tell("phone", `${a.agent} will show you round`, when(v)) : tell("desk", `${a.agent} has the visit`, `${v.who}, ${when(v)}`) };
    }
    case "done": {
      const v = s.visits.find((x) => x.id === a.id);
      if (!v || !v.agent || v.done) return s;
      const yours = v.who === YOU;
      return { ...s, visits: s.visits.map((x) => (x === v ? { ...x, done: true } : x)), leads: [{ who: v.who, from: v.from, wants: `Saw flat ${v.flat}`, next: "Ask what they thought", done: false }, ...s.leads], messages: yours ? say(`Thank you for visiting. Flat ${v.flat} is still open. You can hold it for 7 days with ${inr(TOKEN)}.`) : s.messages, notice: yours ? tell("phone", "Thank you for visiting", "You can hold the flat for 7 days") : tell("desk", "Visit done", "Added to follow-ups") };
    }
    case "hold": {
      const f = s.flats.find((x) => x.id === a.flat);
      if (!f || f.status !== "free") return s;
      return { ...s, flats: s.flats.map((x) => (x === f ? { ...x, status: "held", who: YOU } : x)), messages: say(`Flat ${f.id} is held for you until 12 January. ${inr(TOKEN)} received. It comes back in full if you change your mind by then.`), notice: tell("desk", `Flat ${f.id} is held`, `${YOU}, ${inr(TOKEN)} received`) };
    }
    case "release": {
      const f = s.flats.find((x) => x.id === a.flat);
      if (!f || f.status !== "held") return s;
      return { ...s, flats: s.flats.map((x) => (x === f ? { ...x, status: "free", who: "" } : x)), messages: f.who === YOU ? say(`Flat ${f.id} is released and ${inr(TOKEN)} is on its way back.`) : s.messages, notice: tell(f.who === YOU ? "phone" : "desk", `Flat ${f.id} is free again`, `${inr(TOKEN)} goes back to ${f.who}`) };
    }
    case "follow": return { ...s, leads: s.leads.map((l) => (l.who === a.who ? { ...l, done: true } : l)) };
  }
}
export function sources(s: State): [string, number][] {
  const all = [...s.visits.filter((v) => !v.done).map((v) => v.from), ...s.leads.map((l) => l.from)];
  return [...new Set(all)].map((n): [string, number] => [n, all.filter((x) => x === n).length]).sort((a, b) => b[1] - a[1]);
}
