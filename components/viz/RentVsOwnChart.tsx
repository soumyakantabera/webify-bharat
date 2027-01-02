"use client";

import { Building2, Star, Store } from "lucide-react";
import { useState } from "react";
import { Choices, Field } from "@/components/form";

type StageOpt = { slug: string; name: string; setup: number; monthly: number };
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const ICON = { starter: Store, business: Star, command: Building2 } as Record<string, typeof Star>;

/**
 * A 12-month comparison the visitor fills with *their own* numbers (content-plan §6.11), so nothing is guessed for
 * them. Renting is commission on repeat orders; owning is setup and 12 months of the plan.
 */
export function RentVsOwnChart({ stages, gstNote = "" }: { stages: StageOpt[]; gstNote?: string }) {
  const [orders, setOrders] = useState("");
  const [aov, setAov] = useState("");
  const [pct, setPct] = useState("");
  const [stage, setStage] = useState(stages.find((s) => s.slug === "business")?.slug ?? stages[0].slug);
  const p = Number(pct);
  const ready = Number(orders) > 0 && Number(aov) > 0 && p > 0 && p < 100;
  const left = [Number(orders) > 0, Number(aov) > 0, p > 0 && p < 100].filter((x) => !x).length;
  const st = stages.find((s) => s.slug === stage)!;
  const rent = ready ? Number(orders) * Number(aov) * (p / 100) * 12 : 0;
  const own = st.setup + st.monthly * 12;
  const max = Math.max(rent, own, 1);
  const digits = (v: string) => v.replace(/[^\d]/g, "").slice(0, 7);

  return (
    <div className="es is-rent">
      <form className="es-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Your orders through an app</legend>
          <div className="fm-three">
            <Field label="Repeat orders a month" inputMode="numeric" value={orders} placeholder="0" onChange={(e) => setOrders(digits(e.target.value))} />
            <Field label="Average order" before="₹" inputMode="numeric" value={aov} placeholder="0" onChange={(e) => setAov(digits(e.target.value))} />
            <Field label="Commission you pay" after="%" inputMode="decimal" value={pct} placeholder="0" onChange={(e) => setPct(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} />
          </div>
          <p className="fm-label">Compare it with your own channel on</p>
          <Choices label="Plan to compare" value={stage} onPick={setStage} options={stages.map((s) => { const I = ICON[s.slug] ?? Star; return { id: s.slug, name: s.name, note: `${inr(s.monthly)} a month`, icon: <I size={34} strokeWidth={2.2} aria-hidden="true" /> }; })} />
        </fieldset>
      </form>
      <div className="es-out" aria-live="polite">
        <h3>Over 12 months</h3>
        <div className="es-bar is-rent"><span>Commission on your regulars</span><b>{ready ? inr(rent) : "Your numbers first"}</b><i><u style={{ width: `${(rent / max) * 100}%` }} /></i></div>
        <div className="es-bar"><span>{st.name} plan, setup and 12 months{gstNote ? `, ${gstNote}` : ""}</span><b>{inr(own)}</b><i><u style={{ width: `${(own / max) * 100}%` }} /></i></div>
        <p className="es-say">{!ready ? `${left} ${left === 1 ? "number" : "numbers"} to go. Use the rate in your own contract; we don't guess it for you.` : rent > own ? `Your own channel costs ${inr(rent - own)} less over the year.` : `The app costs ${inr(own - rent)} less over the year. Stay on it for now.`}</p>
        <p>Your own channel includes your site, payments and WhatsApp for every customer, not only these orders. Keep the apps for new customers. Gateway and WhatsApp charges are extra.</p>
      </div>
    </div>
  );
}
