"use client";

import { CalendarCheck, CalendarDays, Check, ClipboardList, GraduationCap, IndianRupee, MessageCircle, TrendingUp, UserCheck } from "lucide-react";
import { useReducer, useState } from "react";
import { batch, BATCHES, course, COURSES, date, DEMO_DAYS, initial, mark, month, nextPart, reducer, seatsLeft, split, STAGES, YOU, type BatchId, type CourseId, type Mark, type State, type Student } from "./logic/coaching";
import { inr } from "./logic/shared";
import { Back, Chat, Desk, Face, Figures, Phone, Stage, Table, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

const HUE: Record<CourseId, string> = { c9: "teal", c10: "blue", c12: "indigo" };
type PhoneTab = "join" | "fees" | "class" | "messages";
type DeskTab = "admissions" | "fees" | "batches" | "attendance" | "month";
const WORD: Record<Mark, string> = { paid: "Paid", due: "Due", late: "Late", later: "Later" };
const KIND: Record<Mark, "ok" | "wait" | "bad" | "plain"> = { paid: "ok", due: "wait", late: "bad", later: "plain" };

export function Coaching() {
  const [s, act] = useReducer(reducer, initial);
  const [tab, setTab] = useState<PhoneTab>("join");
  const [desk, setDesk] = useState<DeskTab>("admissions");
  const [pick, setPick] = useState<CourseId | null>(null);
  const [want, setWant] = useState<BatchId | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [asking, setAsking] = useState(false);

  const lead = s.leads.find((l) => l.name === YOU);
  const me = s.students.find((x) => x.name === YOU);
  const part = me ? nextPart(me) : -1;
  const steps: [string, boolean][] = [
    ["Book a demo class on the phone", !!lead],
    ["Admit the student", s.leads.some((l) => l.stage === 3)],
    ["Take an instalment", s.taken > 0],
    ["Mark attendance", s.marked.length > 0],
  ];
  const demo = () => { if (want === null || day === null) return; act({ type: "demo", batch: want, day }); setDesk("admissions"); };

  return (
    <Stage
      brand="navy" customer="Parent" owner="Office screen" steps={steps} notice={s.notice}
      onReset={() => { act({ type: "reset" }); setTab("join"); setDesk("admissions"); setPick(null); setWant(null); setDay(null); setAsking(false); }}
      phone={
        <Phone
          time="5:10 pm"
          tabs={[{ id: "join", label: "Join", icon: GraduationCap }, { id: "fees", label: "Fees", icon: IndianRupee, count: me && part === 0 ? 1 : undefined }, { id: "class", label: "Class", icon: CalendarCheck }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab} onTab={setTab} notice={s.notice}
          foot={tab === "join" && !lead && pick ? <button type="button" className="pt-go" disabled={want === null || day === null} onClick={demo}><b>{want === null ? "Choose a batch" : day === null ? "Choose a day" : `Book the free demo, ${date(day)}`}</b></button>
            : tab === "fees" && me && part >= 0 ? <button type="button" className="pt-go" onClick={() => setAsking(true)}><b>Pay instalment {part + 1}</b><span>{inr(me.parts[part])}</span></button> : null}
          sheet={asking && me && part >= 0 ? <Upi to="Bright Path Classes" amount={me.parts[part]} onClose={() => setAsking(false)} onDone={() => { act({ type: "pay", student: me.id, by: "phone" }); setAsking(false); setDesk("fees"); }} /> : null}
        >
          {tab === "messages" ? <Chat from="Bright Path Classes" list={s.messages} empty="Book a demo class and the details arrive here." />
          : tab === "fees" ? (
            <div className="pt-page">
              <h4>Anya&apos;s fees</h4>
              {me ? (
                <>
                  <p className="pt-quiet">{course(batch(me.batch).course).name}, {inr(course(batch(me.batch).course).fee)} in {me.parts.length} parts</p>
                  {me.parts.map((p, i) => { const m = mark(me, i); return <article key={i} className="pt-mine"><header><strong>{inr(p)}</strong><Tag kind={KIND[m]}>{WORD[m]}</Tag></header><p>{me.receipts[i] ? `Receipt ${me.receipts[i]}, paid ${date(0)}` : `Instalment ${i + 1}, due ${date(me.due[i])}`}</p></article>; })}
                </>
              ) : <p className="pt-empty">{lead ? "Fees open once the office confirms Anya's seat." : "Nothing to pay. Start with a free demo class."}</p>}
            </div>
          ) : tab === "class" ? (
            <div className="pt-page">
              <h4>Anya&apos;s class</h4>
              {me ? (
                <>
                  <dl className="pt-facts"><dt>Batch</dt><dd>{batch(me.batch).days}</dd><dt>Time</dt><dd>{batch(me.batch).time}</dd><dt>Teacher</dt><dd>{batch(me.batch).teacher}</dd></dl>
                  <h5>Attendance</h5>
                  {s.marked.includes(me.batch) ? <p><Tag kind={s.absent[me.id] ? "bad" : "ok"}>{s.absent[me.id] ? "Absent today" : "Present today"}</Tag></p> : <p className="pt-quiet">Shown here as soon as the teacher marks today&apos;s class.</p>}
                </>
              ) : <p className="pt-empty">{lead ? `Demo class on ${date(lead.demo ?? 1)}. The timetable opens after admission.` : "No class yet."}</p>}
            </div>
          ) : lead ? (
            <div className="pt-page">
              <h4>{["", "Demo class booked", "How was the class?", "Anya has a seat"][lead.stage]}</h4>
              <article className="pt-mine">
                <header><strong>{course(batch(lead.batch).course).name}</strong><Tag kind={lead.stage === 3 ? "ok" : "wait"}>{STAGES[lead.stage]}</Tag></header>
                <p>{batch(lead.batch).days}, {batch(lead.batch).time}, with {batch(lead.batch).teacher}</p>
                <ol className="pt-trail">{["Demo booked", "Demo done", "Seat confirmed"].map((t, i) => <li key={t} className={i + 1 < lead.stage || lead.stage === 3 ? "is-done" : i + 1 === lead.stage ? "is-at" : undefined}><i aria-hidden="true">{i + 1 <= lead.stage ? <Check size={14} strokeWidth={3} /> : null}</i>{t}</li>)}</ol>
              </article>
              {lead.stage === 3 && part === 0 ? <button type="button" className="pt-second" style={{ width: "100%", marginTop: 14 }} onClick={() => setTab("fees")}>See the fees</button> : lead.stage < 3 ? <p className="pt-quiet">Now move it along on the office screen.</p> : null}
            </div>
          ) : pick ? (
            <div className="pt-page">
              <Back to="All classes" onClick={() => { setPick(null); setWant(null); setDay(null); }} />
              <h4>{course(pick).name}, {course(pick).note}</h4>
              <p className="pt-quiet">{inr(course(pick).fee)} for the year: {split(course(pick).fee, course(pick).parts).map(inr).join(", ")}</p>
              <h5>Batch</h5>
              <ul className="pt-picks">{BATCHES.filter((b) => b.course === pick).map((b) => { const n = seatsLeft(s, b.id); return <li key={b.id}><button type="button" aria-pressed={want === b.id} disabled={n < 1} onClick={() => setWant(b.id)}><strong>{b.days}</strong><span>{b.time}, {b.teacher}</span><b>{n < 1 ? "Full" : n}<small>{n < 1 ? "" : n === 1 ? "seat left" : "seats left"}</small></b></button></li>; })}</ul>
              <h5>Demo day</h5>
              <div className="pt-days is-four" role="group" aria-label="Demo day">{DEMO_DAYS.map(([d, n]) => <button key={d} type="button" aria-pressed={day === d} onClick={() => setDay(d)}>{n}<b>{5 + d}</b></button>)}</div>
            </div>
          ) : (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Bright Path Classes" size={50} /><h4>Bright Path Classes</h4><p>Lucknow. One free demo class before you decide.</p></header>
              <h5>Which class?</h5>
              <ul className="pt-picks">{COURSES.map((c) => <li key={c.id}><button type="button" className={`has-no hue-${HUE[c.id]}`} onClick={() => setPick(c.id)}><i aria-hidden="true">{c.name.replace("Class ", "")}</i><strong>{c.name}</strong><span>{c.note}</span><b>{inr(c.fee)}<small>in {c.parts} parts</small></b></button></li>)}</ul>
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Bright Path Classes" role="office screen" at={desk} onNav={setDesk} notice={s.notice}
          nav={[{ id: "admissions", label: "Admissions", icon: ClipboardList, count: s.leads.filter((l) => l.stage < 3).length || undefined }, { id: "fees", label: "Fees", icon: IndianRupee }, { id: "batches", label: "Batches", icon: CalendarDays }, { id: "attendance", label: "Attendance", icon: UserCheck }, { id: "month", label: "Month", icon: TrendingUp }]}
          title={{ admissions: "Admissions", fees: "Fees", batches: "Batches", attendance: "Attendance", month: "January so far" }[desk]}
          sub={{ admissions: "Every enquiry, and what to do next", fees: "Tap an amount to take it or send a reminder", batches: "Seats, teachers and times", attendance: "Everyone is present until you tap their name", month: "Counted from the other pages" }[desk]}
        >
          {desk === "admissions" ? <Admissions s={s} onMove={(id) => act({ type: "move", id })} />
          : desk === "fees" ? <Fees s={s} onPay={(id) => act({ type: "pay", student: id, by: "desk" })} onRemind={(id, i) => act({ type: "remind", student: id, part: i })} />
          : desk === "batches" ? <Table head={["Batch", "Days", "Time", "Teacher", "Seats", "Free"]} end={[4, 5]} rows={BATCHES.map((b) => [`${course(b.course).name}, ${course(b.course).note}`, b.days, b.time, b.teacher, b.seats, <Tag key="t" kind={seatsLeft(s, b.id) < 1 ? "bad" : seatsLeft(s, b.id) < 3 ? "wait" : "ok"}>{seatsLeft(s, b.id) < 1 ? "Full" : seatsLeft(s, b.id)}</Tag>])} />
          : desk === "attendance" ? <Attendance s={s} first={me?.batch ?? "10e"} onToggle={(id) => act({ type: "toggle", student: id })} onSave={(b) => act({ type: "save", batch: b })} />
          : <Month s={s} />}
        </Desk>
      }
    />
  );
}

const MOVE = ["Book a demo", "Demo done", "Admit"];
function Admissions({ s, onMove }: { s: State; onMove: (id: number) => void }) {
  return (
    <>
    <div className="pt-board">{STAGES.map((name, i) => {
      const list = s.leads.filter((l) => l.stage === i);
      return (
        <section key={name} aria-label={name}>
          <h4>{name}<span>{list.length}</span></h4>
          <ul>{list.length ? list.map((l) => { const full = l.stage === 2 && seatsLeft(s, l.batch) < 1; return <li key={l.id} className={l.name === YOU ? "is-yours" : undefined}><p><strong>{l.name}</strong></p><ul><li>{course(batch(l.batch).course).name}</li><li>{l.next}</li></ul>{l.stage < 3 ? <button type="button" disabled={full} onClick={() => onMove(l.id)}>{full ? "Batch is full" : MOVE[l.stage]}<span className="sr-only"> {l.name}</span></button> : null}</li>; }) : <li className="pt-none">None</li>}</ul>
        </section>
      );
    })}</div>
    <h4 className="pt-h">Seats taken, batch by batch</h4>
    <ul className="pt-seats">{BATCHES.map((b) => { const left = seatsLeft(s, b.id); return <li key={b.id} className={`hue-${HUE[b.course]}`}><p><strong>{course(b.course).name}</strong><span>{b.days}</span></p><div role="img" aria-label={`${b.seats - left} of ${b.seats} seats taken`}>{Array.from({ length: b.seats }, (_, i) => <i key={i} className={i < b.seats - left ? "is-on" : undefined} />)}</div><b>{left < 1 ? "Full" : `${left} left`}</b></li>; })}</ul>
    </>
  );
}

function Fees({ s, onPay, onRemind }: { s: State; onPay: (id: number) => void; onRemind: (id: number, i: number) => void }) {
  const late = s.students.find((x) => x.parts.some((_, i) => mark(x, i) === "late"));
  const you = s.students.find((x) => x.name === YOU);
  const [at, setAt] = useState<[number, number]>([(you ?? late ?? s.students[0]).id, Math.max(0, nextPart(you ?? late ?? s.students[0]))]);
  const x = s.students.find((y) => y.id === at[0])!;
  const i = Math.min(at[1], x.parts.length - 1);
  const m = mark(x, i);
  const first = nextPart(x) === i;
  const sent = s.reminded.includes(`${x.id}-${i}`);
  const list = [...s.students].sort((a, b) => Number(b.name === YOU) - Number(a.name === YOU));
  return (
    <>
      <div className="pt-note"><p><strong>{x.name}, instalment {i + 1}: {inr(x.parts[i])}</strong><br />{m === "paid" ? `Receipt ${x.receipts[i]}` : `${m === "late" ? "Was due" : "Due"} ${date(x.due[i])}`}</p>{m === "paid" ? <Tag kind="ok">Paid</Tag> : <><button type="button" className="pt-second" disabled={sent} onClick={() => onRemind(x.id, i)}>{sent ? "Reminder sent" : "Remind"}</button><button type="button" className="pt-main" disabled={!first} onClick={() => onPay(x.id)}>{first ? "Take it" : "Earlier one first"}</button></>}</div>
      <Table head={["Student", "Batch", "1st", "2nd", "3rd", "4th"]} rows={list.map((y: Student) => [<span key="n" className="pt-named"><Face name={y.name} />{y.name}</span>, course(batch(y.batch).course).name, ...[0, 1, 2, 3].map((k) => (k < y.parts.length ? <button key={k} type="button" className="pt-cell" aria-pressed={y.id === x.id && k === i} aria-label={`${y.name}, instalment ${k + 1}, ${WORD[mark(y, k)]}`} onClick={() => setAt([y.id, k])}><Tag kind={KIND[mark(y, k)]}>{WORD[mark(y, k)]}</Tag></button> : ""))])} />
    </>
  );
}

function Attendance({ s, first, onToggle, onSave }: { s: State; first: BatchId; onToggle: (id: number) => void; onSave: (b: BatchId) => void }) {
  const [b, setB] = useState<BatchId>(first);
  const list = s.students.filter((x) => x.batch === b);
  const saved = s.marked.includes(b);
  const gone = list.filter((x) => s.absent[x.id]).length;
  return (
    <>
      <div className="pt-chips" role="group" aria-label="Batch">{BATCHES.map((x) => <button key={x.id} type="button" aria-pressed={x.id === b} onClick={() => setB(x.id)}>{course(x.course).name}, {x.time}</button>)}</div>
      <ul className="pt-roll">{list.map((x) => <li key={x.id}><button type="button" aria-pressed={!!s.absent[x.id]} disabled={saved} onClick={() => onToggle(x.id)}><Face name={x.name} /><strong>{x.name}</strong><Tag kind={s.absent[x.id] ? "bad" : "ok"}>{s.absent[x.id] ? "Absent" : "Present"}</Tag></button></li>)}</ul>
      <p className="pt-quiet">This sample lists {list.length} of the {list.length + batch(b).others} students in the batch.</p>
      <button type="button" className="pt-main" style={{ maxWidth: 320 }} disabled={saved} onClick={() => onSave(b)}>{saved ? "Saved for today" : gone ? `Save, tell ${gone} ${gone === 1 ? "parent" : "parents"}` : "Save, all present"}</button>
    </>
  );
}

function Month({ s }: { s: State }) {
  const m = month(s);
  return (
    <>
      <Figures tones={["teal", "ochre", "brick", "indigo"]} list={[["Fees received", m.received, true], ["Due this week", m.due, true], ["Late", m.late, true], ["New admissions", m.admitted]]} />
      <figure>
        <figcaption>From enquiry to admission</figcaption>
        <ul className="pt-rank">{[["Enquiries", s.leads.length], ["Demo classes", m.demos], ["Admissions", m.admitted]].map(([n, v]) => <li key={n}><span>{n}</span><i><b style={{ width: `${(Number(v) / s.leads.length) * 100}%` }} /></i><em>{v}</em></li>)}</ul>
      </figure>
    </>
  );
}
