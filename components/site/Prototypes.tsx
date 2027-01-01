"use client";

import { Boxes, CalendarDays, Check, Minus, Plus, ShoppingBag, Stethoscope, Utensils } from "lucide-react";
import { useState, type ReactNode } from "react";
import { BADGE, Plate } from "@/components/site/Plate";
import { Rolling } from "@/components/site/Rolling";
import type { Hue } from "@/lib/section-icons";

/**
 * Three working sample systems. The visitor acts as the customer and sees the
 * order reach the business. All names, prices and orders are sample data.
 * Parts and rules: DESIGN.md, section 12.
 */
type LucideIcon = typeof Check;
const TABS: { name: string; does: string; icon: LucideIcon; hue: Hue }[] = [
  { name: "Restaurant", does: "Order a meal", icon: Utensils, hue: "brick" },
  { name: "Clinic", does: "Book a slot", icon: Stethoscope, hue: "green" },
  { name: "Dealer portal", does: "Restock parts", icon: Boxes, hue: "blue" },
];

const MENU = [
  { name: "Veg thali", note: "rice, dal, roti", price: 180, veg: true },
  { name: "Chicken curry", note: "with rice", price: 220, veg: false },
  { name: "Masala dosa", note: "two chutneys", price: 110, veg: true },
  { name: "Paneer masala", note: "two butter roti", price: 240, veg: true },
];
const PARTS = [
  { name: "Brass valve 1/2 in", code: "GT-104, box of 20", price: 2360 },
  { name: "Ball valve 3/4 in", code: "GT-118, box of 12", price: 2148 },
  { name: "PTFE tape", code: "GT-220, box of 100", price: 950 },
];
const TIMES = ["10:00", "10:30", "11:00", "11:30", "12:00", "5:00", "5:30", "6:00"];
const TAKEN = ["10:30", "12:00", "5:30"];
const FOOD_START = [1, 0, 2, 0];
const PARTS_START = [4, 2, 0];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const total = (qty: number[], list: { price: number }[]) => qty.reduce((sum, q, i) => sum + q * list[i].price, 0);

type Row = { cells: string[]; done?: boolean; fresh?: boolean };
/** A figure above the table. Numbers roll to their new value; text just changes. */
type Kpi = { name: string; value: number | string; money?: boolean };

function Stepper({ name, qty, onChange }: { name: string; qty: number; onChange: (next: number) => void }) {
  return (
    <div className="nx-step">
      <button type="button" aria-label={`One less ${name}`} disabled={!qty} onClick={() => onChange(Math.max(0, qty - 1))}><Minus size={18} strokeWidth={2.25} aria-hidden="true" /></button>
      <span>{qty}</span>
      <button type="button" aria-label={`One more ${name}`} onClick={() => onChange(Math.min(20, qty + 1))}><Plus size={18} strokeWidth={2.25} aria-hidden="true" /></button>
    </div>
  );
}

function FoodMark({ veg }: { veg: boolean }) {
  const colour = veg ? "#1B7A3D" : "#8A3B1E";
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"}>
      <path d="M1 1H13V13H1Z" stroke={colour} strokeWidth="1.5" />
      {veg ? <circle cx="7" cy="7" r="3" fill={colour} /> : <path d="M7 3.5L10.5 10H3.5Z" fill={colour} />}
    </svg>
  );
}

/** Customer's phone on coloured glass, owner's desk in the well, and a notice that joins the two. */
function Demo({ hue, icon: I, shop, line, children, action, onAction, title, viewer, kpis, chart, cols, rows, note, notice }: {
  hue: Hue;
  icon: LucideIcon;
  shop: string;
  line: string;
  children: ReactNode;
  action: string;
  onAction: () => void;
  title: string;
  viewer: string;
  kpis: Kpi[];
  chart: ReactNode;
  cols: string[];
  rows: Row[];
  note: string;
  /** Shown over both screens once the customer has acted. */
  notice: [string, string] | null;
}) {
  return (
    <div className={`slab is-split nx-demo h-${hue}`}>
      <div className="slab-side">
        <p className="nx-who">Your customer&apos;s phone</p>
        <div className="nx-phone">
          <div className="nx-phone-top">
            <Plate size="sm"><I {...BADGE.sm} /></Plate>
            <div><strong>{shop}</strong><span>{line}</span></div>
          </div>
          {children}
          <button type="button" className="nx-phone-go" onClick={onAction}>{action}</button>
        </div>
        {notice ? (
          <div className="nx-notice h-green" aria-hidden="true">
            <Plate size="sm"><Check {...BADGE.sm} /></Plate>
            <span><strong>{notice[0]}</strong>{notice[1]}</span>
          </div>
        ) : null}
      </div>
      <div className="slab-well nx-desk">
        <div className="nx-desk-top">
          <div><strong>{title}</strong><span>{viewer}</span></div>
          <em>Sample data</em>
        </div>
        <dl className="kpis">
          {kpis.map((k) => <div key={k.name}><dt>{k.name}</dt><dd>{typeof k.value === "number" ? <Rolling value={k.value} money={k.money} /> : k.value}</dd></div>)}
        </dl>
        {chart}
        <div className="nx-scroll" tabIndex={0} role="region" aria-label={`${title}, sample table`}>
          <table>
            <thead><tr>{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.cells[0]} className={r.fresh ? "is-fresh" : undefined}>
                  <th scope="row">{r.cells[0]}</th>
                  {r.cells.slice(1).map((c, i, all) => <td key={i}>{i === all.length - 1 ? <span className={r.done ? "nx-paid" : "nx-wait"}>{c}</span> : c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="nx-desk-note" aria-live="polite">{note}</p>
      </div>
    </div>
  );
}

/** Plates in the four orders already on the board, by dish. */
const COOKING = [3, 1, 3, 1];

function Restaurant() {
  const [qty, setQty] = useState(FOOD_START);
  const [placed, setPlaced] = useState(false);
  const sum = total(qty, MENU);
  const items = MENU.flatMap((m, i) => (qty[i] ? [`${qty[i]} ${m.name.toLowerCase()}`] : [])).join(", ");
  const rows: Row[] = [
    { cells: ["1042", "Dev K.", "2 veg thali", "₹360", "UPI received"], done: true },
    { cells: ["1041", "Farida K.", "1 chicken curry, 1 veg thali", "₹400", "UPI received"], done: true },
    { cells: ["1040", "Mohan L.", "3 masala dosa", "₹330", "Cash on delivery"] },
    { cells: ["1039", "Anita B.", "1 paneer masala", "₹240", "UPI received"], done: true },
  ];
  if (placed) rows.unshift({ cells: ["1043", "Ritu S.", items, inr(sum), "UPI received"], done: true, fresh: true });
  const plates = MENU.map((_, i) => COOKING[i] + (placed ? qty[i] : 0));
  const most = Math.max(6, ...plates);
  return (
    <Demo
      hue="brick"
      icon={Utensils}
      shop="Annapurna Rasoi"
      line="Order direct. Delivery in Salt Lake."
      action={placed ? "Order placed. Start again" : sum ? `Pay ${inr(sum)} by UPI` : "Add something to order"}
      onAction={() => {
        if (placed) setQty(FOOD_START);
        if (placed || sum) setPlaced(!placed);
      }}
      title="Kitchen orders"
      viewer="What the owner sees"
      kpis={[
        { name: "Orders open", value: rows.length },
        { name: "Received by UPI", value: 1000 + (placed ? sum : 0), money: true },
        { name: "Cash to collect", value: 330, money: true },
      ]}
      chart={
        <div className="nx-cook">
          <p>Plates to cook now</p>
          <ul>{MENU.map((m, i) => <li key={m.name}><span>{m.name}</span><i><b style={{ width: `${(COOKING[i] / most) * 100}%` }} />{placed && qty[i] ? <b className="is-new" style={{ width: `${(qty[i] / most) * 100}%` }} /> : null}</i><em>{plates[i]}</em></li>)}</ul>
        </div>
      }
      cols={["Order", "Customer", "Items", "Amount", "Payment"]}
      rows={rows}
      notice={placed ? [`${inr(sum)} received by UPI`, "Order 1043 is in the kitchen"] : null}
      note={placed ? "Order 1043 came straight to the kitchen. Ritu is saved as your customer, and no app took a commission." : "Waiting for the next order. Place one on the phone."}
    >
      <ul className="nx-list">
        {MENU.map((m, i) => (
          <li key={m.name}>
            <div>
              <strong><FoodMark veg={m.veg} /> {m.name}</strong>
              <span>{inr(m.price)}, {m.note}</span>
            </div>
            <Stepper name={m.name} qty={qty[i]} onChange={(n) => { setPlaced(false); setQty(qty.map((q, k) => (k === i ? n : q))); }} />
          </li>
        ))}
      </ul>
    </Demo>
  );
}

function Clinic() {
  const [slot, setSlot] = useState("11:00");
  const [booked, setBooked] = useState(false);
  const rows: Row[] = [
    { cells: ["10:30", "Arun P.", "Root canal, 2nd visit", "₹2,000", "Confirmed"], done: true },
    { cells: ["12:00", "Sana M.", "Cleaning", "₹800", "Confirmed"], done: true },
    { cells: ["5:30", "Joseph M.", "Consultation", "₹500", "Reminder sent"] },
  ];
  if (booked) rows.push({ cells: [slot, "Ritu S.", "Consultation", "₹500", "Paid, new"], done: true, fresh: true });
  rows.sort((a, b) => TIMES.indexOf(a.cells[0]) - TIMES.indexOf(b.cells[0]));
  return (
    <Demo
      hue="green"
      icon={Stethoscope}
      shop="Sunrise Dental"
      line="Consultation with Dr. Rao, ₹500"
      action={booked ? `Booked for ${slot}. Start again` : `Book ${slot} and pay ₹500`}
      onAction={() => setBooked(!booked)}
      title="Tuesday, front desk"
      viewer="What reception sees"
      kpis={[
        { name: "Booked", value: `${rows.length} of 8` },
        { name: "Still open", value: `${8 - rows.length} slots` },
        { name: "Fees today", value: 3300 + (booked ? 500 : 0), money: true },
      ]}
      chart={
        <div className="nx-daybar">
          <p>Dr. Rao&apos;s day</p>
          <ol>{TIMES.map((t) => { const r = rows.find((x) => x.cells[0] === t); return <li key={t} className={r ? (r.fresh ? "is-new" : "is-on") : undefined}><i>{r ? r.cells[1].split(" ")[0] : "Open"}</i>{t}</li>; })}</ol>
        </div>
      }
      cols={["Time", "Patient", "Visit", "Fee", "Status"]}
      rows={rows}
      notice={booked ? ["₹500 paid, slot held", `Ritu S., Tuesday ${slot}`] : null}
      note={booked ? "Ritu is on the list with her fee paid. Her WhatsApp reminder is scheduled, so nobody has to call." : "Three patients so far. Book a slot on the phone."}
    >
      <div className="nx-slots">
        <strong><CalendarDays size={18} strokeWidth={2} aria-hidden="true" />Tuesday</strong>
        <div>
          {TIMES.map((t) => (
            <button key={t} type="button" disabled={TAKEN.includes(t)} aria-pressed={slot === t} onClick={() => { setSlot(t); setBooked(false); }}>
              {t}
            </button>
          ))}
        </div>
        <p>Crossed-out times are taken. A WhatsApp reminder goes out the evening before.</p>
      </div>
    </Demo>
  );
}

const STAGES = ["To confirm", "In production", "Packed", "Dispatched"];

function Dealer() {
  const [qty, setQty] = useState(PARTS_START);
  const [sent, setSent] = useState(false);
  const goods = total(qty, PARTS);
  const rows: Row[] = [
    { cells: ["D-217", "Khan Sanitary", "₹41,300", "In production", "Posted"], done: true },
    { cells: ["D-216", "Shree Tools", "₹18,762", "Packed", "Posted"], done: true },
    { cells: ["D-215", "Nair & Sons", "₹63,720", "Dispatched", "Posted"], done: true },
    { cells: ["D-214", "Verma Hardware", "₹22,420", "Dispatched", "Posted"], done: true },
  ];
  if (sent) rows.unshift({ cells: ["D-218", "Verma Hardware", inr(goods * 1.18), "To confirm", "Draft ready"], fresh: true });
  return (
    <Demo
      hue="blue"
      icon={Boxes}
      shop="Gupta Traders"
      line="Verma Hardware, Tier B prices"
      action={sent ? "Order sent. Start again" : goods ? `Place order, ${inr(goods * 1.18)}` : "Add a box to order"}
      onAction={() => {
        if (sent) setQty(PARTS_START);
        if (sent || goods) setSent(!sent);
      }}
      title="Dealer orders"
      viewer="What the factory office sees"
      kpis={[
        { name: "Orders", value: rows.length },
        { name: "Value with GST", value: Math.round(146202 + (sent ? goods * 1.18 : 0)), money: true },
        { name: "To confirm", value: sent ? 1 : 0 },
      ]}
      chart={
        <div className="nx-daybar is-stages">
          <p>Where the orders are</p>
          <ol>{STAGES.map((st) => { const here = rows.filter((r) => r.cells[3] === st); return <li key={st} className={here.some((r) => r.fresh) ? "is-new" : here.length ? "is-on" : undefined}><i>{here.length}</i>{st}</li>; })}</ol>
        </div>
      }
      cols={["Order", "Dealer", "Value", "Stage", "Tally"]}
      rows={rows}
      notice={sent ? ["Order D-218 arrived", "Verma Hardware, Tier B prices"] : null}
      note={sent ? "Order D-218 arrived with the right dealer prices and GST. The Tally entry is ready to post." : "No phone calls, no re-typing. Place a dealer order on the phone."}
    >
      <ul className="nx-list">
        {PARTS.map((p, i) => (
          <li key={p.name}>
            <div>
              <strong>{p.name}</strong>
              <span>{p.code}<br />{inr(p.price)} a box</span>
            </div>
            <Stepper name={p.name} qty={qty[i]} onChange={(n) => { setSent(false); setQty(qty.map((q, k) => (k === i ? n : q))); }} />
          </li>
        ))}
      </ul>
      <dl className="nx-sum">
        <dt>Goods</dt><dd>{inr(goods)}</dd>
        <dt>GST 18%</dt><dd>{inr(goods * 0.18)}</dd>
      </dl>
    </Demo>
  );
}

export function Prototypes() {
  const [tab, setTab] = useState(0);
  return (
    <section className={`nx-try tone-navy lit-${TABS[tab].hue}`} id="try" aria-labelledby="try-title">
      <div className="nx-wrap">
        <div className="nx-head">
          <Plate size="xl" hue={TABS[tab].hue}><ShoppingBag {...BADGE.xl} /></Plate>
          <h2 id="try-title">Try one. Be the customer.</h2>
          <p>Place the order, then watch it reach the business. Sample data throughout.</p>
        </div>
        <div className="nx-tabs" role="group" aria-label="Choose a sample">
          {TABS.map((t, i) => (
            <button key={t.name} type="button" className={`h-${t.hue}`} aria-pressed={tab === i} onClick={() => setTab(i)}>
              <Plate><t.icon {...BADGE.md} /></Plate>
              <span><strong>{t.name}</strong>{t.does}</span>
            </button>
          ))}
        </div>
        {tab === 0 ? <Restaurant /> : tab === 1 ? <Clinic /> : <Dealer />}
      </div>
    </section>
  );
}
