import { area, curveMonotoneX, line } from "d3-shape";
import { Bike, BotMessageSquare, Check, FileText, Folder, Globe, Inbox, MapPin, MessageCircle, Navigation, PackageCheck, Phone, Receipt, Search, Sheet, Users, Warehouse } from "lucide-react";
import { asset } from "@/lib/asset";
import { EXAMPLE } from "@/lib/examples";
import { getLogo } from "@/lib/logos";
import { Flow, View, type Series } from "./Flow";

/**
 * Sample screens and charts, one per service. All content is invented sample
 * data, labelled as such, and uses the names in lib/examples.ts.
 * Each sits in the well of a glass slab, or on dark glass inside navy sections (DESIGN.md, section 6).
 */
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const I = { size: 17, strokeWidth: 1.75, "aria-hidden": true } as const;

/* ---------- Get found ---------- */

const SEARCH = {
  clinic: { q: "dentist near me", name: EXAMPLE.clinic.name, url: EXAMPLE.clinic.domain, title: "Sunrise Dental, Pune: book a check-up online", text: "See today's open slots, fees before you book, and directions. Confirmations arrive on WhatsApp.", links: ["Book a slot", "Fees", "Directions"], rest: [["Dentists in Pune: compare 40 clinics", "A directory. You are one name on a long list."], ["Tooth pain: when to see a dentist", "A health article. No clinic named."]] },
  kirana: { q: "kirana store near me", name: EXAMPLE.kirana.name, url: EXAMPLE.kirana.domain, title: "Sharma Kirana, Jaipur: home delivery from your own list", text: "Reorder last month's groceries in two taps. Pay by UPI. Delivery in the evening, every day.", links: ["Reorder", "Price list", "WhatsApp"], rest: [["Grocery shops in Jaipur: top listings", "A directory. You are one name on a long list."], ["Grocery delivery app", "An app. Your regulars become its customers."]] },
} as const;

export function SearchView({ kind = "kirana" }: { kind?: keyof typeof SEARCH }) {
  const s = SEARCH[kind];
  return (
    <View icon="MagnifyingGlass" hue="blue" title="What people see when they search">
      <p className="vs-q"><Search {...I} />{s.q}</p>
      <div className="vs-hit">
        <p className="vs-url"><i>{s.name.charAt(0)}</i>{s.name}<span>{s.url}</span></p>
        <strong>{s.title}</strong>
        <p>{s.text}</p>
        <ul>{s.links.map((l) => <li key={l}>{l}</li>)}</ul>
      </div>
      <ul className="vs-rest">{s.rest.map(([t, d]) => <li key={t}>{t}<span>{d}</span></li>)}</ul>
    </View>
  );
}

const X = [0, 52, 96, 158, 206, 262, 330, 378, 440, 492, 560, 620];
const Y = [0, 44, 104, 146, 210, 258, 322, 370, 430, 480];
const PARK = new Set(["4-2", "5-2", "4-3", "5-3"]);

/** A street map drawn from a rotated grid, with the walking route following the streets. */
export function LocalView({ q = "restaurant near me", name = EXAMPLE.restaurant.name as string }: { q?: string; name?: string }) {
  const blocks = [];
  for (let i = 0; i < X.length - 1; i++)
    for (let j = 0; j < Y.length - 1; j++) {
      const main = i === 6 || j === 4 ? 7 : 3.5;
      const x = X[i] + main / 2, y = Y[j] + main / 2, w = X[i + 1] - X[i] - main, h = Y[j + 1] - Y[j] - main;
      if (PARK.has(`${i}-${j}`)) continue;
      const cut = (i * 7 + j * 5) % 3;
      if (cut && w > 40) blocks.push([x, y, w * 0.46, h], [x + w * 0.5, y, w * 0.5, cut === 1 ? h : h * 0.5], ...(cut === 2 ? [[x + w * 0.5, y + h * 0.56, w * 0.5, h * 0.44]] : []));
      else blocks.push([x, y, w, h]);
    }
  const pins: [number, number][] = [[330, 210], [440, 104], [206, 322]];
  const others = ["Corner Canteen", "Lake View Dhaba"];
  return (
    <View icon="MapPin" hue="green" title={q} className="is-flush">
      <svg className="vl-map" viewBox="0 0 480 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="236" className="m-road" />
        <g transform="translate(-58 -64) rotate(-9 240 120)">
          {blocks.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="2" className={i % 11 === 3 ? "m-block is-b" : "m-block"} />)}
          <rect x={208} y={98} width={118} height={109} rx="6" className="m-park" />
          <path d="M-60 404C80 372 150 420 268 396S470 340 700 372V460H-60Z" className="m-water" />
          <path d="M96 322H206V258H262V210H330" className="m-route" />
          <circle cx="96" cy="322" r="7" className="m-me" />
          {pins.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(9)`} className={i ? "m-pin" : "m-pin is-you"}>
              <path d={i ? "M0 0C-4 -7 -9 -10 -9 -17A9 9 0 0 1 9 -17C9 -10 4 -7 0 0Z" : "M0 0C-6 -11 -14 -15 -14 -26A14 14 0 0 1 14 -26C14 -15 6 -11 0 0Z"} />
              <circle cy={i ? -17 : -26} r={i ? 3 : 5} />
            </g>
          ))}
        </g>
      </svg>
      <div className="vl-you">
        <p><strong>{name}</strong><span>350 m, open until 11 pm</span></p>
        <ul><li><Navigation {...I} />Directions</li><li><Phone {...I} />Call</li><li><MessageCircle {...I} />WhatsApp</li></ul>
      </div>
      <ul className="vl-rest">{others.map((o, i) => <li key={o}>{o}<span>{i ? "1.1 km" : "600 m"}</span></li>)}</ul>
    </View>
  );
}

const ADS: [string, number, number][] = [["Weekend thali", 1800, 11], ["Party orders", 1400, 6], ["New menu", 800, 2]];

export function AdsView() {
  return (
    <View icon="Megaphone" hue="ochre" title="Which ad brings orders">
      <dl className="vk">
        <div><dt>Spent this month</dt><dd>₹4,000</dd></div>
        <div><dt>Orders from ads</dt><dd>19</dd></div>
        <div><dt>Cost per order</dt><dd>₹211</dd></div>
      </dl>
      <table className="vt">
        <thead><tr><th scope="col">Ad</th><th scope="col">Orders</th><th scope="col" className="n">Cost per order</th></tr></thead>
        <tbody>
          {ADS.map(([n, spend, got]) => (
            <tr key={n}>
              <th scope="row">{n}<small>{inr(spend)} spent</small></th>
              <td><span className="vb"><i style={{ width: `${(got / 11) * 100}%` }} /></span><b>{got}</b></td>
              <td className="n">{inr(Math.round(spend / got))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="v-note">Next month: move the New menu money to Weekend thali.</p>
    </View>
  );
}

export function AiView() {
  return (
    <View icon="BotMessageSquare" hue="navy" title="Asking an AI assistant" note="Example answer">
      <p className="va-q">Which dentist in Pune takes WhatsApp bookings?</p>
      <div className="va-a">
        <BotMessageSquare size={18} strokeWidth={1.75} aria-hidden="true" />
        <div>
          <p><mark>Sunrise Dental</mark> takes bookings on WhatsApp and shows the consultation fee before you book.<sup>1</sup> It is open until 8 pm on weekdays.<sup>2</sup></p>
          <ol>
            <li><Globe {...I} />sunrisedental.in/booking<span>Your website</span></li>
            <li><MapPin {...I} />Google Business Profile<span>Opening hours</span></li>
          </ol>
        </div>
      </div>
      <p className="v-note">Assistants quote pages that state facts clearly. We write yours that way. No one can promise a mention.</p>
    </View>
  );
}

const SENT: [string, number, Series][] = [["Sent", 240, "s5"], ["Delivered", 228, "s1"], ["Read", 171, "s1"], ["Ordered", 34, "s2"]];

export function CampaignView() {
  return (
    <View icon="MegaphoneSimple" hue="green" title="One message to your regulars">
      <div className="vc-msg">
        <p>Diwali boxes are ready. Order by Friday for home delivery in Kolkata. Reply STOP to opt out.</p>
        <span>Annapurna Rasoi, to 240 people who agreed to messages</span>
      </div>
      <ul className="vh">
        {SENT.map(([n, v, c]) => <li key={n}><span>{n}</span><i><b style={{ width: `${(v / 240) * 100}%`, ["--c" as string]: `var(--${c})` }} /></i><em>{v}</em></li>)}
      </ul>
    </View>
  );
}

const WEEKS = ["Week 1", "Week 2", "Week 3", "Week 4"];
const SRC: [string, Series, number[]][] = [["Google search", "s1", [3, 4, 5, 6]], ["Maps", "s2", [3, 3, 4, 4]], ["Ads", "s3", [1, 2, 3, 3]], ["AI assistants", "s4", [0, 1, 1, 1]]];

export function ReportView() {
  return (
    <View icon="ChartLineUp" hue="green" title="Enquiries this month, by source">
      <div className="vr">
        <ol className="vr-cols" aria-hidden="true">
          {WEEKS.map((w, i) => (
            <li key={w}>
              <em>{SRC.reduce((t, s) => t + s[2][i], 0)}</em>
              {[...SRC].reverse().map(([n, c, v]) => (v[i] ? <b key={n} style={{ height: v[i] * 12, ["--c" as string]: `var(--${c})` }} /> : null))}
              <span>{w}</span>
            </li>
          ))}
        </ol>
        <ul className="vr-sum">
          {SRC.map(([n, c, v]) => <li key={n}><i style={{ ["--c" as string]: `var(--${c})` }} />{n}<b>{v.reduce((a, b) => a + b)}</b></li>)}
          <li className="is-sum">Total<b>44</b></li>
        </ul>
      </div>
    </View>
  );
}

export function EnquiryFlow() {
  return (
    <View icon="Workflow" hue="blue" title="A month of enquiries, from first search to order">
      <Flow
        id="enq" height={320} format={(v) => `${v}`}
        label="44 enquiries: 18 from Google search, 14 from Maps, 9 from ads, 3 from AI assistants. 31 came through the website and 13 straight to WhatsApp. 21 ordered, 12 were quoted, 11 needed no quote."
        nodes={[
          { id: "a", name: "Google search", c: "s1" }, { id: "b", name: "Maps", c: "s2" }, { id: "c", name: "Ads", c: "s3" }, { id: "d", name: "AI assistants", c: "s4" },
          { id: "w", name: "Your website", c: "s1" }, { id: "m", name: "WhatsApp", c: "s2" },
          { id: "o", name: "Ordered", c: "s2" }, { id: "q", name: "Quote sent", c: "s3" }, { id: "n", name: "Just asking", c: "s5" },
        ]}
        links={[
          { source: "a", target: "w", value: 18 }, { source: "b", target: "w", value: 4 }, { source: "b", target: "m", value: 10 }, { source: "c", target: "w", value: 6 }, { source: "c", target: "m", value: 3 }, { source: "d", target: "w", value: 3 },
          { source: "w", target: "o", value: 14 }, { source: "w", target: "q", value: 9 }, { source: "w", target: "n", value: 8 }, { source: "m", target: "o", value: 7 }, { source: "m", target: "q", value: 3 }, { source: "m", target: "n", value: 3 },
        ]}
      />
    </View>
  );
}

/* ---------- Orders and payments ---------- */

const CART: [string, string, number, number][] = [["Toor dal", "1 kg", 165, 2], ["Basmati rice", "5 kg", 640, 1], ["Sunflower oil", "1 L", 155, 2], ["Assam tea", "500 g", 270, 1]];

export function StoreView() {
  const total = CART.reduce((t, c) => t + c[2] * c[3], 0);
  return (
    <div className="vp-wrap">
      <div className="vp">
        <p className="vp-top"><strong>{EXAMPLE.kirana.name}</strong><span>Welcome back, Meena</span></p>
        <p className="vp-h">Same as last month</p>
        <ul>{CART.map(([n, s, p, q]) => <li key={n}><span>{n}<small>{s}, {inr(p)}</small></span><em>{q}</em><b>{inr(p * q)}</b></li>)}</ul>
        <p className="vp-go">Pay {inr(total)} by UPI</p>
      </div>
      <View icon="ShoppingBag" hue="blue" title="Meena's orders" className="vp-side">
        <ul className="v-rows">
          {[["5 Jan", "₹1,550", "To pay"], ["6 Dec", "₹1,390", "Paid"], ["4 Nov", "₹1,275", "Paid"], ["3 Oct", "₹1,620", "Paid"]].map(([d, a, s]) => <li key={d}>{d}<b>{a}</b><span className={s === "Paid" ? "ok" : "due"}>{s}</span></li>)}
        </ul>
        <p className="v-note">She reorders from her own list. No app takes a cut.</p>
      </View>
    </div>
  );
}

export function PayFlow() {
  return (
    <View icon="custom:rupee-coin" hue="green" title="One week of payments, all the way to your bank">
      <Flow
        id="pay" height={290} format={inr}
        label="UPI ₹38,400, cards ₹14,200, netbanking ₹4,100 go through Razorpay. Overseas cards ₹12,500 go through Stripe. ₹69,200 reaches your bank before gateway fees."
        nodes={[
          { id: "u", name: "UPI", c: "s2" }, { id: "c", name: "Cards", c: "s1" }, { id: "n", name: "Netbanking", c: "s3" }, { id: "o", name: "Overseas cards", c: "s4" },
          { id: "r", name: "Razorpay", c: "s1" }, { id: "s", name: "Stripe", c: "s4" }, { id: "b", name: "Your bank", c: "s2" },
        ]}
        links={[{ source: "u", target: "r", value: 38400 }, { source: "c", target: "r", value: 14200 }, { source: "n", target: "r", value: 4100 }, { source: "o", target: "s", value: 12500 }, { source: "r", target: "b", value: 56700 }, { source: "s", target: "b", value: 12500 }]}
      />
      <p className="v-note">Both gateway accounts are in your name. Amounts are before gateway fees.</p>
    </View>
  );
}

/** A week of orders for the home page: where they came from, how they were paid, where they ended up. */
export function OrderFlow() {
  return (
    <Flow
      id="ord" height={380} format={inr}
      label="One week of orders worth ₹1,86,000: WhatsApp ₹72,000, counter ₹54,000, website ₹38,000, delivery apps ₹22,000. Paid by UPI ₹1,12,000, cash ₹31,000, card ₹21,000 and app payouts ₹22,000. All of it is in your books."
      nodes={[
        { id: "w", name: "WhatsApp", c: "s2" }, { id: "c", name: "Counter", c: "s5" }, { id: "s", name: "Your website", c: "s1" }, { id: "a", name: "Delivery apps", c: "s4" },
        { id: "u", name: "UPI", c: "s1" }, { id: "h", name: "Cash", c: "s5" }, { id: "k", name: "Card", c: "s3" }, { id: "p", name: "App payouts", c: "s4" },
        { id: "b", name: "Your books", c: "s2" },
      ]}
      links={[
        { source: "w", target: "u", value: 66000 }, { source: "w", target: "h", value: 6000 }, { source: "c", target: "u", value: 21000 }, { source: "c", target: "h", value: 25000 }, { source: "c", target: "k", value: 8000 },
        { source: "s", target: "u", value: 25000 }, { source: "s", target: "k", value: 13000 }, { source: "a", target: "p", value: 22000 },
        { source: "u", target: "b", value: 112000 }, { source: "h", target: "b", value: 31000 }, { source: "k", target: "b", value: 21000 }, { source: "p", target: "b", value: 22000 },
      ]}
    />
  );
}

type Msg = { from: "them" | "you"; text: string };
const TABLE: Msg[] = [
  { from: "them", text: "Is a table for 4 free tonight?" },
  { from: "you", text: "Yes, at 8:00 or 8:30. Reply with a time to hold it." },
  { from: "them", text: "8:30 please" },
  { from: "you", text: "Held for 8:30. Pay ₹200 to confirm; it comes off the bill." },
];

export function ChatView({ messages = TABLE, ran = ["Checked tonight's tables", "Held table 6", "Sent a payment link", "Reminder set for 7:30 pm"] }: { messages?: Msg[]; ran?: string[] }) {
  return (
    <View icon="ChatCircleDots" hue="green" title={`${EXAMPLE.restaurant.name} on WhatsApp`} className="v-chat">
      <div>
        <ol className="vm">{messages.map((m, i) => <li key={i} className={m.from}>{m.text}</li>)}</ol>
        <div className="vm-ran"><strong>Done without you</strong><ul>{ran.map((r) => <li key={r}><Check size={15} strokeWidth={2.25} aria-hidden="true" />{r}</li>)}</ul></div>
      </div>
    </View>
  );
}

/* ---------- Run the business ---------- */

const COLLECTED = [92, 104, 98, 121, 117, 139, 133, 156];

export function PulseView() {
  const H = 130, top = 180;
  const pts = COLLECTED.map((v, i): [number, number] => [(i / (COLLECTED.length - 1)) * 100, H - (v / top) * H]);
  const a = area<[number, number]>().x((p) => p[0]).y0(H).y1((p) => p[1]).curve(curveMonotoneX)(pts) ?? "";
  const l = line<[number, number]>().x((p) => p[0]).y((p) => p[1]).curve(curveMonotoneX)(pts) ?? "";
  return (
    <View icon="Gauge" hue="navy" title="This week">
      <dl className="vk">
        <div><dt>Collected</dt><dd>₹1.56L</dd></div>
        <div><dt>New enquiries</dt><dd>42</dd></div>
        <div><dt>Waiting on you</dt><dd className="due">3</dd></div>
      </dl>
      <div className="vx">
        <p>Collected each week, last eight weeks</p>
        <div className="vx-in" style={{ height: H }}>
          {[0, 60, 120, 180].map((t) => <span key={t} style={{ top: H - (t / top) * H }}>{t ? `₹${t}K` : "0"}</span>)}
          <div>
            <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" role="img" aria-label="Weekly collections rising from ₹92,000 to ₹1,56,000 over eight weeks">
              <defs><linearGradient id="pls" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style={{ stopColor: "var(--s1)" }} stopOpacity="0.45" /><stop offset="1" style={{ stopColor: "var(--s1)" }} stopOpacity="0" /></linearGradient></defs>
              {[60, 120, 180].map((t) => <path key={t} d={`M0 ${H - (t / top) * H}H100`} className="grid" />)}
              <path d={a} fill="url(#pls)" /><path d={l} className="ln" />
            </svg>
            <i style={{ top: pts[7][1] }} />
          </div>
        </div>
      </div>
      <ul className="v-rows is-todo">
        <li>Order 1038, Verma Hardware<span className="due">Unpaid for 3 days</span></li>
        <li>Quote Q-12, Khan Sanitary<span className="due">No reply since Monday</span></li>
        <li>Ball valve 20 mm<span className="due">6 left in stock</span></li>
      </ul>
    </View>
  );
}

const BILL: [string, string, number, number][] = [["Ball valve 20 mm", "8481", 12, 210], ["CPVC pipe 3 m", "3917", 10, 340]];

export function InvoiceView() {
  const net = BILL.reduce((t, b) => t + b[2] * b[3], 0);
  const half = net * 0.09;
  const two = (n: number) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
  return (
    <View icon="Receipt" hue="ochre" title={<>Tax invoice INV-0231<em className="v-ok"><Check size={14} strokeWidth={2.5} aria-hidden="true" />Paid by UPI</em></>}>
      <dl className="vi-to"><div><dt>From</dt><dd>{EXAMPLE.traders.name}, Ludhiana</dd></div><div><dt>To</dt><dd>Khan Sanitary, Amritsar</dd></div></dl>
      <table className="vt">
        <thead><tr><th scope="col">Item</th><th scope="col" className="n">Qty</th><th scope="col" className="n">Rate</th><th scope="col" className="n">Amount</th></tr></thead>
        <tbody>{BILL.map(([n, hsn, q, r]) => <tr key={n}><th scope="row">{n}<small>HSN {hsn}</small></th><td className="n">{q}</td><td className="n">{inr(r)}</td><td className="n">{two(q * r)}</td></tr>)}</tbody>
      </table>
      <dl className="vi-sum">
        <dt>Taxable value</dt><dd>{two(net)}</dd><dt>CGST 9%</dt><dd>{two(half)}</dd><dt>SGST 9%</dt><dd>{two(half)}</dd><dt className="t">Total</dt><dd className="t">{two(net + 2 * half)}</dd>
      </dl>
      <p className="v-note">Made when the payment arrived, then posted to Tally.</p>
    </View>
  );
}

const FILINGS: [string, string, string, number, string][] = [["GST registration", "gst.gov.in", "₹0", 4, "Certificate received"], ["Udyam registration", "udyamregistration.gov.in", "₹0", 4, "Certificate received"], ["IEC", "dgft.gov.in", "₹500", 2, "With the department"]];

export function FilingView() {
  return (
    <View icon="custom:gst-stamp" hue="ochre" title="Where your filings are">
      <ul className="vf">
        {FILINGS.map(([n, site, fee, at, now]) => (
          <li key={n}>
            <p><strong>{n}</strong><span className={at === 4 ? "ok" : "due"}>{now}</span></p>
            <ol>{["Papers", "Filed", "Query", "Approved"].map((s, i) => <li key={s} className={i < at ? (at === 4 ? "is-done" : "is-on") : undefined}>{s}</li>)}</ol>
            <p className="vf-fee">{site}<span>Government fee {fee}</span></p>
          </li>
        ))}
      </ul>
    </View>
  );
}

const LEADS: [string, string, number, number, string][] = [["Verma Hardware", "₹1,80,000", 2, 0, "Send quote today"], ["Khan Sanitary", "₹96,000", 3, 0, "Follow up Thursday"], ["Shree Tools", "₹2,40,000", 1, 0, "Demo at 4 pm"], ["Nair & Sons", "₹64,000", 4, 1, "First order placed"]];

export function PipelineView() {
  return (
    <View icon="UsersThree" hue="blue" title="Every lead and what happens next">
      <table className="vt is-leads">
        <thead><tr><th scope="col">Lead</th><th scope="col">Stage</th><th scope="col">Next step</th></tr></thead>
        <tbody>
          {LEADS.map(([n, v, at, won, next]) => (
            <tr key={n}>
              <th scope="row">{n}<small>{v}</small></th>
              <td><span className={`vg${won ? " is-won" : ""}`}>{[1, 2, 3, 4].map((i) => <i key={i} className={i <= at ? "on" : undefined} />)}</span><small>{["Enquiry", "Demo", "Quote", "Won"][at - 1]}</small></td>
              <td>{next}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="v-note">Four stages: enquiry, demo, quote, won. Yours can be different.</p>
    </View>
  );
}

const ACCESS: [string, string, string, string][] = [["Orders", "Edit", "Edit", "Add"], ["Customer list", "Edit", "Edit", "Own only"], ["Payments", "Edit", "View", "None"], ["Prices and discounts", "Edit", "View", "None"], ["Reports", "View", "Own branch", "None"], ["Staff accounts", "Edit", "None", "None"]];

export function AccessView() {
  return (
    <View icon="LockKey" hue="navy" title="Who can see and change what">
      <table className="vt is-access">
        <thead><tr><th scope="col">Part</th><th scope="col">Owner</th><th scope="col">Manager</th><th scope="col">Counter</th></tr></thead>
        <tbody>{ACCESS.map(([p, ...r]) => <tr key={p}><th scope="row">{p}</th>{r.map((v, i) => <td key={i}><span className={v === "None" ? "no" : v === "Edit" ? "full" : "some"}>{v}</span></td>)}</tr>)}</tbody>
      </table>
    </View>
  );
}

const MAIL: [string, string, string, string][] = [["Khan Sanitary", "Purchase order PO-118", "orders@", "10:42"], ["Rao & Co, CA", "December GST working", "accounts@", "9:58"], ["Al Noor Trading", "Re: price list for valves", "export@", "9:15"], ["Verma Hardware", "Payment advice", "accounts@", "Yesterday"]];

export function MailView() {
  return (
    <View icon="EnvelopeSimple" hue="blue" title={`Mail at ${EXAMPLE.traders.domain}`} className="is-mail">
      <div>
        <ul className="vw-nav" aria-hidden="true"><li className="on"><Inbox {...I} />Inbox</li><li><Folder {...I} />Purchase orders</li><li><Receipt {...I} />Invoices</li><li><Users {...I} />Shared drive</li></ul>
        <ul className="vw-mail">{MAIL.map(([who, what, box, at]) => <li key={what}><strong>{who}</strong><em>{at}</em><p>{what}</p><span>{box}</span></li>)}</ul>
      </div>
      <p className="v-note">When someone leaves, their mailbox and files stay with the business.</p>
    </View>
  );
}

/* ---------- Connections ---------- */

const LEFT: [string, string, number[]][] = [["whatsapp", "WhatsApp", [0, 1]], ["site", "Your website", [0, 1]], ["shiprocket", "Shiprocket", [4]]];
const CORE: [string, typeof FileText][] = [["Orders", FileText], ["Customers", Users], ["Invoices", Receipt], ["Stock", Warehouse], ["Deliveries", Bike]];
const RIGHT: [string, string, number[]][] = [["tally", "Tally", [2]], ["zoho", "Zoho", [1]], ["google-sheets", "Sheets", [0, 3]]];

function Tool({ id, name }: { id: string; name: string }) {
  const logo = getLogo(id);
  const Fallback = id === "google-sheets" ? Sheet : Globe;
  return <li>{logo?.file && !logo.wordmark ? <i><img src={asset(logo.file)} alt="" width={18} height={18} loading="lazy" /></i> : logo?.file ? <i className="is-wide"><img src={asset(logo.file)} alt="" width={44} height={18} loading="lazy" /></i> : <i><Fallback {...I} /></i>}<span>{name}</span></li>;
}

/** Your records in the middle, each tool wired to the records it reads or writes. */
export function ConnectView() {
  const H = 320;
  const at = (i: number, n: number) => ((i + 0.5) / n) * H;
  const bend = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
  return (
    <View icon="PlugsConnected" hue="navy" title={`${EXAMPLE.traders.name}: one record, every tool`} note="Sample setup">
      <div className="vn" style={{ height: H }} role="img" aria-label="WhatsApp and the website write orders and customers. Shiprocket updates deliveries. Invoices go to Tally, customers to Zoho, orders and stock to Google Sheets.">
        <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cnl" gradientUnits="userSpaceOnUse" x1="30" x2="37"><stop offset="0" style={{ stopColor: "var(--s2)" }} /><stop offset="1" style={{ stopColor: "var(--s1)" }} /></linearGradient>
            <linearGradient id="cnr" gradientUnits="userSpaceOnUse" x1="63" x2="70"><stop offset="0" style={{ stopColor: "var(--s1)" }} /><stop offset="1" style={{ stopColor: "var(--s3)" }} /></linearGradient>
          </defs>
          {LEFT.flatMap(([id, , to], i) => to.map((t) => <path key={id + t} d={bend(28, at(i, 3), 38, at(t, 5))} stroke="url(#cnl)" />))}
          {RIGHT.flatMap(([id, , to], i) => to.map((t) => <path key={id + t} d={bend(62, at(t, 5), 72, at(i, 3))} stroke="url(#cnr)" />))}
        </svg>
        <ul>{LEFT.map(([id, n]) => <Tool key={id} id={id} name={n} />)}</ul>
        <ol>{CORE.map(([n, C]) => <li key={n}><C {...I} />{n}</li>)}</ol>
        <ul className="is-r">{RIGHT.map(([id, n]) => <Tool key={id} id={id} name={n} />)}</ul>
      </div>
      <p className="v-note"><PackageCheck {...I} />Each record is typed once. The tools update themselves.</p>
    </View>
  );
}

/** Same order page in two brands, to show white-labelling. */
export function BrandView() {
  return (
    <div className="v-two">
      {[["Annapurna Rasoi", "Order direct, delivery in Salt Lake", "Order now", "s4"], ["Sunrise Dental", "Check-ups, cleaning, braces", "Book a slot", "s2"]].map(([n, t, b, c]) => (
        <div key={n} className="v-brand" style={{ ["--c" as string]: `var(--${c})` }}>
          <p><i>{n.charAt(0)}</i><strong>{n}</strong></p>
          <span>{t}</span>
          <b>{b}</b>
          <small>{n === "Sunrise Dental" ? "sunrisedental.in" : "annapurnarasoi.in"}</small>
        </div>
      ))}
    </div>
  );
}

/** What the client signs off before paying. Plan prices come from lib/offers.ts. */
export function ScopeView({ plan, setup, monthly }: { plan: string; setup: string; monthly: string }) {
  return (
    <View icon="ClipboardList" hue="blue" title={`Scope for ${EXAMPLE.restaurant.name}`} note="Sample">
      <ol className="v-scope">
        {[["What we build", "Direct-order menu, UPI and card payments, WhatsApp order updates"], ["What you give us", "Menu, photos, payment gateway documents"], ["Kept running by us", "Hosting, backups, fixes and support"]].map(([a, b]) => <li key={a}><strong>{a}</strong>{b}</li>)}
      </ol>
      <dl className="vi-sum"><dt>{plan} plan, setup once</dt><dd>{setup}</dd><dt className="t">Every month</dt><dd className="t">{monthly}</dd></dl>
      <p className="v-ok is-sign"><Check size={15} strokeWidth={2.5} aria-hidden="true" />Approved on WhatsApp</p>
    </View>
  );
}
