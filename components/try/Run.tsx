"use client";

import { area, curveMonotoneX, line } from "d3-shape";
import { BellRing, Check, FileText, Folder, Globe, Inbox, PackageCheck, Receipt, RotateCcw, Sheet, Users, Warehouse, Bike } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BILL, invoice } from "@/components/proto/logic/tools";
import { inr, inr2, sum } from "@/components/proto/logic/shared";
import { Stepper } from "@/components/proto/ui";
import { asset } from "@/lib/asset";
import { EXAMPLE } from "@/lib/examples";
import { getLogo } from "@/lib/logos";
import { View } from "./View";
import { Pick, Try } from "./ui";

/** Working samples for running the business: shop, chat, invoice, leads, access, mail, filings, tools and brand. */
const I = { size: 17, strokeWidth: 2, "aria-hidden": true } as const;

/* ---------- Order again ---------- */
const CART: [string, string, number, number][] = [["Toor dal", "1 kg", 165, 2], ["Basmati rice", "5 kg", 640, 1], ["Sunflower oil", "1 L", 155, 2], ["Assam tea", "500 g", 270, 1]];
export function StoreView() {
  const [qty, setQty] = useState(CART.map((c) => c[3]));
  const [paid, setPaid] = useState<number | null>(null);
  const total = sum(CART.map((c, i) => c[2] * qty[i]));
  return (
    <div className="vp-wrap">
      <div className="vp">
        <p className="vp-top"><strong>{EXAMPLE.kirana.name}</strong><span>Welcome back, Meena</span></p>
        <p className="vp-h">{paid ? "On its way this evening" : "Same as last month"}</p>
        <ul className="ty-cart">{CART.map(([n, s, p], i) => <li key={n}><span>{n}<small>{s}, {inr(p)}</small></span>{paid ? <em>{qty[i]}</em> : <Stepper name={n} qty={qty[i]} max={9} onChange={(v) => setQty(qty.map((q, k) => (k === i ? v : q)))} />}<b>{inr(p * qty[i])}</b></li>)}</ul>
        {paid ? <button type="button" className="ty-again" onClick={() => { setPaid(null); setQty(CART.map((c) => c[3])); }}><RotateCcw {...I} />Order again</button> : <button type="button" className="vp-go" disabled={!total} onClick={() => setPaid(total)}>{total ? `Pay ${inr(total)} by UPI` : "Add something first"}</button>}
      </div>
      <View title="Meena's orders" className="vp-side">
        <Try>Change the list on the phone and pay.</Try>
        <ul className="v-rows" aria-live="polite">
          {[["5 Jan", inr(paid ?? total), paid ? "Paid" : "To pay"], ["6 Dec", "₹1,390", "Paid"], ["4 Nov", "₹1,275", "Paid"], ["3 Oct", "₹1,620", "Paid"]].map(([d, a, s]) => <li key={d}>{d}<b>{a}</b><span className={s === "Paid" ? "ok" : "due"}>{s}</span></li>)}
        </ul>
        <p className="v-note">She reorders from her own list. No app takes a cut.</p>
      </View>
    </div>
  );
}

/* ---------- WhatsApp conversation ---------- */
type Msg = { from: "them" | "you"; text: string };
const TABLE: Msg[] = [
  { from: "them", text: "Is a table for 4 free tonight?" },
  { from: "you", text: "Yes, at 8:00 or 8:30. Reply with a time to hold it." },
  { from: "them", text: "8:30 please" },
  { from: "you", text: "Held for 8:30. Pay ₹200 to confirm; it comes off the bill." },
  { from: "them", text: "Paid" },
  { from: "you", text: "Confirmed for 8:30, table 6. See you tonight." },
];
/** The visitor sends the customer's side; the system answers and lists what it did. */
export function ChatView({ messages = TABLE, ran = ["Checked tonight's tables", "Held table 6 and sent a payment link", "Matched the payment, set a reminder for 7:30 pm"] }: { messages?: Msg[]; ran?: string[] }) {
  const [n, setN] = useState(2);
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const next = messages[n];
  const done = n >= messages.length;
  const send = () => { setN(n + 1); setBusy(true); timer.current = window.setTimeout(() => { setN((k) => k + 1); setBusy(false); }, 900); };
  const ticks = Math.ceil((ran.length * Math.floor(n / 2)) / (messages.length / 2));
  return (
    <View title={`${EXAMPLE.restaurant.name} on WhatsApp`} className="v-chat">
      <Try>You are the customer. Send the next message.</Try>
      <div>
        <div>
          <ol className="vm" aria-live="polite">{messages.slice(0, n).map((m, i) => <li key={i} className={m.from}>{m.text}</li>)}{busy ? <li className="you is-busy"><i /><i /><i /><span className="sr-only">Typing</span></li> : null}</ol>
          {done ? <button type="button" className="ty-again" onClick={() => setN(2)}><RotateCcw {...I} />Start again</button> : <button type="button" className="ty-go" disabled={busy} onClick={send}>{busy ? "Sent" : `Send “${next.text}”`}</button>}
        </div>
        <div className="vm-ran"><strong>Done without you</strong><ul>{ran.map((r, i) => <li key={r} className={i < ticks ? undefined : "is-off"}><Check size={15} strokeWidth={2.25} aria-hidden="true" />{r}</li>)}</ul></div>
      </div>
    </View>
  );
}

/* ---------- This week ---------- */
const COLLECTED = [92, 104, 98, 121, 117, 139, 133, 156];
const ASKED = [24, 29, 27, 33, 31, 38, 36, 42];
const WAITING: [string, string, string][] = [["Order 1038, Verma Hardware", "Unpaid for 3 days", "Send a reminder"], ["Quote Q-12, Khan Sanitary", "No reply since Monday", "Follow up"], ["Ball valve 20 mm", "6 left in stock", "Add to buy list"]];
export function PulseView() {
  const [w, setW] = useState(7);
  const [done, setDone] = useState<string[]>([]);
  const H = 130, top = 180;
  const pts = COLLECTED.map((v, i): [number, number] => [(i / (COLLECTED.length - 1)) * 100, H - (v / top) * H]);
  const a = area<[number, number]>().x((p) => p[0]).y0(H).y1((p) => p[1]).curve(curveMonotoneX)(pts) ?? "";
  const l = line<[number, number]>().x((p) => p[0]).y((p) => p[1]).curve(curveMonotoneX)(pts) ?? "";
  const name = w === 7 ? "This week" : w === 6 ? "Last week" : `${7 - w} weeks ago`;
  return (
    <View title={name}>
      <Try>Tap the chart for another week, then clear the list.</Try>
      <dl className="vk" aria-live="polite">
        <div><dt>Collected</dt><dd>{COLLECTED[w] > 99 ? `₹${(COLLECTED[w] / 100).toFixed(2)}L` : `₹${COLLECTED[w]}K`}</dd></div>
        <div><dt>New enquiries</dt><dd>{ASKED[w]}</dd></div>
        <div><dt>Waiting on you</dt><dd className={done.length < 3 ? "due" : "ok"}>{3 - done.length}</dd></div>
      </dl>
      <div className="vx">
        <p>Collected each week, last eight weeks</p>
        <div className="vx-in" style={{ height: H }}>
          {[0, 60, 120, 180].map((t) => <span key={t} style={{ top: H - (t / top) * H }}>{t ? `₹${t}K` : "0"}</span>)}
          <div>
            <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="pls" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style={{ stopColor: "var(--s1)" }} stopOpacity="0.45" /><stop offset="1" style={{ stopColor: "var(--s1)" }} stopOpacity="0" /></linearGradient></defs>
              {[60, 120, 180].map((t) => <path key={t} d={`M0 ${H - (t / top) * H}H100`} className="grid" />)}
              <path d={a} fill="url(#pls)" /><path d={l} className="ln" />
            </svg>
            <i style={{ top: pts[w][1], left: `${pts[w][0]}%`, right: "auto", marginLeft: -6 }} />
            <div className="ty-weeks">{COLLECTED.map((v, i) => <button key={i} type="button" aria-pressed={i === w} aria-label={`${i === 7 ? "This week" : `${7 - i} weeks ago`}: ₹${v},000`} onClick={() => setW(i)} />)}</div>
          </div>
        </div>
      </div>
      <ul className="v-rows is-todo">
        {WAITING.map(([n, why, act]) => <li key={n}>{n}<span className={done.includes(n) ? "ok" : "due"}>{done.includes(n) ? "Done" : why}</span>{done.includes(n) ? null : <button type="button" className="ty-small" onClick={() => setDone([...done, n])}>{act}</button>}</li>)}
      </ul>
    </View>
  );
}

/* ---------- Tax invoice ---------- */
const BUYER = { in: ["Khan Sanitary, Amritsar", "Punjab"], out: ["Rao Hardware, Jaipur", "Rajasthan"] } as const;
export function InvoiceView() {
  const [lines, setLines] = useState(BILL);
  const [to, setTo] = useState<"in" | "out">("in");
  const b = invoice(lines, to === "in");
  return (
    <View title={<>Tax invoice INV-0231<em className="v-ok"><Check size={14} strokeWidth={2.5} aria-hidden="true" />Paid by UPI</em></>}>
      <Try>Change a quantity, or send it to another state.</Try>
      <Pick label="Buyer" options={[["in", "Buyer in Punjab"], ["out", "Buyer in Rajasthan"]] as const} value={to} onChange={setTo} />
      <dl className="vi-to"><div><dt>From</dt><dd>{EXAMPLE.traders.name}, Ludhiana</dd></div><div><dt>To</dt><dd>{BUYER[to][0]}</dd></div></dl>
      <ul className="ty-bill">{lines.map((l, i) => <li key={l.hsn}><span><strong>{l.name}</strong><small>HSN {l.hsn}, {inr(l.rate)} each</small></span><Stepper name={l.name} qty={l.qty} min={1} max={60} onChange={(n) => setLines(lines.map((x, k) => (k === i ? { ...x, qty: Math.max(1, n) } : x)))} /><b>{inr2(l.qty * l.rate)}</b></li>)}</ul>
      <dl className="vi-sum" aria-live="polite">
        <dt>Taxable value</dt><dd>{inr2(b.net)}</dd>{b.tax.flatMap(([n, v]) => [<dt key={n}>{n}</dt>, <dd key={`${n}v`}>{inr2(v)}</dd>])}<dt className="t">Total</dt><dd className="t">{inr2(b.total)}</dd>
      </dl>
      <p className="v-note">{to === "in" ? "Same state, so the tax is split into CGST and SGST." : "Another state, so the tax is IGST. Nobody has to remember that."}</p>
    </View>
  );
}

/* ---------- Filings ---------- */
const STAGES = ["Papers", "Filed", "Query", "Approved"];
const FILINGS: [string, string, string, number, string, string[]][] = [
  ["GST registration", "gst.gov.in", "₹0", 3, "Certificate received", ["You send PAN, address proof and bank details on WhatsApp.", "We file on the portal. You share the one-time password.", "If the officer asks a question, we draft the reply.", "The certificate is issued in your name."]],
  ["Udyam registration", "udyamregistration.gov.in", "₹0", 3, "Certificate received", ["You send Aadhaar and PAN details.", "We file it. The government charges nothing.", "Queries are rare. We answer if one comes.", "The certificate is issued in your name."]],
  ["IEC", "dgft.gov.in", "₹500", 1, "With the department", ["You send PAN, bank details and address proof.", "We file it. The ₹500 government fee is paid in your name.", "If DGFT asks for a clearer paper, we tell you which one.", "The code is issued against your PAN."]],
];
export function FilingView() {
  const [at, setAt] = useState<[number, number]>([2, 1]);
  return (
    <View title="Where your filings are">
      <Try>Tap a step to see who does what.</Try>
      <ul className="vf">
        {FILINGS.map(([n, site, fee, now, label, does], k) => (
          <li key={n}>
            <p><strong>{n}</strong><span className={now === 3 ? "ok" : "due"}>{label}</span></p>
            <ol>{STAGES.map((s, i) => <li key={s} className={i <= now ? (now === 3 ? "is-done" : "is-on") : undefined}><button type="button" aria-pressed={at[0] === k && at[1] === i} onClick={() => setAt([k, i])}>{s}</button></li>)}</ol>
            {at[0] === k ? <p className="ty-said" aria-live="polite">{does[at[1]]}</p> : null}
            <p className="vf-fee">{site}<span>Government fee {fee}</span></p>
          </li>
        ))}
      </ul>
    </View>
  );
}

/* ---------- Leads ---------- */
const STAGE = ["Enquiry", "Demo", "Quote", "Won"];
const NEXT = ["Call and book a demo", "Send the quote", "Follow up in two days", "Start the order"];
const LEADS: { name: string; value: number; at: number }[] = [{ name: "Shree Tools", value: 240000, at: 0 }, { name: "Verma Hardware", value: 180000, at: 1 }, { name: "Khan Sanitary", value: 96000, at: 2 }, { name: "Nair & Sons", value: 64000, at: 3 }];
export function PipelineView() {
  const [leads, setLeads] = useState(LEADS);
  const total = (f: (l: { at: number }) => boolean) => { const n = sum(leads.filter(f).map((l) => l.value)); return n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : n ? `₹${Math.round(n / 1000)}K` : "₹0"; };
  return (
    <View title="Every lead and what happens next">
      <Try>Move a lead on and watch the totals.</Try>
      <dl className="vk" aria-live="polite"><div><dt>Still open</dt><dd>{total((l) => l.at < 3)}</dd></div><div><dt>Quoted</dt><dd>{total((l) => l.at === 2)}</dd></div><div><dt>Won</dt><dd>{total((l) => l.at === 3)}</dd></div></dl>
      <ul className="ty-leads">
        {leads.map((l, i) => (
          <li key={l.name}>
            <p><strong>{l.name}</strong><small>{inr(l.value)}</small></p>
            <p><span className={`vg${l.at === 3 ? " is-won" : ""}`}>{[0, 1, 2, 3].map((k) => <i key={k} className={k <= l.at ? "on" : undefined} />)}</span><small>{STAGE[l.at]}. {NEXT[l.at]}.</small></p>
            {l.at < 3 ? <button type="button" className="ty-small" onClick={() => setLeads(leads.map((x, k) => (k === i ? { ...x, at: x.at + 1 } : x)))}>Move to {STAGE[l.at + 1].toLowerCase()}<span className="sr-only">: {l.name}</span></button> : <span className="ok"><Check size={18} strokeWidth={2.5} aria-hidden="true" /> Won</span>}
          </li>
        ))}
      </ul>
      {leads.every((l) => l.at === 3) ? <button type="button" className="ty-again" onClick={() => setLeads(LEADS)}><RotateCcw {...I} />Start again</button> : <p className="v-note">Four stages here. Yours can be different.</p>}
    </View>
  );
}

/* ---------- Access ---------- */
const PARTS = ["Orders", "Customer list", "Payments", "Prices and discounts", "Reports", "Staff accounts"];
const ROLES = ["Owner", "Manager", "Counter"] as const;
const START: string[][] = [["Edit", "Edit", "Add"], ["Edit", "Edit", "Own only"], ["Edit", "View", "None"], ["Edit", "View", "None"], ["View", "Own branch", "None"], ["Edit", "None", "None"]];
const LEVELS = ["None", "View", "Edit"];
const MEANS: Record<string, string> = { None: "no longer sees", View: "can see but not change", Edit: "can now change" };
export function AccessView() {
  const [grid, setGrid] = useState(START);
  const [said, setSaid] = useState("");
  const turn = (r: number, c: number) => {
    const v = LEVELS[(LEVELS.indexOf(grid[r][c]) + 1) % 3];
    setGrid(grid.map((row, i) => (i === r ? row.map((x, k) => (k === c ? v : x)) : row)));
    setSaid(`${ROLES[c] === "Manager" ? "The manager" : "Counter staff"} ${MEANS[v]} ${PARTS[r].toLowerCase()}.`);
  };
  return (
    <View title="Who can see and change what">
      <Try>Tap a box under Manager or Counter to change it.</Try>
      <table className="vt is-access">
        <thead><tr><th scope="col">Part</th>{ROLES.map((r) => <th key={r} scope="col">{r}</th>)}</tr></thead>
        <tbody>{grid.map((row, r) => <tr key={PARTS[r]}><th scope="row">{PARTS[r]}</th>{row.map((v, c) => { const k = v === "None" ? "no" : v === "Edit" ? "full" : "some"; return <td key={c}>{c ? <button type="button" className={k} aria-label={`${PARTS[r]}, ${ROLES[c]}: ${v}. Change`} onClick={() => turn(r, c)}>{v}</button> : <span className={k}>{v}</span>}</td>; })}</tr>)}</tbody>
      </table>
      <p className="ty-said" aria-live="polite">{said || "The owner always keeps full control."}</p>
    </View>
  );
}

/* ---------- Mail ---------- */
type BoxId = "all" | "orders" | "accounts" | "export";
const MAIL: { who: string; what: string; box: Exclude<BoxId, "all">; at: string; text: string }[] = [
  { who: "Khan Sanitary", what: "Purchase order PO-118", box: "orders", at: "10:42", text: "Please send 12 boxes of 20 mm ball valves by Friday. Order attached." },
  { who: "Rao & Co, CA", what: "December GST working", box: "accounts", at: "9:58", text: "The working for December is attached. Please confirm the two credit notes." },
  { who: "Al Noor Trading", what: "Re: price list for valves", box: "export", at: "9:15", text: "Thank you for the list. Can you quote 500 pieces to Jebel Ali?" },
  { who: "Verma Hardware", what: "Payment advice", box: "accounts", at: "Yesterday", text: "₹48,200 sent today against invoice INV-0227." },
];
const BOXES: [BoxId, string, typeof Inbox][] = [["all", "Everything", Inbox], ["orders", "orders@", Folder], ["accounts", "accounts@", Receipt], ["export", "export@", Users]];
export function MailView() {
  const [box, setBox] = useState<BoxId>("all");
  const [open, setOpen] = useState<string | null>(null);
  return (
    <View title={`Mail at ${EXAMPLE.traders.domain}`} className="is-mail">
      <Try>Pick a mailbox, then open a mail.</Try>
      <div>
        <ul className="vw-nav">{BOXES.map(([id, n, C]) => <li key={id} className={id === box ? "on" : undefined}><button type="button" aria-pressed={id === box} onClick={() => { setBox(id); setOpen(null); }}><C {...I} />{n}</button></li>)}</ul>
        <ul className="vw-mail">{MAIL.filter((m) => box === "all" || m.box === box).map((m) => <li key={m.what}><button type="button" aria-expanded={open === m.what} onClick={() => setOpen(open === m.what ? null : m.what)}><strong>{m.who}</strong><em>{m.at}</em><p>{open === m.what ? m.text : m.what}</p><span>{m.box}@</span></button></li>)}</ul>
      </div>
      <p className="v-note">When someone leaves, their mailbox and files stay with the business.</p>
    </View>
  );
}

/* ---------- Connections ---------- */
const LEFT: [string, string, number[]][] = [["whatsapp", "WhatsApp", [0, 1]], ["site", "Your website", [0, 1]], ["shiprocket", "Shiprocket", [4]]];
const CORE: [string, typeof FileText][] = [["Orders", FileText], ["Customers", Users], ["Invoices", Receipt], ["Stock", Warehouse], ["Deliveries", Bike]];
const RIGHT: [string, string, number[]][] = [["tally", "Tally", [2]], ["zoho", "Zoho", [1]], ["google-sheets", "Sheets", [0, 3]]];
/** What one event touches: tools on the left, records in the middle, tools on the right. */
const EVENTS: Record<string, { name: string; tools: string[]; rows: number[]; say: string }> = {
  order: { name: "An order arrives", tools: ["whatsapp", "google-sheets", "zoho"], rows: [0, 1], say: "Order 1043 comes in on WhatsApp. The order and the customer are saved once. Zoho and the sheet copy them." },
  bill: { name: "You send the invoice", tools: ["tally", "google-sheets"], rows: [2, 3], say: "The invoice goes to Tally, and the stock sheet drops by 12 valves." },
  parcel: { name: "The parcel moves", tools: ["shiprocket"], rows: [4], say: "Shiprocket says delivered, so the order closes by itself." },
};
function Tool({ id, name, on }: { id: string; name: string; on: boolean }) {
  const logo = getLogo(id);
  const Fallback = id === "google-sheets" ? Sheet : Globe;
  return <li className={on ? "is-on" : undefined}>{logo?.file && !logo.wordmark ? <i><img src={asset(logo.file)} alt="" width={18} height={18} loading="lazy" /></i> : logo?.file ? <i className="is-wide"><img src={asset(logo.file)} alt="" width={44} height={18} loading="lazy" /></i> : <i><Fallback {...I} /></i>}<span>{name}</span></li>;
}
/** Your records in the middle. Pick something that happens and see which tools it reaches. */
export function ConnectView() {
  const [ev, setEv] = useState("order");
  const e = EVENTS[ev];
  const H = 320;
  const at = (i: number, n: number) => ((i + 0.5) / n) * H;
  const bend = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
  const lit = (id: string, r: number) => (e.tools.includes(id) && e.rows.includes(r) ? "is-lit" : "is-faint");
  return (
    <View title={`${EXAMPLE.traders.name}: one record, every tool`} note="Sample setup">
      <Try>Pick what happens. See where it goes.</Try>
      <Pick label="What happens" options={Object.entries(EVENTS).map(([k, v]) => [k, v.name] as const)} value={ev} onChange={setEv} />
      <div className="vn is-live" style={{ height: H }}>
        <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cnl" gradientUnits="userSpaceOnUse" x1="30" x2="37"><stop offset="0" style={{ stopColor: "var(--s2)" }} /><stop offset="1" style={{ stopColor: "var(--s1)" }} /></linearGradient>
            <linearGradient id="cnr" gradientUnits="userSpaceOnUse" x1="63" x2="70"><stop offset="0" style={{ stopColor: "var(--s1)" }} /><stop offset="1" style={{ stopColor: "var(--s3)" }} /></linearGradient>
          </defs>
          {LEFT.flatMap(([id, , to], i) => to.map((t) => <path key={id + t} className={lit(id, t)} d={bend(28, at(i, 3), 38, at(t, 5))} stroke="url(#cnl)" />))}
          {RIGHT.flatMap(([id, , to], i) => to.map((t) => <path key={id + t} className={lit(id, t)} d={bend(62, at(t, 5), 72, at(i, 3))} stroke="url(#cnr)" />))}
        </svg>
        <ul>{LEFT.map(([id, n]) => <Tool key={id} id={id} name={n} on={e.tools.includes(id)} />)}</ul>
        <ol>{CORE.map(([n, C], i) => <li key={n} className={e.rows.includes(i) ? "is-on" : undefined}><C {...I} />{n}</li>)}</ol>
        <ul className="is-r">{RIGHT.map(([id, n]) => <Tool key={id} id={id} name={n} on={e.tools.includes(id)} />)}</ul>
      </div>
      <p className="ty-said" aria-live="polite">{e.say}</p>
      <p className="v-note"><PackageCheck {...I} />Each record is typed once. The tools update themselves.</p>
    </View>
  );
}

/* ---------- Your brand ---------- */
const PAINT = [["#1F45C9", "Blue"], ["#1D5F63", "Teal"], ["#3C3A85", "Indigo"], ["#97392B", "Brick"], ["#34435F", "Slate"]] as const;
const SELL = { food: ["Food", "Order now", "Order direct, delivered near you", "Today's menu"], visits: ["Visits", "Book a time", "Free times, and the fee before you book", "Next free times"], goods: ["Goods", "Shop now", "Your usual list, ready to order again", "Order again"] } as const;
/** The visitor types a name and picks a colour; the same page becomes theirs. */
export function BrandView() {
  const [name, setName] = useState<string>(EXAMPLE.restaurant.name);
  const [paint, setPaint] = useState<string>(PAINT[3][0]);
  const [sell, setSell] = useState<keyof typeof SELL>("food");
  const shown = name.trim() || "Your business";
  const site = `${shown.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 22) || "yourbusiness"}.in`;
  return (
    <div className="ty-brand">
      <div>
        <Try>Type your business name and pick a colour.</Try>
        <label className="ty-field">Business name<input value={name} maxLength={28} onChange={(e) => setName(e.target.value)} autoComplete="off" /></label>
        <div className="ty-paint" role="group" aria-label="Colour">{PAINT.map(([c, n]) => <button key={c} type="button" aria-pressed={c === paint} aria-label={n} style={{ background: c }} onClick={() => setPaint(c)}>{c === paint ? <Check size={22} strokeWidth={3} aria-hidden="true" /> : null}</button>)}</div>
        <Pick label="What you sell" options={Object.entries(SELL).map(([k, v]) => [k as keyof typeof SELL, v[0]] as const)} value={sell} onChange={setSell} />
      </div>
      <div className="ty-page" style={{ ["--c" as string]: paint }}>
        <p className="ty-page-top"><i>{shown.charAt(0).toUpperCase()}</i><strong>{shown}</strong></p>
        <p>{SELL[sell][2]}</p>
        <b>{SELL[sell][1]}</b>
        <small>{site}</small>
        <p className="ty-page-msg"><BellRing {...I} />{shown}: thank you, we have your {sell === "visits" ? "booking" : "order"}.</p>
      </div>
    </div>
  );
}
