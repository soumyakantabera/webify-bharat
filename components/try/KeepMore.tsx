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
