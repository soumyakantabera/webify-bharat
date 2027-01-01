import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { featureRows, getStage, limitRows, stages, type FeatureCell, type StageSlug } from "@/lib/offers";
import { asset } from "@/lib/asset";
import { getLogo } from "@/lib/logos";
import { gstNote } from "@/lib/site";
import { AppWindow, ClipboardCheck, Flag, ListChecks, MessageCircle } from "lucide-react";
import { services, tradeGroups } from "@/lib/services";
import { waTier } from "@/lib/wa";

export function Section({ id, title, children, tone = "white", side, lead }: { id: string; title: string; children: ReactNode; tone?: "white" | "mist" | "navy"; side?: boolean; lead?: ReactNode }) {
  return (
    <section id={id} className={`nx-sec tone-${tone}`} aria-labelledby={`${id}-title`}>
      <div className={`nx-wrap${side ? " nx-side" : ""}`}>
        <div className="nx-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {lead ? <p>{lead}</p> : null}
        </div>
        <div className="nx-body">{children}</div>
      </div>
    </section>
  );
}

export function ServiceList() {
  return (
    <>
      <ul className="nx-services">
        {services.map((s) => (
          <li key={s.slug} className={`ink-${s.tone}`}>
            <h3><Link href={s.href}>{s.name}</Link></h3>
            <p>{s.line}</p>
            <p className="nx-from">{s.price} <span>a month</span></p>
          </li>
        ))}
      </ul>
      <p className="nx-after">
        Hosting, backups and WhatsApp support are in every plan. Setup fees are on the <Link href="/pricing">pricing page</Link>.
      </p>
    </>
  );
}

const GAP: [string, string, string, string[]][] = [
  ["Zoho, Odoo, Tally, Google", "Nobody to choose, set up and customise them", "We plan, configure or build it in your brand", ["tally", "zoho", "google"]],
  ["UPI and payment gateways", "Not connected to invoices, WhatsApp or books", "We connect them to the rest of your business", ["upi", "razorpay", "stripe"]],
  ["Zomato, Swiggy, Amazon", "Every repeat order pays the app again", "We build your own channel for regulars", ["zomato", "swiggy", "amazon"]],
  ["Freelancers and agencies", "Nobody who stays after launch", "Support is part of every monthly plan", []],
];

export function GapList() {
  return (
    <ul className="nx-gap">
      {GAP.map(([have, missing, us, logos]) => (
        <li key={have}><div><strong>{have}</strong>{logos.length ? <p aria-hidden="true">{logos.map((id) => { const l = getLogo(id); return l?.file ? <i key={id}><img src={asset(l.file)} alt="" height={26} loading="lazy" /></i> : null; })}</p> : null}</div><span>{missing}</span><b>{us}</b></li>
      ))}
    </ul>
  );
}

export function TradeCards() {
  return (
    <div className="nx-trades">
      {tradeGroups.map((t) => {
        const plan = getStage(t.plan)!;
        return (
          <article key={t.name} className={`tone-${t.tone}`}>
            <h3>{t.name}</h3>
            <p>{t.problem}</p>
            <ul>{t.builds.map((b) => <li key={b}>{b}</li>)}</ul>
            <p className="nx-fits">Fits the {plan.name} plan, {plan.monthly} a month</p>
            <p className="nx-more">{t.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</p>
          </article>
        );
      })}
    </div>
  );
}

const STEPS: [typeof Flag, string, string][] = [
  [MessageCircle, "Say hello", "Message us on WhatsApp. A real person replies within a few hours."],
  [AppWindow, "See a prototype", "We walk you through the one closest to your business."],
  [ClipboardCheck, "Approve the scope", "What we'll build, the setup fee and the monthly price, in writing."],
  [ListChecks, "Review the build", "You get a private preview. Nothing goes live without your OK."],
  [Flag, "Go live", "We train your team, then run and improve the system every month."],
];

export function Steps() {
  return (
    <ol className="nx-steps">
      {STEPS.map(([I, name, text]) => (
        <li key={name}><I size={42} strokeWidth={2.2} aria-hidden="true" /><h3>{name}</h3><p>{text}</p></li>
      ))}
    </ol>
  );
}

const PLAN_LINES: Record<StageSlug, string[]> = {
  starter: ["Custom website, 6 pages", "Google profile and email", "1 user, 1 location"],
  business: ["Store or bookings, payments", "WhatsApp automations", "3 users, 100 products"],
  command: ["Full CRM/ERP, staff portal", "GST invoicing, integrations", "15 users, 3 locations"],
  custom: ["Built from zero for you", "Dedicated account lead", "Limits agreed with you"],
};

export function Plans({ yearly = false, heading: H = "h3" }: { yearly?: boolean; heading?: "h2" | "h3" }) {
  const gst = gstNote();
  return (
    <div className="nx-plans">
      {stages.map((s) => (
        <article key={s.slug} className={s.popular ? "is-pick" : undefined}>
          <div className="nx-plan-top"><H>{s.name}</H>{s.popular ? <span>Suggested start</span> : null}</div>
          <p className="nx-best">{s.bestFor}</p>
          <p className="nx-price">{s.from ? <small>from </small> : null}{s.monthly.replace("from ", "")}<span> / month{gst ? ` ${gst}` : ""}</span></p>
          <p className="nx-setup">{s.setup} setup{yearly ? <><br />{s.slug === "custom" ? "Quoted after a strategy session" : `${s.annual.replace("/yr", "")} if paid yearly`}</> : null}</p>
          <WhatsAppCTA message={waTier(s.name)} context={`plan-${s.slug}`} label={`Ask about ${s.name}`} />
          <ul>{PLAN_LINES[s.slug].map((l) => <li key={l}>{l}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}

/** Plain names for the rows worth comparing; values always come from lib/offers.ts. */
const COMPARE: [string, string][] = [
  ["Hosting, SSL, backups, uptime monitoring", "Website, hosting, backups"],
  ["Google Business Profile setup", "Google profile and SEO basics"],
  ["White-label (your brand everywhere)", "Your brand everywhere"],
  ["Online store or booking module", "Online store or bookings"],
  ["Razorpay / Cashfree payments", "Razorpay or Cashfree payments"],
  ["Lead & customer tracker (Desk Lite)", "Customer and lead tracker"],
  ["Owner dashboard (Pulse)", "Owner dashboard"],
  ["Full CRM/ERP (Desk) — our prototype, or Odoo/Zoho configured", "Full CRM / ERP"],
  ["Staff portal with roles & access control (Team)", "Staff portal and access control"],
  ["GST invoicing & payment matching (Ledger)", "GST invoicing and matching"],
  ["Stripe international payments", "International payments (Stripe)"],
  ["Registrations filed (our fee)", "Registrations filed"],
  ["Support", "Support"],
];
const LIMITS = ["pages", "users", "products", "automations", "integrations", "locations", "changeHours", "orders"];

function Cell({ v }: { v: FeatureCell | number | null }) {
  if (v === true || v === "₹0")
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#1B6B52" strokeWidth="2.6" role="img" aria-label="Included"><path d="M4 10.5l4 4 8-9" /></svg>
    );
  if (v === false || v === null) return <span className="nx-no">Not included</span>;
  if (typeof v === "number") return <>{v.toLocaleString("en-IN")}</>;
  if (v === "Full Desk") return <>Full</>;
  return <>{v.charAt(0).toUpperCase() + v.slice(1)}</>;
}

export function PlanTable() {
  const rows = [
    ...COMPARE.map(([label, name]) => ({ name, cells: featureRows.find((f) => f.label === label)!.cells as Record<StageSlug, FeatureCell | number | null> })),
    ...LIMITS.map((k) => limitRows.find((l) => l.key === k)!).map((l) => ({ name: l.label.replace(" (non-rollover)", ""), cells: l.cells as Record<StageSlug, FeatureCell | number | null> })),
  ];
  return (
    <div className="nx-scroll" tabIndex={0} role="region" aria-label="Plan comparison table">
      <table className="nx-compare">
        <thead>
          <tr><th scope="col">What you get</th>{stages.map((s) => <th key={s.slug} scope="col" className={s.popular ? "is-pick" : undefined}>{s.name}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}><th scope="row">{r.name}</th>{stages.map((s) => <td key={s.slug} className={s.popular ? "is-pick" : undefined}><Cell v={r.cells[s.slug]} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const OWN: [string, "you" | "us"][] = [
  ["Customer list and every order", "you"],
  ["Domain, brand and content", "you"],
  ["Bank, payment and WhatsApp accounts", "you"],
  ["A full export if you stop", "you"],
  ["Software code", "us"],
  ["Hosting, security and backups", "us"],
  ["Fixes, updates and support", "us"],
];

/** Who holds what, as a two-column matrix. */
export function Owns() {
  return (
    <table className="nx-own">
      <thead>
        <tr><th scope="col"><span className="sr-only">Item</span></th><th scope="col">In your name</th><th scope="col">Run by us</th></tr>
      </thead>
      <tbody>
        {OWN.map(([item, who]) => (
          <tr key={item}>
            <th scope="row">{item}</th>
            {(["you", "us"] as const).map((c) => <td key={c} className={c}>{who === c ? <i><span className="sr-only">Yes</span></i> : null}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="nx-faq">
      {items.map((f, i) => (
        <Fold key={f.q} title={f.q} open={i === 0}><p>{f.a}</p></Fold>
      ))}
    </div>
  );
}

export function Fold({ title, children, open, id }: { title: string; children: ReactNode; open?: boolean; id?: string }) {
  return (
    <details open={open} className="nx-fold">
      <summary>{title}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg></summary>
      <div id={id}>{children}</div>
    </details>
  );
}
