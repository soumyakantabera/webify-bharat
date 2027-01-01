"use client";

import { Check, Gauge, Globe2, IndianRupee, LayoutDashboard, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { featureRows, limitRows, stages, type FeatureCell, type StageSlug } from "@/lib/offers";

type Cells = Record<StageSlug, FeatureCell | number | null>;
/** Plain names for the rows worth comparing; values always come from lib/offers.ts. */
const GROUPS: { name: string; icon: LucideIcon; rows: [string, string][] }[] = [
  { name: "Website", icon: Globe2, rows: [["Hosting, SSL, backups, uptime monitoring", "Website, hosting, backups"], ["Google Business Profile setup", "Google profile and SEO basics"], ["White-label (your brand everywhere)", "Your brand everywhere"]] },
  { name: "Selling and getting paid", icon: IndianRupee, rows: [["Online store or booking module", "Online store or bookings"], ["Razorpay / Cashfree payments", "Razorpay or Cashfree payments"], ["Stripe international payments", "International payments (Stripe)"]] },
  { name: "Running the business", icon: LayoutDashboard, rows: [["Lead & customer tracker (Desk Lite)", "Customer and lead tracker"], ["Owner dashboard (Pulse)", "Owner dashboard"], ["Full CRM/ERP (Desk) — our prototype, or Odoo/Zoho configured", "Full CRM / ERP"], ["Staff portal with roles & access control (Team)", "Staff portal and access control"], ["GST invoicing & payment matching (Ledger)", "GST invoicing and matching"], ["Registrations filed (our fee)", "Registrations filed"], ["Support", "Support"]] },
];
const LIMITS = ["pages", "users", "products", "automations", "integrations", "locations", "changeHours", "orders"];
const TABLE: { name: string; icon: LucideIcon; rows: { name: string; cells: Cells }[] }[] = [
  ...GROUPS.map((g) => ({ ...g, rows: g.rows.map(([label, name]) => ({ name, cells: featureRows.find((f) => f.label === label)!.cells as Cells })) })),
  { name: "How much of it", icon: Gauge, rows: LIMITS.map((k) => limitRows.find((l) => l.key === k)!).map((l) => ({ name: l.label.replace(" (non-rollover)", ""), cells: l.cells as Cells })) },
];

function Cell({ v }: { v: FeatureCell | number | null }) {
  if (v === true || v === "₹0") return <Check className="pc-yes" size={24} strokeWidth={3} role="img" aria-label="Included" />;
  if (v === false || v === null) return <span className="nx-no">Not included</span>;
  if (typeof v === "number") return <b>{v.toLocaleString("en-IN")}</b>;
  if (v === "Full Desk") return <>Full</>;
  return <>{v.charAt(0).toUpperCase() + v.slice(1)}</>;
}

/** Every plan side by side on a computer. On a phone, one plan at a time, chosen with the buttons on top. */
export function PlanTable() {
  const [at, setAt] = useState<StageSlug>("business");
  const cls = (s: (typeof stages)[number]) => `${s.popular ? "is-pick" : ""}${s.slug === at ? " is-at" : ""}`;
  return (
    <div className="pc">
      <div className="pc-nav" role="group" aria-label="Plan to look at">{stages.map((s) => <button key={s.slug} type="button" aria-pressed={s.slug === at} onClick={() => setAt(s.slug)}>{s.name}<small>{s.monthly.replace("from ", "")}</small></button>)}</div>
      <table className="nx-compare">
        <thead><tr><th scope="col">What you get</th>{stages.map((s) => <th key={s.slug} scope="col" className={cls(s)}>{s.name}<small>{s.monthly} a month</small></th>)}</tr></thead>
        {TABLE.map((g) => (
          <tbody key={g.name}>
            <tr className="pc-group"><th scope="rowgroup" colSpan={5}><span><g.icon size={30} strokeWidth={2.2} aria-hidden="true" />{g.name}</span></th></tr>
            {g.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th>{stages.map((s) => <td key={s.slug} className={cls(s)}><Cell v={r.cells[s.slug]} /></td>)}</tr>)}
          </tbody>
        ))}
      </table>
    </div>
  );
}
