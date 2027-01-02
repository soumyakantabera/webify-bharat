"use client";

import { BellRing, CalendarDays, CalendarPlus, MessageCircle, Plus, ReceiptText, UserRound, Users } from "lucide-react";
import { useReducer, useState } from "react";
import { dayFigures, DAYS, DOCTORS, doctor, holds, initial, isFree, PATIENTS, reducer, reminders, service, SERVICES, SITTINGS, STATUS, STEP, TIMES, whoCan, YOU, type Doctor, type Rules, type ServiceId, type State, type Status, type Visit } from "./logic/clinic";
import { clock, inr } from "./logic/shared";
import { Back, Chat, Choice, Desk, Figures, Phone, Stage, Switch, Table, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

type PhoneTab = "book" | "visits" | "messages";
type DeskTab = "calendar" | "patients" | "reminders" | "fees";
const KIND: Record<Status, "ok" | "wait" | "bad" | "plain"> = { booked: "plain", arrived: "wait", chair: "ok", done: "ok", noshow: "bad", cancelled: "bad" };
const mins = (n: number) => (n === 60 ? "1 hour" : `${n} min`);

export function Clinic() {
  const [s, act] = useReducer(reducer, initial);
  const [tab, setTab] = useState<PhoneTab>("book");
  const [step, setStep] = useState<"what" | "when" | "check">("what");
  const [sv, setSv] = useState<ServiceId>("checkup");
  const [want, setWant] = useState<Doctor | "any">("any");
  const [day, setDay] = useState(0);
  const [at, setAt] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [pay, setPay] = useState<"UPI" | "Cash">("UPI");
  const [asking, setAsking] = useState(false);
  const [moving, setMoving] = useState<Visit | null>(null);
  const [desk, setDesk] = useState<DeskTab>("calendar");
  const [dDay, setDDay] = useState(0);
  const [open, setOpen] = useState<number | null>(301);

  const mine = s.visits.filter((v) => v.patient === YOU).sort((a, b) => b.id - a.id);
  const item = service(sv);
  const seat = at === null ? null : whoCan(s, want, sv, day, at, moving?.id);
  const show = (d: number, id: number | null) => { setDesk("calendar"); setDDay(d); setOpen(id); };
  const clear = () => { setStep("what"); setAt(null); setNote(""); setAsking(false); setMoving(null); setWant("any"); };
  const book = () => {
    if (at === null || !seat) return;
    act({ type: "book", want, service: sv, day, at, pay, note: note.trim() });
    show(day, Math.max(...s.visits.map((v) => v.id)) + 1);
    clear();
    setTab("visits");
  };
  const move = () => {
    if (!moving || at === null || !seat) return;
    act({ type: "move", id: moving.id, day, at });
    show(day, moving.id);
    clear();
    setTab("visits");
  };

  const steps: [string, boolean][] = [
    ["Book a visit on the phone", mine.length > 0],
    ["Move it to another time", s.messages.some((m) => m.text.startsWith("Moved"))],
    ["Check a patient in at the desk", s.visits.some((v) => v.status !== initial.visits.find((x) => x.id === v.id)?.status && ["arrived", "chair", "done"].includes(v.status))],
    ["Send a six-month recall", s.recalled.length > 0],
  ];

  return (
    <Stage
      brand="green"
      owner="Front desk's screen"
      steps={steps}
      notice={s.notice}
      onReset={() => { act({ type: "reset" }); clear(); setSv("checkup"); setDay(0); setTab("book"); show(0, 301); }}
      phone={
        <Phone
          time={clock(s.now)}
          tabs={[{ id: "book", label: "Book", icon: CalendarPlus }, { id: "visits", label: "My visits", icon: ReceiptText, count: mine.filter((v) => v.status === "booked").length || undefined }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab}
          onTab={(t) => { setTab(t); clear(); }}
          notice={s.notice}
          foot={
            tab !== "book" ? null
            : step === "when" ? <button type="button" className="pt-go" disabled={!seat} onClick={() => (moving ? move() : setStep("check"))}><b>{!seat || at === null ? "Pick a time" : moving ? `Move to ${DAYS[day].short}, ${clock(at)}` : `Continue with ${DAYS[day].short}, ${clock(at)}`}</b></button>
            : step === "check" ? <button type="button" className="pt-go" disabled={!seat} onClick={() => (pay === "UPI" ? setAsking(true) : book())}><b>{pay === "UPI" ? `Pay ${inr(item.fee)} and book` : "Book, pay at the clinic"}</b></button>
            : null
          }
          sheet={asking ? <Upi to="Sunrise Dental" amount={item.fee} onClose={() => setAsking(false)} onDone={book} /> : null}
        >
          {tab === "messages" ? <Chat from="Sunrise Dental" list={s.messages} empty="Book a visit and the confirmation arrives here." />
          : tab === "visits" ? <Visits list={mine} onMove={(v) => { setMoving(v); setSv(v.service); setWant(v.doctor); setDay(v.day); setAt(null); setStep("when"); setTab("book"); }} onCancel={(id) => act({ type: "cancel", id })} onBook={() => setTab("book")} />
          : step === "what" ? (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Sunrise Dental" size={50} /><h4>Sunrise Dental</h4><p>Pune. Open 10 to 1 and 4 to 7, Tuesday to Saturday.</p></header>
              <h5>What do you need?</h5>
              <ul className="pt-picks">{SERVICES.map((x) => <li key={x.id}><button type="button" onClick={() => { setSv(x.id); setAt(null); setStep("when"); }}><strong>{x.name}</strong><span>{x.note}</span><b>{inr(x.fee)}<small>{mins(x.len)}</small></b></button></li>)}</ul>
            </div>
          ) : step === "when" ? (
            <div className="pt-page">
              <Back to={moving ? "Keep the old time" : "All visits"} onClick={() => { const was = moving; clear(); if (was) setTab("visits"); }} />
              <h4>{moving ? "Move your visit" : item.name}</h4>
              <p className="pt-quiet">{moving ? `${item.name}, now ${DAYS[moving.day].short} at ${clock(moving.at)}` : `${mins(item.len)}, ${inr(item.fee)}`}</p>
              <Choice label="Dentist" value={want} onChange={(v) => { setWant(v); setAt(null); }} options={[["any", "Any dentist", "First free"], ...DOCTORS.filter((d) => item.by.includes(d.id)).map((d): [Doctor, string, string] => [d.id, d.name, d.does])]} />
              <div className="pt-days" role="group" aria-label="Day">{DAYS.map((d, i) => <button key={d.short} type="button" aria-pressed={i === day} aria-label={d.name} onClick={() => { setDay(i); setAt(null); }}>{d.short}<b>{d.date}</b></button>)}</div>
              {TIMES.map((t) => {
                const free = t.times.filter((m) => whoCan(s, want, sv, day, m, moving?.id)).length;
                return (
                  <section key={t.name} aria-label={t.name}>
                    <h5>{t.name}<span>{free ? `${free} free` : "Full"}</span></h5>
                    <div className="pt-slots">{t.times.map((m) => { const ok = whoCan(s, want, sv, day, m, moving?.id); return <button key={m} type="button" disabled={!ok} aria-pressed={at === m} onClick={() => setAt(m)}>{clock(m).replace(/ [ap]m/, "")}</button>; })}</div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="pt-page">
              <Back to="Change the time" onClick={() => setStep("when")} />
              <h4>Check and pay</h4>
              <dl className="pt-facts"><dt>Visit</dt><dd>{item.name}</dd><dt>With</dt><dd>{seat ? doctor(seat).name : "No one free"}</dd><dt>When</dt><dd>{DAYS[day].name}, {at === null ? "" : clock(at)}</dd><dt>For</dt><dd>{YOU}, 98300 xxx41</dd></dl>
              <label className="pt-field">Anything we should know<input value={note} maxLength={70} placeholder="Pain on the left side since Sunday" onChange={(e) => setNote(e.target.value)} /></label>
              <Choice label="How to pay" value={pay} onChange={setPay} options={[["UPI", "UPI now", "Holds the time for you"], ["Cash", "At the clinic", "Pay after the visit"]]} />
              <p className="pt-quiet">Move or cancel any time before the visit. A paid fee comes back in full.</p>
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Sunrise Dental"
          role="front desk's screen"
          nav={[{ id: "calendar", label: "Calendar", icon: CalendarDays }, { id: "patients", label: "Patients", icon: Users }, { id: "reminders", label: "Reminders", icon: BellRing }, { id: "fees", label: "Fees", icon: ReceiptText }]}
          at={desk}
          onNav={setDesk}
          notice={s.notice}
          title={{ calendar: DAYS[dDay].name, patients: "Patients", reminders: "Reminders", fees: "Fees" }[desk]}
          sub={{ calendar: dDay ? "Tap an empty time to add a walk-in" : `Now ${clock(s.now)}. Tap a visit to open it, or an empty time to add a walk-in`, patients: "History, alerts and what is due next", reminders: "WhatsApp messages the calendar sends by itself", fees: "Paid at booking, paid here, and still to come" }[desk]}
        >
          {desk === "calendar" ? <Calendar s={s} day={dDay} onDay={(d) => { setDDay(d); setOpen(null); }} open={open} onOpen={setOpen} onStatus={(id, to) => act({ type: "status", id, to })} onWalkin={(d, m) => { act({ type: "walkin", doctor: d, day: dDay, at: m }); setOpen(Math.max(...s.visits.map((v) => v.id)) + 1); }} />
          : desk === "patients" ? <Patients s={s} onRecall={(w) => act({ type: "recall", who: w })} />
          : desk === "reminders" ? <Reminders s={s} onRule={(r) => act({ type: "rule", rule: r })} />
          : <Fees s={s} />}
        </Desk>
      }
    />
  );
}

function Visits({ list, onMove, onCancel, onBook }: { list: Visit[]; onMove: (v: Visit) => void; onCancel: (id: number) => void; onBook: () => void }) {
  const [sure, setSure] = useState<number | null>(null);
  return (
    <div className="pt-page">
      <h4>My visits</h4>
      {list.length ? list.map((v) => (
        <article key={v.id} className="pt-mine">
          <header><strong>{service(v.service).name}</strong><Tag kind={KIND[v.status]}>{STATUS[v.status]}</Tag></header>
          <p className="pt-when"><b>{DAYS[v.day].date}</b><span>{DAYS[v.day].name}<small>{clock(v.at)} with {doctor(v.doctor).name}</small></span></p>
          <p>{v.status === "cancelled" ? "Nothing to pay." : v.paid ? `${inr(service(v.service).fee)} paid by ${v.paid === "UPI" ? "UPI" : "cash"}` : `${inr(service(v.service).fee)} to pay at the clinic`}</p>
          {v.status === "booked" ? (
            sure === v.id ? <div className="pt-pairs"><button type="button" className="pt-second is-bad" onClick={() => { onCancel(v.id); setSure(null); }}>Yes, cancel it</button><button type="button" className="pt-second" onClick={() => setSure(null)}>Keep it</button></div>
            : <div className="pt-pairs"><button type="button" className="pt-second" onClick={() => onMove(v)}>Move</button><button type="button" className="pt-second" onClick={() => setSure(v.id)}>Cancel</button></div>
          ) : null}
        </article>
      )) : <p className="pt-empty">No visits booked.<button type="button" className="pt-second" onClick={onBook}>Book one</button></p>}
    </div>
  );
}

const ROW = 38;
function Calendar({ s, day, onDay, open, onOpen, onStatus, onWalkin }: { s: State; day: number; onDay: (d: number) => void; open: number | null; onOpen: (id: number | null) => void; onStatus: (id: number, to: "arrived" | "chair" | "done" | "noshow") => void; onWalkin: (d: Doctor, at: number) => void }) {
  const f = dayFigures(s, day);
  const v = s.visits.find((x) => x.id === open && x.day === day && holds(x));
  return (
    <>
      <div className="pt-chips" role="group" aria-label="Day">{DAYS.map((d, i) => <button key={d.short} type="button" aria-pressed={i === day} onClick={() => onDay(i)}>{d.short} {d.date}</button>)}</div>
      <Figures list={[["Visits", f.visits], ["Half hours free", f.open], ["Received", f.received, true], ["To collect", f.due, true]]} />
      <div className="pt-cal-wrap">
        <div className="pt-cal">
          <p className="pt-cal-head"><span />{DOCTORS.map((d) => <strong key={d.id}>{d.name}</strong>)}</p>
          {SITTINGS.map((x) => (
            <div key={x.name} className="pt-sit" style={{ height: ((x.to - x.from) / STEP) * ROW }}>
              <ol aria-hidden="true">{Array.from({ length: (x.to - x.from) / STEP }, (_, i) => <li key={i} style={{ height: ROW }}>{i % 2 ? "" : clock(x.from + i * STEP)}</li>)}</ol>
              {DOCTORS.map((d) => (
                <div key={d.id} className={d.days.includes(day) ? undefined : "is-off"}>
                  {d.days.includes(day) ? null : <p>Not in today</p>}
                  {TIMES.find((t) => t.name === x.name)!.times.map((m) => (isFree(s, d.id, day, m, STEP) ? <button key={m} type="button" className="pt-free" style={{ top: ((m - x.from) / STEP) * ROW, height: ROW - 3 }} aria-label={`Add a walk-in with ${d.name} at ${clock(m)}`} onClick={() => onWalkin(d.id, m)}><Plus size={17} strokeWidth={2} aria-hidden="true" /></button> : null))}
                  {s.visits.filter((y) => y.day === day && y.doctor === d.id && holds(y) && y.at >= x.from && y.at < x.to).map((y) => (
                    <button key={y.id} type="button" className={`pt-visit is-${y.status}${y.patient === YOU ? " is-yours" : ""}${service(y.service).len > STEP ? " is-long" : ""}`} aria-pressed={y.id === open} style={{ top: ((y.at - x.from) / STEP) * ROW, height: (service(y.service).len / STEP) * ROW - 3 }} onClick={() => onOpen(y.id)}>
                      <strong>{y.patient}</strong><span>{service(y.service).name}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
        <aside className="pt-card" aria-live="polite">
          {v ? (
            <>
              <h4>{v.patient}</h4>
              <p className="pt-quiet">{service(v.service).name}, {clock(v.at)}</p>
              <p><Tag kind={KIND[v.status]}>{STATUS[v.status]}</Tag></p>
              {PATIENTS.find((p) => p.name === v.patient)?.alert ? <p className="pt-warn">{PATIENTS.find((p) => p.name === v.patient)!.alert}</p> : null}
              {v.note ? <p>{v.note}</p> : null}
              <dl className="pt-facts"><dt>Fee</dt><dd>{inr(service(v.service).fee)}</dd><dt>Paid</dt><dd>{v.paid ?? "Not yet"}</dd><dt>Came by</dt><dd>{v.via}</dd></dl>
              {v.status === "booked" ? <><button type="button" className="pt-main" disabled={day > 0} onClick={() => onStatus(v.id, "arrived")}>Check in</button><button type="button" className="pt-plainbtn" disabled={day > 0} onClick={() => onStatus(v.id, "noshow")}>Did not come</button>{day ? <p className="pt-quiet">Check-in opens on the day.</p> : null}</> : null}
              {v.status === "arrived" ? <button type="button" className="pt-main" onClick={() => onStatus(v.id, "chair")}>Call to the chair</button> : null}
              {v.status === "chair" ? <button type="button" className="pt-main" onClick={() => onStatus(v.id, "done")}>{v.paid ? "Finish the visit" : `Finish, take ${inr(service(v.service).fee)} cash`}</button> : null}
            </>
          ) : <p className="pt-empty"><i><UserRound size={26} strokeWidth={1.6} aria-hidden="true" /></i>Tap a visit to see it here.</p>}
        </aside>
      </div>
    </>
  );
}

function Patients({ s, onRecall }: { s: State; onRecall: (w: string) => void }) {
  const [who, setWho] = useState(YOU);
  const p = PATIENTS.find((x) => x.name === who)!;
  const coming = s.visits.filter((v) => v.patient === who && holds(v) && v.status !== "noshow");
  const sent = s.recalled.includes(who);
  return (
    <div className="pt-split">
      <ul className="pt-people">{PATIENTS.map((x) => <li key={x.name}><button type="button" aria-pressed={x.name === who} onClick={() => setWho(x.name)}><strong>{x.name}</strong><span>{x.recall ?? `Patient since ${x.since}`}</span></button></li>)}</ul>
      <div className="pt-card">
        <h4>{p.name}</h4>
        <p className="pt-quiet">Age {p.age}, {p.phone}</p>
        {p.alert ? <p className="pt-warn">{p.alert}</p> : null}
        <h5>This week</h5>
        {coming.length ? <ul className="pt-plain">{coming.map((v) => <li key={v.id}><span>{DAYS[v.day].short} {DAYS[v.day].date} Jan, {clock(v.at)}<small>{service(v.service).name}, {doctor(v.doctor).name}</small></span><Tag kind={KIND[v.status]}>{STATUS[v.status]}</Tag></li>)}</ul> : <p className="pt-quiet">Nothing booked.</p>}
        <h5>Before</h5>
        <ul className="pt-plain">{p.past.map(([d, w, f]) => <li key={d}><span>{w}<small>{d}</small></span><b>{f}</b></li>)}</ul>
        {p.recall ? <button type="button" className="pt-main" disabled={sent} onClick={() => onRecall(who)}>{sent ? "Recall sent on WhatsApp" : "Send a recall on WhatsApp"}</button> : null}
      </div>
    </div>
  );
}

const RULES: [keyof Rules, string, string][] = [["evening", "The evening before", "6:30 pm, with the time and the dentist"], ["twoHours", "Two hours before", "They reply 1 to confirm"], ["recall", "Six months after a cleaning", "Shown on the patient's page for you to send"]];
function Reminders({ s, onRule }: { s: State; onRule: (r: keyof Rules) => void }) {
  const list = reminders(s);
  return (
    <>
      <ul className="pt-rules">{RULES.map(([k, name, note]) => <li key={k}><div><strong>{name}</strong><span>{note}</span></div><Switch on={s.rules[k]} label={name} onChange={() => onRule(k)} /></li>)}</ul>
      <h4 className="pt-h">{list.length ? "Going out this week" : "Nothing to send"}</h4>
      {list.length ? <Table head={["When", "To", "Message", "Status"]} rows={list.map((r) => [`${r.day < 0 ? "Mon 4" : `${DAYS[r.day].short} ${DAYS[r.day].date}`}, ${clock(r.at)}`, r.who, r.text, <Tag key="t" kind={r.sent ? "ok" : "plain"}>{r.sent ? "Sent" : "Scheduled"}</Tag>])} /> : null}
    </>
  );
}

function Fees({ s }: { s: State }) {
  const days = DAYS.map((d, i) => ({ ...d, ...dayFigures(s, i) }));
  const most = Math.max(...days.map((d) => d.received + d.due));
  const list = s.visits.filter((v) => holds(v) && v.status !== "noshow").sort((a, b) => a.day - b.day || a.at - b.at);
  return (
    <>
      <Figures list={[["Received this week", days.reduce((n, d) => n + d.received, 0), true], ["To collect", days.reduce((n, d) => n + d.due, 0), true], ["Visits", days.reduce((n, d) => n + d.visits, 0)]]} />
      <figure>
        <figcaption>Fees by day of visit</figcaption>
        <ul className="pt-bars is-wide">{days.map((d) => <li key={d.short} title={`${d.name}: ${inr(d.received)} received, ${inr(d.due)} to collect`}><small>{inr(d.received + d.due)}</small>{d.due ? <i className="is-app" style={{ height: `${(d.due / most) * 120}px` }} /> : null}{d.received ? <i style={{ height: `${(d.received / most) * 120}px` }} /> : null}<span>{d.short}</span></li>)}</ul>
        <p className="pt-key"><span>Received</span><span className="is-app">To collect at the visit</span></p>
      </figure>
      <h4 className="pt-h">Visit by visit</h4>
      <Table head={["Visit", "Patient", "For", "Fee", "Paid"]} end={[3]} rows={list.map((v) => [`${DAYS[v.day].short} ${clock(v.at)}`, v.patient, service(v.service).name, inr(service(v.service).fee), v.paid ? <Tag key="t" kind="ok">{v.paid}</Tag> : <Tag key="t" kind="wait">At the visit</Tag>])} />
    </>
  );
}
