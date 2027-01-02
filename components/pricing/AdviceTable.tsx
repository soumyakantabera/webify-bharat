"use client";

import { Check, Minus } from "lucide-react";
import { useState } from "react";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { advisoryCompare, advisoryPlans } from "@/lib/compass";
import { waAdvisory } from "@/lib/wa";

const short = (n: string) => n.replace("Compass ", "");
const Cell = ({ v }: { v: boolean | string }) => v === true ? <span className="pc-yes"><Check size={24} strokeWidth={2.8} aria-hidden="true" /><span className="sr-only">Included</span></span> : v === false ? <span className="pc-no"><Minus size={20} strokeWidth={2.2} aria-hidden="true" /><span className="sr-only">Not included</span></span> : <>{v}</>;

/** The three monthly advice plans. Side by side on a computer, one at a time on a phone. */
export function AdviceTable() {
  const [at, setAt] = useState("growth");
  const cls = (p: (typeof advisoryPlans)[number]) => `${p.popular ? "is-pick" : ""}${p.slug === at ? " is-at" : ""}`;
  return (
    <div className="pc is-3">
      <div className="pc-nav" role="group" aria-label="Advice plan to look at">{advisoryPlans.map((p) => <button key={p.slug} type="button" aria-pressed={p.slug === at} onClick={() => setAt(p.slug)}>{short(p.name)}<small>{p.monthly}</small></button>)}</div>
      <table className="nx-compare">
        <thead><tr><th scope="col">What you get</th>{advisoryPlans.map((p) => <th key={p.slug} scope="col" className={cls(p)}>{short(p.name)}<small>{p.monthly} a month</small></th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Best for</th>{advisoryPlans.map((p) => <td key={p.slug} className={cls(p)}>{p.bestFor}</td>)}</tr>
          {advisoryCompare.map((r) => <tr key={r.label}><th scope="row">{r.label}</th>{r.cells.map((c, i) => <td key={i} className={cls(advisoryPlans[i])}><Cell v={c} /></td>)}</tr>)}
          <tr><th scope="row">Paid yearly, 12 months for 10</th>{advisoryPlans.map((p) => <td key={p.slug} className={cls(p)}>{p.annual.replace("/yr", "")}</td>)}</tr>
          <tr className="pc-ask"><th scope="row"><span className="sr-only">Ask about it</span></th>{advisoryPlans.map((p) => <td key={p.slug} className={cls(p)}><WhatsAppCTA message={waAdvisory(p.name)} context={`advisory-${p.slug}`} label={`Ask for ${short(p.name)}`} /></td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}
