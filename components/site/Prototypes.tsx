"use client";

import { useState, type ReactNode } from "react";

/**
 * Three working sample systems. The visitor acts as the customer and sees the
 * order reach the business. All names, prices and orders are sample data.
 */
const TABS = ["Restaurant", "Clinic", "Dealer portal"] as const;
const TONES = ["blue", "green", "navy"] as const;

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

type Row = { cells: string[]; fresh?: boolean };

function Stepper({ name, qty, onChange }: { name: string; qty: number; onChange: (next: number) => void }) {
  return (
    <div className="nx-step">
      <button type="button" aria-label={`One less ${name}`} onClick={() => onChange(Math.max(0, qty - 1))}>
        −
      </button>
      <span>{qty}</span>
      <button type="button" aria-label={`One more ${name}`} onClick={() => onChange(Math.min(20, qty + 1))}>
        +
      </button>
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

function Demo({ shop, line, children, action, onAction, title, viewer, cols, rows, note }: {
  shop: string;
  line: string;
  children: ReactNode;
  action: string;
  onAction: () => void;
  title: string;
  viewer: string;
  cols: string[];
  rows: Row[];
  note: string;
}) {
  return (
    <div className="nx-demo">
      <div className="nx-phone">
        <div className="nx-phone-top">
          <strong>{shop}</strong>
          <span>{line}</span>
        </div>
        {children}
        <button type="button" className="nx-phone-go" onClick={onAction}>
          {action}
        </button>
      </div>
      <div className="nx-desk">
        <div className="nx-desk-top">
          <strong>{title}</strong>
          <span>{viewer}</span>
        </div>
        <div className="nx-scroll" tabIndex={0} role="region" aria-label={`${title}, sample table`}>
          <table>
            <thead>
              <tr>
                {cols.map((c) => (
                  <th key={c} scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.cells[0]} className={r.fresh ? "is-fresh" : undefined}>
                  <th scope="row">{r.cells[0]}</th>
                  {r.cells.slice(1).map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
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

function Restaurant() {
  const [qty, setQty] = useState(FOOD_START);
  const [placed, setPlaced] = useState(false);
  const sum = total(qty, MENU);
  const items = MENU.flatMap((m, i) => (qty[i] ? [`${qty[i]} ${m.name.toLowerCase()}`] : [])).join(", ");
  const rows: Row[] = [
    { cells: ["1042", "Dev K.", "2 veg thali", "₹360", "UPI received"] },
    { cells: ["1041", "Farida K.", "1 chicken curry, 1 veg thali", "₹400", "UPI received"] },
    { cells: ["1040", "Mohan L.", "3 masala dosa", "₹330", "Cash"] },
    { cells: ["1039", "Anita B.", "1 paneer masala", "₹240", "UPI received"] },
  ];
  if (placed) rows.unshift({ cells: ["1043", "Ritu S.", items, inr(sum), "UPI received"], fresh: true });
  return (
    <Demo
      shop="Annapurna Rasoi"
      line="Order direct. Delivery in Salt Lake."
      action={placed ? "Order placed. Start again" : sum ? `Pay ${inr(sum)} by UPI` : "Add something to order"}
      onAction={() => {
        if (placed) setQty(FOOD_START);
        if (placed || sum) setPlaced(!placed);
      }}
      title="Kitchen orders"
      viewer="What the owner sees"
      cols={["Order", "Customer", "Items", "Amount", "Payment"]}
      rows={rows}
      note={placed ? "Order 1043 came straight to the kitchen. Ritu is saved as your customer, and no app took a commission." : "Waiting for the next order. Place one on the phone."}
    >
      <ul className="nx-list">
        {MENU.map((m, i) => (
          <li key={m.name}>
            <div>
              <strong><FoodMark veg={m.veg} /> {m.name}</strong>
              <span>{inr(m.price)} · {m.note}</span>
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
    { cells: ["10:30", "Arun P.", "Root canal, 2nd visit", "₹2,000", "Confirmed"] },
    { cells: ["12:00", "Sana M.", "Cleaning", "₹800", "Confirmed"] },
    { cells: ["5:30", "Joseph M.", "Consultation", "₹500", "Reminder sent"] },
  ];
  if (booked) rows.push({ cells: [slot, "Ritu S.", "Consultation", "₹500", "Paid, new"], fresh: true });
  rows.sort((a, b) => TIMES.indexOf(a.cells[0]) - TIMES.indexOf(b.cells[0]));
  return (
    <Demo
      shop="Sunrise Dental"
      line="Consultation with Dr. Rao, ₹500"
      action={booked ? `Booked for ${slot}. Start again` : `Book ${slot} and pay ₹500`}
      onAction={() => setBooked(!booked)}
      title="Tuesday, front desk"
      viewer="What reception sees"
      cols={["Time", "Patient", "Visit", "Fee", "Status"]}
      rows={rows}
      note={booked ? "Ritu is on the list with her fee paid. Her WhatsApp reminder is scheduled, so nobody has to call." : "Three patients so far. Book a slot on the phone."}
    >
      <div className="nx-slots">
        <strong>Tuesday</strong>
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

function Dealer() {
  const [qty, setQty] = useState(PARTS_START);
  const [sent, setSent] = useState(false);
  const goods = total(qty, PARTS);
  const rows: Row[] = [
    { cells: ["D-217", "Khan Sanitary", "₹41,300", "In production", "Posted"] },
    { cells: ["D-216", "Shree Tools", "₹18,762", "Packed", "Posted"] },
    { cells: ["D-215", "Nair & Sons", "₹63,720", "Dispatched", "Posted"] },
    { cells: ["D-214", "Verma Hardware", "₹22,420", "Dispatched", "Posted"] },
  ];
  if (sent) rows.unshift({ cells: ["D-218", "Verma Hardware", inr(goods * 1.18), "To confirm", "Draft ready"], fresh: true });
  return (
    <Demo
      shop="Gupta Traders"
      line="Dealer login: Verma Hardware, Tier B prices"
      action={sent ? "Order sent. Start again" : goods ? `Place order, ${inr(goods * 1.18)}` : "Add a box to order"}
      onAction={() => {
        if (sent) setQty(PARTS_START);
        if (sent || goods) setSent(!sent);
      }}
      title="Dealer orders"
      viewer="What the factory office sees"
      cols={["Order", "Dealer", "Value", "Stage", "Tally"]}
      rows={rows}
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
    <section className={`nx-try tone-${TONES[tab]}`} id="try" aria-labelledby="try-title">
      <div className="nx-wrap">
        <div className="nx-try-head">
          <div>
            <h2 id="try-title">Try one. Be the customer.</h2>
            <p>Place the order, then watch it reach the business. Sample data throughout.</p>
          </div>
          <div className="nx-tabs">
            {TABS.map((t, i) => (
              <button key={t} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        {tab === 0 ? <Restaurant /> : tab === 1 ? <Clinic /> : <Dealer />}
      </div>
    </section>
  );
}
