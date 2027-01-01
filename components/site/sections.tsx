import Link from "next/link";
import type { ReactNode } from "react";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { stages, type StageSlug } from "@/lib/offers";
import { asset } from "@/lib/asset";
import { getLogo } from "@/lib/logos";
import { gstNote } from "@/lib/site";
import { AppWindow, Building2, Check, ClipboardCheck, Flag, KeyRound, ListChecks, MessageCircle, Ruler, Star, Store, Wrench } from "lucide-react";
import { services } from "@/lib/services";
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

const PLAN_ICON = { starter: Store, business: Star, command: Building2, custom: Ruler };

export function Plans({ yearly = false, heading: H = "h3" }: { yearly?: boolean; heading?: "h2" | "h3" }) {
  const gst = gstNote();
  return (
    <div className="nx-plans">
      {stages.map((s) => { const I = PLAN_ICON[s.slug]; return (
        <article key={s.slug} className={s.popular ? "is-pick" : undefined}>
          <I size={46} strokeWidth={2.2} aria-hidden="true" className="nx-plan-ic" />
          <div className="nx-plan-top"><H>{s.name}</H>{s.popular ? <span>Suggested start</span> : null}</div>
          <p className="nx-best">{s.bestFor}</p>
          <p className="nx-price">{s.from ? <small>from </small> : null}{s.monthly.replace("from ", "")}<span> / month{gst ? ` ${gst}` : ""}</span></p>
          <p className="nx-setup">{s.setup} setup{yearly ? <><br />{s.slug === "custom" ? "Quoted after a strategy session" : `${s.annual.replace("/yr", "")} if paid yearly`}</> : null}</p>
          <WhatsAppCTA message={waTier(s.name)} context={`plan-${s.slug}`} label={`Ask about ${s.name}`} />
          <ul>{PLAN_LINES[s.slug].map((l) => <li key={l}>{l}</li>)}</ul>
          <Link href={`/pricing/${s.slug}`} className="nx-plan-more">Everything in {s.name}</Link>
        </article>
      ); })}
    </div>
  );
}

const OWN = [
  { name: "In your name", hue: "blue", icon: KeyRound, items: ["Customer list and every order", "Domain, brand and content", "Bank, payment and WhatsApp accounts", "A full export if you stop"] },
  { name: "Run by us", hue: "slate", icon: Wrench, items: ["Software code", "Hosting, security and backups", "Fixes, updates and support"] },
];

/** Who holds what: two coloured tiles. */
export function Owns() {
  return (
    <div className="ow">
      {OWN.map((o) => (
        <article key={o.name} className={`hue-${o.hue}`}>
          <o.icon size={54} strokeWidth={2.1} aria-hidden="true" />
          <h3>{o.name}</h3>
          <ul>{o.items.map((i) => <li key={i}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{i}</li>)}</ul>
        </article>
      ))}
    </div>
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
