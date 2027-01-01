"use client";

import { ChartLine, Check, CircleQuestionMark, Flag, LifeBuoy, Megaphone, PackageSearch, ReceiptText, SquareKanban, TrendingUp, Unplug, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Choices } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { ADVISORY_RULES, advisoryOneOffs, advisoryPlans, COMPASS_CREDIT, compassOffers } from "@/lib/compass";
import { waAdvisory, waCompass } from "@/lib/wa";

type Kind = "once" | "month";
const NEED: { id: string; name: string; icon: LucideIcon; kind: Kind; offer: string; points?: string[] }[] = [
  { id: "start", name: "I'm starting and don't know where to begin", icon: Flag, kind: "once", offer: "session", points: ["Your goals, in order", "What you have and what's missing", "Quick wins you can do yourself"] },
  { id: "apps", name: "My apps don't talk to each other", icon: Unplug, kind: "once", offer: "audit", points: ["Website, payments and WhatsApp checked", "Every tool you pay for, and what it does", "What to fix first"] },
  { id: "erp", name: "I'm thinking about a CRM or ERP", icon: SquareKanban, kind: "once", offer: "roadmap", points: ["Custom, or Zoho, Odoo, Google or Microsoft", "What to build first, next and later", "A budget range for each phase"] },
  { id: "ads", name: "I spend on ads and can't see results", icon: Megaphone, kind: "once", offer: "marketing", points: ["What each channel brings today", "A new strategy", "A 90-day plan with a budget"] },
  { id: "leak", name: "I don't know which products make money", icon: PackageSearch, kind: "once", offer: "profit", points: ["Profit by product, service or branch", "Where the money leaks", "The fixes, in order"] },
  { id: "year", name: "I need last year's statements", icon: ReceiptText, kind: "once", offer: "year-end", points: ["Profit and loss, balance sheet, cash flow", "An annual report in plain language", "Made from your own books"] },
  { id: "blind", name: "I make a profit but don't see my numbers", icon: ChartLine, kind: "month", offer: "monthly" },
  { id: "grow", name: "Sales are growing, margins are slipping", icon: TrendingUp, kind: "month", offer: "growth" },
  { id: "loss", name: "I make sales and still lose money", icon: LifeBuoy, kind: "month", offer: "turnaround" },
];

function found(n: (typeof NEED)[number]) {
  if (n.kind === "month") {
    const p = advisoryPlans.find((x) => x.slug === n.offer)!;
    return { name: p.name, line: p.tagline, points: p.features.filter((f) => !f.startsWith("Everything in")).slice(0, 4), price: p.monthly, unit: "a month", foot: "Every plan has a live meeting online each week. Stop with 30 days' notice.", hue: "teal", message: waAdvisory(p.name) };
  }
  const c = compassOffers.find((x) => x.slug === n.offer);
  if (c) return { name: c.name, line: `You get a ${c.deliverable.charAt(0).toLowerCase()}${c.deliverable.slice(1)}.`, points: n.points!, price: c.price, unit: "once", foot: COMPASS_CREDIT.compassCreditable ? COMPASS_CREDIT.line : "", hue: "indigo", message: waCompass(c.name) };
  const o = advisoryOneOffs.find((x) => x.slug === n.offer)!;
  return { name: o.name, line: `You get: ${o.deliverable.toLowerCase()}.`, points: n.points!, price: o.price, unit: "once", foot: n.offer === "year-end" ? ADVISORY_RULES[1] : "No plan needed.", hue: "steel", message: waCompass(o.name) };
}

/** The visitor says what is wrong; the answer is one piece of advice work with its price. */
export function AdviceFinder() {
  const [at, setAt] = useState("apps");
  const n = NEED.find((x) => x.id === at)!;
  const f = found(n);
  return (
    <div className="kf af">
      <Choices label="What sounds like you" value={at} onPick={setAt} options={NEED.map((x) => ({ id: x.id, name: x.name, icon: <x.icon size={34} strokeWidth={2.2} aria-hidden="true" /> }))} />
      <article className={`kf-card hue-${f.hue}`} aria-live="polite">
        <n.icon size={64} strokeWidth={2} aria-hidden="true" />
        <h3>{f.name}</h3>
        <p>{f.line}</p>
        <ul>{f.points.map((p) => <li key={p}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{p}</li>)}</ul>
        <p className="af-price"><strong>{f.price}</strong> {f.unit}</p>
        {f.foot ? <p className="af-foot">{f.foot}</p> : null}
        <div className="kf-acts"><WhatsAppCTA message={f.message} context={`advice-${n.id}`} label="Ask about this" /></div>
      </article>
      <p className="af-else"><CircleQuestionMark size={24} strokeWidth={2.2} aria-hidden="true" />None of these? The first WhatsApp chat is free. Tell us what&apos;s not working and we&apos;ll say where to start.</p>
    </div>
  );
}
