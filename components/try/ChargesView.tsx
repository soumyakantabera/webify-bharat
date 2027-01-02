"use client";

import { useState } from "react";
import { Stepper } from "@/components/form";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** One month of what other companies bill you. Every rate is the visitor's own; the numbers shown are only a start. */
export function ChargesView() {
  const [sales, setSales] = useState(100000);
  const [rate, setRate] = useState(2);
  const [msgs, setMsgs] = useState(400);
  const [paise, setPaise] = useState(50);
  const [soft, setSoft] = useState(500);
  const rows = [
    { kind: "you", name: "Payment gateway", n: (sales * rate) / 100 },
    { kind: "fee", name: "WhatsApp messages", n: (msgs * paise) / 100 },
    { kind: "new", name: "Software licences", n: soft },
  ];
  const total = rows.reduce((t, r) => t + r.n, 0);
  return (
    <div className="km cv">
      <div className="km-in">
        <Stepper label="Online payments a month, ₹" note="What customers pay you online" value={sales} onChange={setSales} max={10000000} step={10000} />
        <Stepper label="Gateway fee, %" note="From your gateway's price page" value={rate} onChange={setRate} max={10} />
        <Stepper label="Template messages a month" note="Reminders, receipts and offers" value={msgs} onChange={setMsgs} max={100000} step={100} />
        <Stepper label="Price of one message, paise" note="From Meta's rate card" value={paise} onChange={setPaise} max={500} step={5} />
        <Stepper label="Licences a month, ₹" note="Zoho, Google or Microsoft" value={soft} onChange={setSoft} max={200000} step={100} />
      </div>
      <figure className="km-out">
        <div className="km-row">
          <h3>Billed by others<b>{inr(total)} a month</b></h3>
          <div className="km-bar" aria-hidden="true">{rows.filter((r) => r.n > 0).map((r) => <i key={r.name} className={`is-${r.kind}`} style={{ width: `${(r.n / (total || 1)) * 100}%` }} />)}</div>
          <ul>{rows.map((r) => <li key={r.name} className={`is-${r.kind}`}>{r.name}, {inr(r.n)}</li>)}</ul>
        </div>
        <figcaption aria-live="polite"><strong>{total ? "You pay these companies directly. None of it comes to us." : "Nothing to pay to others this month."}</strong> Example numbers to start with, not a quote. Put in your own rates. Tax is extra where it applies.</figcaption>
      </figure>
    </div>
  );
}
