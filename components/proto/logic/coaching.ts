import { inr, sum, type Message, type Notice } from "./shared";

/** Bright Path Classes, Lucknow: demo classes, admissions, fees in instalments, attendance. All sample data. */
export type CourseId = "c9" | "c10" | "c12";
export const COURSES: { id: CourseId; name: string; note: string; fee: number; parts: number }[] = [
  { id: "c9", name: "Class 9", note: "Maths and Science", fee: 24000, parts: 4 },
  { id: "c10", name: "Class 10", note: "Maths and Science", fee: 30000, parts: 4 },
  { id: "c12", name: "Class 12", note: "Physics", fee: 20000, parts: 3 },
];
export const course = (id: CourseId) => COURSES.find((c) => c.id === id)!;
/** Whole rupees that always add up to the fee. What does not divide goes into the first instalment. */
export function split(fee: number, parts: number) {
  const each = Math.floor(fee / parts);
  return Array.from({ length: parts }, (_, i) => (i ? each : fee - each * (parts - 1)));
}
export type BatchId = "9m" | "10e" | "10m" | "12e";
export const BATCHES: { id: BatchId; course: CourseId; days: string; time: string; teacher: string; seats: number; others: number }[] = [
  { id: "9m", course: "c9", days: "Mon, Wed, Fri", time: "4 to 5:30 pm", teacher: "Ms. Iyer", seats: 20, others: 13 },
  { id: "10e", course: "c10", days: "Tue, Thu, Sat", time: "5 to 6:30 pm", teacher: "Mr. Khan", seats: 20, others: 14 },
  { id: "10m", course: "c10", days: "Mon, Wed, Fri", time: "6 to 7:30 pm", teacher: "Ms. Iyer", seats: 20, others: 17 },
  { id: "12e", course: "c12", days: "Tue, Thu", time: "7 to 8:30 pm", teacher: "Mr. Das", seats: 15, others: 9 },
];
export const batch = (id: BatchId) => BATCHES.find((b) => b.id === id)!;
export const YOU = "Anya S.";
export const PARENT = "Ritu S.";

/** The sample day is Tuesday 5 January 2027. Dates are kept as days before or after it. */
export const date = (d: number) => new Date(Date.UTC(2027, 0, 5 + d)).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
export const DEMO_DAYS: [number, string][] = [[1, "Wed"], [2, "Thu"], [3, "Fri"], [4, "Sat"]];

export type Stage = 0 | 1 | 2 | 3;
export const STAGES = ["Enquiry", "Booked", "Demo done", "Admitted"];
export type Lead = { id: number; name: string; batch: BatchId; stage: Stage; demo: number | null; next: string };
export type Student = { id: number; name: string; batch: BatchId; parts: number[]; due: number[]; receipts: (number | null)[] };
export type State = { leads: Lead[]; students: Student[]; absent: Record<number, boolean>; marked: BatchId[]; reminded: string[]; receipt: number; taken: number; messages: Message[]; notice: Notice | null };

const S = (id: number, name: string, b: BatchId, paid: number): Student => {
  const c = course(batch(b).course);
  const due = [-150, -88, -26, 64].slice(0, c.parts);
  return { id, name, batch: b, parts: split(c.fee, c.parts), due, receipts: due.map((_, i) => (i < paid ? 400 + id * 4 + i : null)) };
};
export const initial: State = {
  leads: [
    { id: 1, name: "Rohan T.", batch: "10e", stage: 0, demo: null, next: "Call today" },
    { id: 2, name: "Sneha G.", batch: "9m", stage: 1, demo: 1, next: "Demo on 6 Jan" },
    { id: 3, name: "Vikram S.", batch: "12e", stage: 2, demo: -1, next: "Ask for a decision" },
  ],
  students: [S(11, "Aarav M.", "9m", 3), S(12, "Diya K.", "9m", 2), S(13, "Kabir J.", "10e", 3), S(14, "Meher A.", "10e", 2), S(15, "Nisha R.", "10e", 3), S(16, "Omar F.", "10m", 3), S(17, "Tara S.", "10m", 3), S(18, "Zoya H.", "12e", 2)],
  absent: {}, marked: [], reminded: [], receipt: 500, taken: 0, messages: [], notice: null,
};
export const seatsLeft = (s: State, b: BatchId) => batch(b).seats - batch(b).others - s.students.filter((x) => x.batch === b).length;
export type Mark = "paid" | "due" | "late" | "later";
/** Late means the due date has passed and no receipt exists. Due means within the next week. */
export const mark = (x: Student, i: number): Mark => (x.receipts[i] ? "paid" : x.due[i] < 0 ? "late" : x.due[i] <= 7 ? "due" : "later");
export const nextPart = (x: Student) => x.receipts.findIndex((r) => !r);

export type Action =
  | { type: "demo"; batch: BatchId; day: number }
  | { type: "move"; id: number }
  | { type: "pay"; student: number; by: "phone" | "desk" }
  | { type: "remind"; student: number; part: number }
  | { type: "toggle"; student: number }
  | { type: "save"; batch: BatchId }
  | { type: "reset" };

export function reducer(s: State, a: Action): State {
  const tell = (side: Notice["side"], title: string, text: string): Notice => ({ id: (s.notice?.id ?? 0) + 1, side, title, text });
  const say = (text: string): Message[] => [{ at: "5:10 pm", text }, ...s.messages];
  switch (a.type) {
    case "reset": return initial;
    case "demo": {
      if (s.leads.some((l) => l.name === YOU) || seatsLeft(s, a.batch) < 1) return s;
      const b = batch(a.batch);
      return { ...s, leads: [{ id: 9, name: YOU, batch: a.batch, stage: 1, demo: a.day, next: `Demo on ${date(a.day)}` }, ...s.leads], messages: say(`Anya's free demo class is on ${date(a.day)}, ${b.time}, with ${b.teacher}. Please bring a notebook.`), notice: tell("desk", "A demo is booked", `${YOU}, ${course(b.course).name}, ${date(a.day)}`) };
    }
    case "move": {
      const l = s.leads.find((x) => x.id === a.id);
      if (!l || l.stage === 3) return s;
      if (l.stage === 2 && seatsLeft(s, l.batch) < 1) return s;
      const stage = (l.stage + 1) as Stage;
      const yours = l.name === YOU;
      const c = course(batch(l.batch).course);
      const demo = stage === 1 ? 2 : l.demo;
      const leads = s.leads.map((x) => (x === l ? { ...x, stage, demo, next: ["", `Demo on ${date(demo ?? 2)}`, "Ask for a decision", "Collect the first instalment"][stage] } : x));
      const parts = split(c.fee, c.parts);
      const students = stage === 3 ? [...s.students, { id: 100 + l.id, name: l.name, batch: l.batch, parts, due: [0, 36, 64, 95].slice(0, c.parts), receipts: parts.map(() => null) }] : s.students;
      const text = stage === 2 ? "How was the demo class? Reply here and we will keep a seat for Anya." : `Anya's seat in ${c.name} is ready. The first instalment of ${inr(parts[0])} confirms it.`;
      return { ...s, leads, students, messages: yours ? say(text) : s.messages, notice: yours ? tell("phone", stage === 3 ? "Anya has a seat" : "Demo class done", text) : tell("desk", l.name, STAGES[stage]) };
    }
    case "pay": {
      const x = s.students.find((y) => y.id === a.student);
      const i = x ? nextPart(x) : -1;
      if (!x || i < 0) return s;
      const no = s.receipt + 1;
      const yours = x.name === YOU;
      return { ...s, receipt: no, taken: s.taken + x.parts[i], students: s.students.map((y) => (y === x ? { ...x, receipts: x.receipts.map((r, k) => (k === i ? no : r)) } : y)), messages: yours ? say(`Receipt ${no}: ${inr(x.parts[i])} received for instalment ${i + 1}. ${x.parts.length - i - 1 ? `Next one on ${date(x.due[i + 1])}.` : "The fee is complete."}`) : s.messages, notice: tell(a.by === "phone" ? "desk" : yours ? "phone" : "desk", `Receipt ${no}`, `${inr(x.parts[i])} from ${x.name}`) };
    }
    case "remind": {
      const x = s.students.find((y) => y.id === a.student);
      const key = `${a.student}-${a.part}`;
      if (!x || x.receipts[a.part] || s.reminded.includes(key)) return s;
      const text = `Instalment ${a.part + 1} of ${inr(x.parts[a.part])} ${x.due[a.part] < 0 ? "was" : "is"} due on ${date(x.due[a.part])}. Pay here.`;
      return { ...s, reminded: [...s.reminded, key], messages: x.name === YOU ? say(text) : s.messages, notice: tell(x.name === YOU ? "phone" : "desk", x.name === YOU ? "Fee reminder" : "Reminder sent", x.name === YOU ? text : `${x.name}'s parent, on WhatsApp`) };
    }
    case "toggle": {
      const x = s.students.find((y) => y.id === a.student);
      if (!x || s.marked.includes(x.batch)) return s;
      return { ...s, absent: { ...s.absent, [a.student]: !s.absent[a.student] } };
    }
    case "save": {
      if (s.marked.includes(a.batch)) return s;
      const gone = s.students.filter((x) => x.batch === a.batch && s.absent[x.id]);
      const you = gone.some((x) => x.name === YOU);
      return { ...s, marked: [...s.marked, a.batch], messages: you ? say("Anya was not in class today. Is everything all right? We will send today's notes.") : s.messages, notice: you ? tell("phone", "Anya was absent today", "The notes are on their way") : tell("desk", "Attendance saved", gone.length ? `${gone.length} ${gone.length === 1 ? "parent" : "parents"} told on WhatsApp` : "Everyone was present") };
    }
  }
}
/** Figures for the month, all counted from the lists above. */
export function month(s: State) {
  const all = s.students.flatMap((x) => x.parts.map((p, i) => ({ p, m: mark(x, i) })));
  return { received: s.taken, due: sum(all.filter((x) => x.m === "due").map((x) => x.p)), late: sum(all.filter((x) => x.m === "late").map((x) => x.p)), admitted: s.leads.filter((l) => l.stage === 3).length, demos: s.leads.filter((l) => l.stage >= 2).length };
}
