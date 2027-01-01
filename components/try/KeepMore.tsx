"use client";

import { useState } from "react";
import { Stepper } from "@/components/form";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

type Seg = { n: number; kind: "you" | "them" | "fee" | "new"; label: string };
function Row({ name, segs, total, end }: { name: string; segs: Seg[]; total: number; end: string }) {
  return (
    <div className="km-row">
      <h3>{name}<b>{end}</b></h3>
      <div className="km-bar" aria-hidden="true">{segs.filter((s) => s.n > 0).map((s) => <i key={s.label} className={`is-${s.kind}`} style={{ width: `${(s.n / total) * 100}%` }} />)}</div>
      <ul>{segs.filter((s) => s.n > 0).map((s) => <li key={s.label} className={`is-${s.kind}`}>{s.label}</li>)}</ul>
    </div>
  );
}

/** One repeat order, sold through an app and sold by yourself. The visitor puts in the rates from their own contracts. */
export function KeepOrder({ app, own, abroad = false }: { app: string; own: string; abroad?: boolean }) {
  const them = abroad ? "marketplace" : "app";
  const [order, setOrder] = useState(abroad ? 20000 : 640);
  const [cut, setCut] = useState(20);
  const [pay, setPay] = useState(abroad ? 4 : 2);
  const a = Math.round((order * cut) / 100), p = Math.round((order * pay) / 100);
  return (
    <div className="km">
      <div className="km-in">
        <Stepper label="One order, ₹" note={abroad ? "From a buyer abroad" : "A regular buying again"} value={order} onChange={setOrder} min={50} max={10000000} step={abroad ? 1000 : 50} />
        <Stepper label={`The ${them}'s cut, %`} note="Use the rate in your contract" value={cut} onChange={setCut} max={50} />
        <Stepper label="Payment fee, %" note="Your gateway's rate" value={pay} onChange={setPay} max={10} />
      </div>
      <figure className="km-out">
        <Row name={app} total={order} end={`You keep ${inr(order - a)}`} segs={[{ n: order - a, kind: "you", label: `You, ${inr(order - a)}` }, { n: a, kind: "them", label: `The ${them}, ${inr(a)}` }]} />
        <Row name={own} total={order} end={`You keep ${inr(order - p)}`} segs={[{ n: order - p, kind: "you", label: `You, ${inr(order - p)}` }, { n: p, kind: "fee", label: `Payment gateway, ${inr(p)}` }]} />
        <figcaption aria-live="polite"><strong>{a > p ? `${inr(a - p)} more stays with you on this order.` : "No difference on this order. Stay where you are for it."}</strong> Example numbers to start with. Your monthly plan is separate and stays the same however many orders come.</figcaption>
      </figure>
    </div>
  );
}

/** Paid enquiries: how many of them came from people who already knew the name. */
export function KeepEnquiry({ app, own }: { app: string; own: string }) {
  const [all, setAll] = useState(20);
  const [knew, setKnew] = useState(8);
  const [fee, setFee] = useState(100);
  const k = Math.min(knew, all);
  return (
    <div className="km">
      <div className="km-in">
        <Stepper label="Enquiries a month" note="From the listing" value={all} onChange={setAll} min={1} max={500} />
        <Stepper label="Already knew you" note="Asked for you by name" value={k} onChange={setKnew} max={all} />
        <Stepper label="Cost of each, ₹" note="Your package, divided by enquiries" value={fee} onChange={setFee} step={10} />
      </div>
      <figure className="km-out">
        <Row name={app} total={all} end={`You pay ${inr(all * fee)}`} segs={[{ n: all - k, kind: "new", label: `New people, ${inr((all - k) * fee)}` }, { n: k, kind: "them", label: `People who knew you, ${inr(k * fee)}` }]} />
        <Row name={`${app}, with ${own.charAt(0).toLowerCase()}${own.slice(1)}`} total={all} end={`You pay ${inr((all - k) * fee)}`} segs={[{ n: all - k, kind: "new", label: `New people, ${inr((all - k) * fee)}` }, { n: k, kind: "you", label: "People who knew you come straight to you, ₹0" }]} />
        <figcaption aria-live="polite"><strong>{k && fee ? `Up to ${inr(k * fee)} a month you don't need to pay twice for.` : "Nothing to save here. Keep the listing as it is."}</strong> Example numbers to start with. It assumes everyone who knows your name finds your own site first. Your monthly plan is separate.</figcaption>
      </figure>
    </div>
  );
}

/** What is counted, how long one takes, and how many times a month it comes round. */
const TIME = {
  pay: { many: "Payments a month", start: 200, each: "Minutes to match one", mins: 2, times: 1, job: "Matching payments to orders" },
  chat: { many: "Messages a day", start: 30, each: "Minutes to answer one", mins: 3, times: 26, job: "Answering the same questions" },
  pulse: { many: "Apps and sheets you check", start: 5, each: "Minutes for each, every day", mins: 6, times: 26, job: "Collecting your numbers" },
  ledger: { many: "Bills a month", start: 120, each: "Minutes to make one", mins: 4, times: 1, job: "Making and matching bills" },
} as const;
export type TimeJob = keyof typeof TIME;

/** Hours a month spent by hand, and what is left when the system does the routine part. */
export function KeepTime({ job, by, own }: { job: TimeJob; by: string; own: string }) {
  const t = TIME[job];
  const [many, setMany] = useState<number>(t.start);
  const [mins, setMins] = useState<number>(t.mins);
  const [left, setLeft] = useState(10);
  const hours = (m: number) => Math.round((m / 60) * 10) / 10;
  const say = (h: number) => `${h} ${h === 1 ? "hour" : "hours"}`;
  const all = many * mins * t.times;
  const a = hours(all), b = hours((all * left) / 100), saved = Math.round((a - b) * 10) / 10;
  return (
    <div className="km">
      <div className="km-in">
        <Stepper label={t.many} note="Your own count" value={many} onChange={setMany} min={1} max={5000} step={t.start > 50 ? 10 : 1} />
        <Stepper label={t.each} note={t.times > 1 ? "Counted over 26 working days" : "Time it once to be sure"} value={mins} onChange={setMins} min={1} max={60} />
        <Stepper label="Still needs a person, %" note="The unusual ones" value={left} onChange={setLeft} max={100} step={5} />
      </div>
      <figure className="km-out">
        <Row name={by} total={1} end={`${say(a)} a month`} segs={[{ n: 1, kind: "new", label: `${t.job} by hand, ${say(a)}` }]} />
        <Row name={own} total={100} end={`${say(b)} a month`} segs={[{ n: 100 - left, kind: "you", label: `Runs by itself, ${say(saved)} back` }, { n: left, kind: "new", label: `Needs a person, ${say(b)}` }]} />
        <figcaption aria-live="polite"><strong>{saved ? `About ${say(saved)} a month back for you or your staff.` : "Nothing saved yet. Keep doing it by hand for now."}</strong> Example numbers to start with. How much still needs a person depends on how you work, and we agree it in writing.</figcaption>
      </figure>
    </div>
  );
}
