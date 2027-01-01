"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, Factory, GraduationCap, Stethoscope, Store, Utensils } from "lucide-react";
import { BADGE, Plate } from "@/components/site/Plate";
import { asset } from "@/lib/asset";
import { PHOTOS, type PhotoId } from "@/lib/photos";
import type { Hue } from "@/lib/section-icons";

/** What the owner would look at each morning, one real view per trade. All figures are sample data. */

const pct = (v: number, max: number) => `${(v / max) * 100}%`;

function Key({ items }: { items: [string, string][] }) {
  return <ul className="vz-key">{items.map(([c, n]) => <li key={n}><i className={c} />{n}</li>)}</ul>;
}

/** Retail: when each regular last ordered, and who is due now. */
function Regulars() {
  const rows: [string, number[], number][] = [
    ["Meena D.", [3, 33, 62], 92],
    ["Arjun S.", [10, 24, 39, 53, 68, 82], 97],
    ["Kavita R.", [17, 46, 75], 105],
    ["Imran Q.", [6, 36, 65], 90],
    ["Lata P.", [20, 41, 63, 84], 106],
  ];
  return (
    <>
      <div className="vz-lines">
        {rows.map(([n, past, next]) => (
          <div key={n} className="vz-row">
            <span>{n}</span>
            <div className="vz-track">
              {past.map((d) => <i key={d} className="dot c-blue" style={{ left: pct(d, 110) }} title={`${n}: ordered, day ${d}`} />)}
              <i className={`dot is-ring ${next < 98 ? "r-ochre" : "r-grey"}`} style={{ left: pct(next, 110) }} title={`${n}: next order expected`} />
            </div>
          </div>
        ))}
        <div className="vz-row vz-axis"><span /><div className="vz-track">{["Oct", "Nov", "Dec", "Jan"].map((m, i) => <em key={m} style={{ left: pct(i * 30, 110) }}>{m}</em>)}</div></div>
      </div>
      <Key items={[["c-blue", "Ordered"], ["r-ochre", "Due this week"], ["r-grey", "Due later"]]} />
    </>
  );
}

/** Restaurants: one evening's orders by hour and where they came from. */
function Hours() {
  const h: [string, number, number][] = [["12", 9, 6], ["1", 14, 9], ["2", 8, 7], ["3", 3, 2], ["6", 5, 4], ["7", 13, 10], ["8", 21, 14], ["9", 18, 12], ["10", 9, 8]];
  return (
    <>
      <ul className="vz-cols">
        {h.map(([t, d, a]) => (
          <li key={t} title={`${t} pm: ${d} direct, ${a} through apps`}>
            {t === "8" ? <small>{d + a}</small> : null}
            <b className="c-ochre" style={{ height: `${a * 5}px` }} />
            <b className="c-blue" style={{ height: `${d * 5}px` }} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <Key items={[["c-blue", "Direct orders"], ["c-ochre", "Delivery apps"]]} />
    </>
  );
}

/** Clinics: two chairs through the day. Minutes from 9:30 to 18:30. */
function Chairs() {
  const rows: [string, [number, number, string, string][]][] = [
    ["Dr. Rao", [[0, 60, "Arun", "c-navy"], [60, 30, "Sana", "c-navy"], [105, 45, "Joseph", "c-navy"], [330, 60, "Ritu", "c-navy"], [405, 30, "Open", "is-open"], [450, 60, "Dev", "c-navy"]]],
    ["Dr. Bose", [[30, 45, "Lata", "c-navy"], [90, 75, "Open", "is-open"], [330, 45, "Imran", "c-navy"], [390, 90, "Nisha", "c-navy"]]],
  ];
  return (
    <>
      <div className="vz-lines vz-chairs">
        {rows.map(([n, b]) => (
          <div key={n} className="vz-row">
            <span>{n}</span>
            <div className="vz-track">{b.map(([s, l, who, c]) => <i key={s} className={`slot ${c}`} style={{ left: pct(s, 540), width: `calc(${pct(l, 540)} - 2px)` }} title={who}>{l >= 60 ? <u>{who}</u> : null}</i>)}</div>
          </div>
        ))}
        <div className="vz-row vz-axis"><span /><div className="vz-track">{["9:30", "11:30", "1:30", "3:30", "5:30"].map((m, i) => <em key={m} style={{ left: pct(i * 120, 540) }}>{m}</em>)}</div></div>
      </div>
      <Key items={[["c-navy", "Booked and paid"], ["is-open", "Open slot"]]} />
    </>
  );
}

/** Coaching: who has paid which month. */
function Fees() {
  const months = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
  const rows: [string, string][] = [["Aisha", "pppppp"], ["Rohan", "pppppd"], ["Sneha", "ppppdd"], ["Vikram", "pppppp"], ["Tara", "-ppppp"], ["Nikhil", "pppppd"]];
  const name: Record<string, string> = { p: "Paid", d: "Due", "-": "Not joined yet" };
  return (
    <>
      <table className="vz-fees">
        <thead><tr><td />{months.map((m) => <th key={m} scope="col">{m}</th>)}</tr></thead>
        <tbody>{rows.map(([n, s]) => <tr key={n}><th scope="row">{n}</th>{[...s].map((c, i) => <td key={i} title={`${n}, ${months[i]}: ${name[c]}`}><i className={c === "p" ? "c-green" : c === "d" ? "r-ochre" : ""}><span className="sr-only">{name[c]}</span></i></td>)}</tr>)}</tbody>
      </table>
      <Key items={[["c-green", "Paid"], ["r-ochre", "Due, reminder sent"]]} />
    </>
  );
}

/** Manufacturers: how far each dealer order has got. */
function Board() {
  const stages = ["Confirmed", "Making", "Packed", "Sent"];
  const rows: [string, string, number][] = [["D-218", "Verma Hardware", 1], ["D-217", "Khan Sanitary", 2], ["D-216", "Shree Tools", 3], ["D-215", "Nair & Sons", 4], ["E-041", "Al Noor, Dubai", 2]];
  return (
    <table className="vz-board">
      <thead><tr><th scope="col">Order</th>{stages.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
      <tbody>
        {rows.map(([id, who, at]) => (
          <tr key={id}>
            <th scope="row">{who}<small>{id}</small></th>
            {stages.map((s, i) => <td key={s}><i className={i < at ? (at === 4 ? "c-green" : "c-blue") : ""}><span className="sr-only">{i < at ? "Done" : "Not yet"}</span></i></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const TRADES: { icon: typeof Store; hue: Hue; photo: PhotoId; name: string; view: string; pain: string; does: string[]; href: string; chart: ReactNode }[] = [
  { icon: Store, hue: "blue", photo: "IMG-I-RET-2", name: "Retail and kirana", view: "Which regulars are due", pain: "Regulars order on WhatsApp and half the messages get lost.", does: ["A repeat-order list your regulars reorder from", "UPI into the business account, with an invoice each time", "A nudge when a regular is due"], href: "/industries/retail", chart: <Regulars /> },
  { icon: Utensils, hue: "brick", photo: "IMG-I-RES-1", name: "Restaurants", view: "Friday's orders by hour", pain: "Your regulars order through the apps, and the apps take a cut.", does: ["A direct-order menu, alongside the apps", "Table bookings and order status on WhatsApp", "Payments matched to orders automatically"], href: "/industries/restaurant", chart: <Hours /> },
  { icon: Stethoscope, hue: "green", photo: "IMG-I-CLI-2", name: "Clinics", view: "Tuesday, both chairs", pain: "No-shows, and phone tag with patients all morning.", does: ["Online slots with WhatsApp reminders", "Consultation fee at booking", "Patient follow-ups in one place"], href: "/industries/healthcare", chart: <Chairs /> },
  { icon: GraduationCap, hue: "ochre", photo: "IMG-I-EDU-1", name: "Coaching and education", view: "Who has paid, month by month", pain: "Enquiries in five notebooks, and fees chased by hand.", does: ["An admissions list from enquiry to enrolled", "Fee instalments with automatic reminders", "Class updates to parents on WhatsApp"], href: "/industries/education", chart: <Fees /> },
  { icon: Factory, hue: "navy", photo: "IMG-H05", name: "Manufacturers and exporters", view: "Where every dealer order is", pain: "Dealer orders come by phone; dispatch runs on memory.", does: ["A portal with each dealer's own prices", "Card payments from buyers abroad", "Invoices that flow into Tally"], href: "/industries/manufacturing", chart: <Board /> },
];

const BY_INDUSTRY: Record<string, number> = { retail: 0, restaurant: 1, healthcare: 2, education: 3, manufacturing: 4, exporters: 4 };

/** One trade's view on its own, for page heroes. */
export function TradeView({ slug }: { slug: string }) {
  const t = TRADES[BY_INDUSTRY[slug]];
  if (!t) return null;
  return (
    <figure className={`nx-view slab h-${t.hue}`}>
      <figcaption className="slab-head"><Plate size="lg"><t.icon {...BADGE.lg} /></Plate><strong className="slab-title">{t.view}</strong><span className="slab-note">Sample data</span></figcaption>
      <div className="slab-well">{t.chart}</div>
    </figure>
  );
}

/** Pick a trade: its photo fills the slab, its problem sits on the left, its morning screen on glass at the right. */
export function Trades() {
  const [at, setAt] = useState(0);
  const t = TRADES[at];
  return (
    <div className={`slab nx-trade h-${t.hue}`}>
      <div className="nx-trade-photo"><img key={t.photo} src={asset(`/images/p/${t.photo}-1200.webp`)} srcSet={`${asset(`/images/p/${t.photo}-640.webp`)} 640w, ${asset(`/images/p/${t.photo}-1200.webp`)} 1200w`} sizes="(min-width: 1312px) 1184px, 100vw" width={1200} height={900} alt={PHOTOS[t.photo]} loading="lazy" decoding="async" /></div>
      <div className="nx-trade-tabs" role="group" aria-label="Choose a trade">
        {TRADES.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}><x.icon size={24} strokeWidth={1.6} aria-hidden="true" />{x.name}</button>
        ))}
      </div>
      <div className="nx-trade-copy">
        <h3>{t.pain}</h3>
        <ul>{t.does.map((d) => <li key={d}><Check size={18} strokeWidth={2.25} aria-hidden="true" />{d}</li>)}</ul>
        <p><Link href={t.href}>More on {t.name.toLowerCase()}</Link></p>
      </div>
      <figure className="nx-view" key={t.name}>
        <figcaption><strong>{t.view}</strong><span>Sample data</span></figcaption>
        {t.chart}
      </figure>
    </div>
  );
}
