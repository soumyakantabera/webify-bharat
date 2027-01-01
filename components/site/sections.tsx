import Link from "next/link";
import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import { Icon } from "@/components/Icon";
import { Badge, Tile } from "@/components/site/glass";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { featureRows, getStage, limitRows, stages, type FeatureCell, type StageSlug } from "@/lib/offers";
import { asset } from "@/lib/asset";
import { getLogo } from "@/lib/logos";
import { gstNote } from "@/lib/site";
import { sectionIcon, type Hue } from "@/lib/section-icons";
import { tradeGroups } from "@/lib/services";
import { waTier } from "@/lib/wa";

/** A page section. Its icon and hue come from lib/section-icons.ts unless given here. */
export function Section({ id, title, children, tone = "white", side, lead, icon, hue }: { id: string; title: string; children: ReactNode; tone?: "white" | "mist" | "navy"; side?: boolean; lead?: ReactNode; icon?: string; hue?: Hue }) {
  const [i, h] = sectionIcon(id);
  return (
    <section id={id} className={`nx-sec tone-${tone} lit-${hue ?? h}`} aria-labelledby={`${id}-title`}>
      <div className={`nx-wrap${side ? " nx-side" : ""}`}>
        <div className="nx-head">
          <Badge icon={icon ?? i} hue={hue ?? h} size="xl" />
          <h2 id={`${id}-title`}>{title}</h2>
          {lead ? <p>{lead}</p> : null}
        </div>
        <div className="nx-body">{children}</div>
      </div>
    </section>
  );
}

const GAP: { icon: string; hue: Hue; have: string; missing: string; us: string; logos: string[] }[] = [
  { icon: "Stack", hue: "navy", have: "Zoho, Odoo, Tally, Google", missing: "Nobody to choose, set up and customise them", us: "We plan, configure or build it in your brand", logos: ["tally", "zoho", "google"] },
  { icon: "custom:rupee-coin", hue: "green", have: "UPI and payment gateways", missing: "Not connected to invoices, WhatsApp or books", us: "We connect them to the rest of your business", logos: ["upi", "razorpay", "stripe"] },
  { icon: "ShoppingBag", hue: "brick", have: "Zomato, Swiggy, Amazon", missing: "Every repeat order pays the app again", us: "We build your own channel for regulars", logos: ["zomato", "swiggy", "amazon"] },
  { icon: "HandWaving", hue: "ochre", have: "Freelancers and agencies", missing: "Nobody who stays after launch", us: "Support is part of every monthly plan", logos: [] },
];

export function GapList() {
  return (
    <ul className="tiles is-2 nx-gaps">
      {GAP.map((g) => (
        <Tile key={g.have} as="li" icon={g.icon} hue={g.hue} title={g.have}>
          {g.logos.length ? <p className="gap-logos" aria-hidden="true">{g.logos.map((id) => { const l = getLogo(id); return l?.file ? <i key={id}><img src={asset(l.file)} alt="" height={20} loading="lazy" /></i> : null; })}</p> : null}
          <p className="gap-no"><X size={18} strokeWidth={2.25} role="img" aria-label="What's missing:" />{g.missing}</p>
          <p className="gap-yes"><Check size={18} strokeWidth={2.5} role="img" aria-label="What we do:" />{g.us}</p>
        </Tile>
      ))}
    </ul>
  );
}

const TRADE_ICON: Record<string, string> = { blue: "Storefront", green: "FirstAidKit", navy: "Factory" };

export function TradeCards() {
  return (
    <div className="nx-trades">
      {tradeGroups.map((t) => {
        const plan = getStage(t.plan)!;
        return (
          <article key={t.name} className={`slab h-${t.tone}`}>
            <div className="slab-head"><Badge icon={TRADE_ICON[t.tone]} size="lg" /><div><h3 className="slab-title">{t.name}</h3></div></div>
            <p>{t.problem}</p>
            <ul>{t.builds.map((b) => <li key={b}><Check size={18} strokeWidth={2.5} aria-hidden="true" />{b}</li>)}</ul>
            <p className="nx-fits">Fits the {plan.name} plan, {plan.monthly} a month</p>
            <p className="nx-more">{t.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</p>
          </article>
        );
      })}
    </div>
  );
}

const STEPS: [string, string, string, Hue][] = [
  ["Say hello", "Message us on WhatsApp. A real person replies within a few hours.", "ChatCircleDots", "green"],
  ["See a prototype", "We walk you through the one closest to your business.", "AppWindow", "blue"],
  ["Approve the scope", "What we'll build, the setup fee and the monthly price, in writing.", "ClipboardList", "ochre"],
  ["Review the build", "You get a private preview. Nothing goes live without your OK.", "ListChecks", "blue"],
  ["Go live", "We train your team, then run and improve the system every month.", "RocketLaunch", "green"],
];

export function Steps() {
  return (
    <ol className="nx-steps tiles">
      {STEPS.map(([name, text, icon, hue], i) => (
        <Tile key={name} as="li" row icon={icon} hue={hue} title={name} step={i + 1}><p>{text}</p></Tile>
      ))}
    </ol>
  );
}

const PLAN_HUE: Record<StageSlug, Hue> = { starter: "green", business: "blue", command: "navy", custom: "ochre" };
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
        <article key={s.slug} className={`tile h-${PLAN_HUE[s.slug]}${s.popular ? " is-solid is-pick" : ""}`}>
          <div className="nx-plan-top"><Badge icon={s.icon} />{s.popular ? <span>Suggested start</span> : null}</div>
          <H className="tile-title">{s.name}</H>
          <p className="nx-best">{s.bestFor}</p>
          <p className="nx-price">{s.from ? <small>from </small> : null}{s.monthly.replace("from ", "")}<span> / month{gst ? ` ${gst}` : ""}</span></p>
          <p className="nx-setup">{s.setup} setup{yearly ? <><br />{s.slug === "custom" ? "Quoted after a strategy session" : `${s.annual.replace("/yr", "")} if paid yearly`}</> : null}</p>
          <WhatsAppCTA message={waTier(s.name)} context={`plan-${s.slug}`} label={`Ask about ${s.name}`} />
          <ul>{PLAN_LINES[s.slug].map((l) => <li key={l}><Check size={16} strokeWidth={2.5} aria-hidden="true" />{l}</li>)}</ul>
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
          <tr><th scope="col">What you get</th>{stages.map((s) => <th key={s.slug} scope="col" className={s.popular ? "is-pick" : undefined}><Badge icon={s.icon} hue={PLAN_HUE[s.slug]} size="sm" />{s.name}</th>)}</tr>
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

const OWN: { title: string; icon: string; hue: Hue; items: [string, string][] }[] = [
  { title: "In your name", icon: "Key", hue: "green", items: [["Customer list and every order", "AddressBook"], ["Domain, brand and content", "Globe"], ["Bank, payment and WhatsApp accounts", "Bank"], ["A full export if you stop", "Package"]] },
  { title: "Run by us", icon: "HandWaving", hue: "blue", items: [["Software code", "AppWindow"], ["Hosting, security and backups", "ShieldCheck"], ["Fixes, updates and support", "Lifebuoy"]] },
];

/** Who holds what: one filled tile for the owner, one clear tile for us. */
export function Owns() {
  return (
    <div className="tiles is-2 nx-owns">
      {OWN.map((o, i) => (
        <Tile key={o.title} icon={o.icon} hue={o.hue} title={o.title} solid={i === 0}>
          <ul>{o.items.map(([t, ic]) => <li key={t}><Icon name={ic} size={20} />{t}</li>)}</ul>
        </Tile>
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
