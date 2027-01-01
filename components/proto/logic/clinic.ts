import { clock, inr, sum, type Message, type Notice } from "./shared";

/** Sunrise Dental, Pune: booking and front desk. All names, fees and visits are sample data. */
export type Doctor = "rao" | "bose";
export const DOCTORS: { id: Doctor; name: string; does: string; days: number[] }[] = [
  { id: "rao", name: "Dr. Rao", does: "General and root canal", days: [0, 1, 2, 3, 4] },
  { id: "bose", name: "Dr. Bose", does: "Children and cleaning", days: [0, 1, 3, 4] },
];
export const doctor = (id: Doctor) => DOCTORS.find((d) => d.id === id)!;
export const DAYS = [
  { short: "Tue", date: 5, name: "Tuesday 5 January" },
  { short: "Wed", date: 6, name: "Wednesday 6 January" },
  { short: "Thu", date: 7, name: "Thursday 7 January" },
  { short: "Fri", date: 8, name: "Friday 8 January" },
  { short: "Sat", date: 9, name: "Saturday 9 January" },
];
export type ServiceId = "checkup" | "cleaning" | "filling" | "canal" | "child";
export const SERVICES: { id: ServiceId; name: string; note: string; len: number; fee: number; by: Doctor[] }[] = [
  { id: "checkup", name: "Check-up", note: "Look, X-ray if needed, a plan in writing", len: 30, fee: 500, by: ["rao", "bose"] },
  { id: "cleaning", name: "Cleaning", note: "Scaling and polish", len: 30, fee: 800, by: ["rao", "bose"] },
  { id: "filling", name: "Filling", note: "One tooth, tooth-coloured", len: 60, fee: 1500, by: ["rao", "bose"] },
  { id: "canal", name: "Root canal visit", note: "One visit of a longer treatment", len: 60, fee: 2000, by: ["rao"] },
  { id: "child", name: "Child check-up", note: "Up to 12 years", len: 30, fee: 400, by: ["bose"] },
];
export const service = (id: ServiceId) => SERVICES.find((x) => x.id === id)!;
/** Two sittings a day, in minutes after midnight. */
export const SITTINGS: { name: string; from: number; to: number }[] = [
  { name: "Morning", from: 600, to: 780 },
  { name: "Evening", from: 960, to: 1140 },
];
export const STEP = 30;

export type Status = "booked" | "arrived" | "chair" | "done" | "noshow" | "cancelled";
export const STATUS: Record<Status, string> = { booked: "Booked", arrived: "Waiting", chair: "In the chair", done: "Done", noshow: "Did not come", cancelled: "Cancelled" };
export type Visit = { id: number; doctor: Doctor; day: number; at: number; patient: string; service: ServiceId; paid: "UPI" | "Cash" | null; status: Status; via: "Website" | "Phone" | "Walk-in"; note: string };
export type Patient = { name: string; phone: string; age: number; since: string; alert: string; past: [string, string, string][]; recall: string | null };

const V = (id: number, doctor: Doctor, day: number, at: number, patient: string, service: ServiceId, paid: Visit["paid"], status: Status, via: Visit["via"], note = ""): Visit => ({ id, doctor, day, at, patient, service, paid, status, via, note });
const SEED: Visit[] = [
  V(301, "rao", 0, 600, "Arun P.", "canal", "UPI", "chair", "Website", "Second visit, upper left"),
  V(302, "bose", 0, 600, "Aarav M.", "child", null, "arrived", "Phone", "First visit, nervous"),
  V(303, "rao", 0, 690, "Sana M.", "cleaning", "UPI", "booked", "Website"),
  V(304, "bose", 0, 720, "Nisha R.", "filling", "UPI", "booked", "Website"),
  V(305, "rao", 0, 990, "Joseph M.", "checkup", null, "booked", "Phone"),
  V(306, "bose", 0, 1020, "Lata P.", "cleaning", "UPI", "booked", "Website"),
  V(307, "rao", 0, 1080, "Dev K.", "filling", "UPI", "booked", "Website"),
  V(311, "rao", 1, 630, "Imran Q.", "checkup", "UPI", "booked", "Website"),
  V(312, "bose", 1, 600, "Tara S.", "child", null, "booked", "Phone"),
  V(313, "rao", 1, 960, "Meena D.", "canal", "UPI", "booked", "Website"),
  V(314, "bose", 1, 1020, "Rohan T.", "cleaning", null, "booked", "Phone"),
  V(321, "rao", 2, 600, "Farida K.", "filling", "UPI", "booked", "Website"),
  V(322, "rao", 2, 1020, "Arun P.", "canal", null, "booked", "Phone", "Third visit"),
  V(331, "rao", 3, 720, "Kavita R.", "cleaning", "UPI", "booked", "Website"),
  V(332, "bose", 3, 960, "Anita B.", "checkup", null, "booked", "Phone"),
  V(341, "rao", 4, 600, "Mohan L.", "canal", "UPI", "booked", "Website"),
  V(342, "bose", 4, 630, "Sneha G.", "child", "UPI", "booked", "Website"),
  V(343, "rao", 4, 660, "Vikram S.", "checkup", null, "booked", "Phone"),
];
export const YOU = "Ritu S.";
export const PATIENTS: Patient[] = [
  { name: "Arun P.", phone: "98220 xxx19", age: 46, since: "2024", alert: "Diabetic", past: [["29 Dec", "Root canal, first visit", "₹2,000"], ["18 Dec", "Check-up and X-ray", "₹500"]], recall: null },
  { name: "Joseph M.", phone: "98501 xxx72", age: 58, since: "2023", alert: "Takes blood thinners", past: [["6 Jul", "Cleaning", "₹800"], ["4 Jan 2026", "Filling", "₹1,500"]], recall: "Cleaning due on 6 January" },
  { name: "Lata P.", phone: "97650 xxx34", age: 39, since: "2025", alert: "", past: [["3 Jul", "Cleaning", "₹800"]], recall: null },
  { name: "Ritu S.", phone: "98300 xxx41", age: 33, since: "2026", alert: "Penicillin allergy", past: [["2 Jul", "Cleaning", "₹800"]], recall: "Cleaning due since 2 January" },
  { name: "Sana M.", phone: "90110 xxx88", age: 27, since: "2026", alert: "", past: [["30 Jun", "Check-up", "₹500"]], recall: null },
];

const ends = (v: { at: number; service: ServiceId }) => v.at + service(v.service).len;
export const holds = (v: Visit) => v.status !== "cancelled";
/** Free when the doctor sits that day, the visit fits inside one sitting, it is still to come and nobody else has the time. */
export function isFree(s: State, d: Doctor, day: number, at: number, len: number, except?: number) {
  if (!doctor(d).days.includes(day)) return false;
  if (!SITTINGS.some((x) => at >= x.from && at + len <= x.to)) return false;
  if (day === 0 && at <= s.now) return false;
  return !s.visits.some((v) => v.id !== except && holds(v) && v.doctor === d && v.day === day && at < ends(v) && at + len > v.at);
}
export const TIMES = SITTINGS.map((x) => ({ name: x.name, times: Array.from({ length: (x.to - x.from) / STEP }, (_, i) => x.from + i * STEP) }));
/** "Any dentist" takes the first one who can do the work at that time. */
export const whoCan = (s: State, want: Doctor | "any", sv: ServiceId, day: number, at: number, except?: number) =>
  service(sv).by.find((d) => (want === "any" || want === d) && isFree(s, d, day, at, service(sv).len, except)) ?? null;
export const openSlots = (s: State, day: number) => sum(DOCTORS.map((d) => TIMES.flatMap((t) => t.times).filter((t) => isFree(s, d.id, day, t, STEP)).length));

export type Rules = { evening: boolean; twoHours: boolean; recall: boolean };
export type State = { now: number; visits: Visit[]; rules: Rules; recalled: string[]; messages: Message[]; notice: Notice | null };
export const initial: State = { now: 610, visits: SEED, rules: { evening: true, twoHours: true, recall: true }, recalled: [], messages: [], notice: null };

export type Action =
  | { type: "book"; want: Doctor | "any"; service: ServiceId; day: number; at: number; pay: "UPI" | "Cash"; note: string }
  | { type: "move"; id: number; day: number; at: number }
  | { type: "cancel"; id: number }
  | { type: "status"; id: number; to: "arrived" | "chair" | "done" | "noshow" }
  | { type: "walkin"; doctor: Doctor; day: number; at: number }
  | { type: "rule"; rule: keyof Rules }
  | { type: "recall"; who: string }
  | { type: "reset" };

const when = (day: number, at: number) => `${DAYS[day].short} ${DAYS[day].date} Jan, ${clock(at)}`;
export function reducer(s: State, a: Action): State {
  const id = (s.notice?.id ?? 0) + 1;
  const nextId = Math.max(...s.visits.map((v) => v.id)) + 1;
  const say = (text: string): Message[] => [...s.messages, { at: clock(s.now), text }];
  switch (a.type) {
    case "book": {
      const d = whoCan(s, a.want, a.service, a.day, a.at);
      if (!d) return s;
      const sv = service(a.service);
      const v: Visit = { id: nextId, doctor: d, day: a.day, at: a.at, patient: YOU, service: a.service, paid: a.pay === "UPI" ? "UPI" : null, status: "booked", via: "Website", note: a.note };
      return {
        ...s,
        visits: [...s.visits, v],
        messages: say(`Booked: ${sv.name.toLowerCase()} with ${doctor(d).name}, ${when(a.day, a.at)}. ${a.pay === "UPI" ? `${inr(sv.fee)} received.` : `${inr(sv.fee)} to pay at the clinic.`}`),
        notice: { id, side: "desk", title: "New booking", text: `${YOU}, ${sv.name.toLowerCase()}, ${when(a.day, a.at)}` },
      };
    }
    case "move": {
      const v = s.visits.find((x) => x.id === a.id);
      if (!v || v.status !== "booked") return s;
      const d = whoCan(s, v.doctor, v.service, a.day, a.at, v.id) ?? whoCan(s, "any", v.service, a.day, a.at, v.id);
      if (!d) return s;
      return { ...s, visits: s.visits.map((x) => (x.id === a.id ? { ...x, day: a.day, at: a.at, doctor: d } : x)), messages: say(`Moved to ${when(a.day, a.at)} with ${doctor(d).name}. Nothing more to pay.`), notice: { id, side: "desk", title: "Visit moved", text: `${v.patient}, now ${when(a.day, a.at)}` } };
    }
    case "cancel": {
      const v = s.visits.find((x) => x.id === a.id);
      if (!v || v.status !== "booked") return s;
      const back = v.paid ? ` ${inr(service(v.service).fee)} is on its way back to you.` : "";
      return { ...s, visits: s.visits.map((x) => (x.id === a.id ? { ...x, status: "cancelled", paid: null } : x)), messages: say(`Your visit on ${when(v.day, v.at)} is cancelled.${back}`), notice: { id, side: "desk", title: "Visit cancelled", text: `${v.patient}, ${when(v.day, v.at)} is open again` } };
    }
    case "status": {
      const v = s.visits.find((x) => x.id === a.id);
      const ok: Record<typeof a.to, Status[]> = { arrived: ["booked"], chair: ["arrived"], done: ["chair"], noshow: ["booked"] };
      if (!v || !ok[a.to].includes(v.status)) return s;
      const yours = v.patient === YOU;
      const sv = service(v.service);
      const text = a.to === "done" ? `Thank you for coming. Your receipt for ${inr(sv.fee)} is attached.` : a.to === "noshow" ? "We missed you today. Reply here and we'll find another time." : a.to === "arrived" ? "You're checked in. We'll call you shortly." : "";
      return { ...s, visits: s.visits.map((x) => (x.id === a.id ? { ...x, status: a.to, paid: a.to === "done" ? x.paid ?? "Cash" : x.paid } : x)), messages: yours && text ? say(text) : s.messages, notice: yours && text ? { id, side: "phone", title: STATUS[a.to], text } : s.notice };
    }
    case "walkin":
      if (!isFree(s, a.doctor, a.day, a.at, STEP)) return s;
      return { ...s, visits: [...s.visits, { id: nextId, doctor: a.doctor, day: a.day, at: a.at, patient: `Walk-in ${nextId - 342}`, service: service("checkup").by.includes(a.doctor) ? "checkup" : "child", paid: null, status: "booked", via: "Walk-in", note: "" }] };
    case "rule":
      return { ...s, rules: { ...s.rules, [a.rule]: !s.rules[a.rule] } };
    case "recall": {
      if (s.recalled.includes(a.who)) return s;
      const text = "It's six months since your last cleaning. Pick a time that suits you, right here.";
      const yours = a.who === YOU;
      return { ...s, recalled: [...s.recalled, a.who], messages: yours ? say(text) : s.messages, notice: yours ? { id, side: "phone", title: "Time for a cleaning", text } : s.notice };
    }
    case "reset":
      return initial;
  }
}

/* ---------- What reception reads off the day ---------- */
export function dayFigures(s: State, day: number) {
  const list = s.visits.filter((v) => v.day === day && holds(v));
  const fee = (v: Visit) => service(v.service).fee;
  return {
    visits: list.length,
    open: openSlots(s, day),
    received: sum(list.filter((v) => v.paid && v.status !== "noshow").map(fee)),
    due: sum(list.filter((v) => !v.paid && v.status !== "noshow").map(fee)),
    missed: list.filter((v) => v.status === "noshow").length,
  };
}
export type Reminder = { key: string; day: number; at: number; who: string; text: string; sent: boolean };
/** Built from the calendar and the rules, so a moved or cancelled visit moves or drops its reminders too. */
export function reminders(s: State): Reminder[] {
  const out: Reminder[] = [];
  for (const v of s.visits) {
    if (v.status !== "booked") continue;
    const name = `${service(v.service).name.toLowerCase()}, ${clock(v.at)}`;
    // Someone who books now for today has just had the confirmation, so no reminder is due.
    const fresh = v.id > SEED[SEED.length - 1].id && v.day === 0;
    if (s.rules.evening && !fresh) out.push({ key: `${v.id}-e`, day: v.day - 1, at: 1110, who: v.patient, text: `Tomorrow: ${name} with ${doctor(v.doctor).name}`, sent: v.day === 0 });
    if (s.rules.twoHours && !(fresh && v.at - 120 <= s.now)) out.push({ key: `${v.id}-h`, day: v.day, at: v.at - 120, who: v.patient, text: `Today: ${name}. Reply 1 to confirm`, sent: v.day === 0 && v.at - 120 <= s.now });
  }
  return out.sort((a, b) => a.day - b.day || a.at - b.at);
}
