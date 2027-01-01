import { ArrowUpRight, Check, Lock, Navigation, Search } from "lucide-react";
import Link from "next/link";
import { area, curveMonotoneX, line } from "d3-shape";
import { Badge } from "@/components/site/glass";
import { Photo } from "@/components/site/Photo";
import { LogoChip } from "@/components/LogoChip";
import { EXAMPLE } from "@/lib/examples";
import { getLogo } from "@/lib/logos";
import type { PhotoId } from "@/lib/photos";
import type { Hue } from "@/lib/section-icons";
import { services } from "@/lib/services";

/** The four services, each with the screens it gives you. Everything inside a scene is sample content. */
const bar = (url: string, I = Lock) => <p className="sc-bar"><i /><i /><i /><span><I size={12} strokeWidth={2} aria-hidden="true" />{url}</span></p>;

function Site() {
  return (
    <>
      <div className="sc-win" style={{ left: 30, right: "24%", top: 34 }}>
        {bar(EXAMPLE.restaurant.domain)}
        <div className="sc-site">
          <p className="sc-site-nav"><strong>{EXAMPLE.restaurant.name}</strong><span>Menu</span><span>Party orders</span><span>Find us</span></p>
          <h4>Bengali thali,<br />cooked at noon.</h4>
          <p>Home delivery in Salt Lake.</p>
          <b>Order lunch</b>
          <ul>{[["Veg thali", "₹180"], ["Fish thali", "₹260"], ["Kosha mangsho", "₹340"]].map(([n, p]) => <li key={n}>{n}<span>{p}</span></li>)}</ul>
        </div>
      </div>
      <div className="sc-card" style={{ right: 26, bottom: 28, width: 236 }}>
        <p className="sc-q"><Search size={14} strokeWidth={2} aria-hidden="true" />thali near me</p>
        <strong>{EXAMPLE.restaurant.name}</strong>
        <small>Open until 11 pm, 350 m away</small>
        <p className="sc-btns"><span><Navigation size={13} strokeWidth={2} aria-hidden="true" />Directions</span><span>Call</span></p>
      </div>
    </>
  );
}

const ROWS: [string, string, string, string][] = [["Meena D.", "Website", "₹1,550", "Paid"], ["Arjun S.", "WhatsApp", "₹860", "Paid"], ["Farida K.", "WhatsApp", "₹2,115", "Link sent"], ["Joseph M.", "Counter", "₹430", "Paid"], ["Kavita R.", "Website", "₹1,905", "Paid"]];

function Orders() {
  return (
    <>
      <div className="sc-phone" style={{ left: 30, top: 34 }}>
        <strong>{EXAMPLE.kirana.name}</strong>
        <small>Same as last month</small>
        <ul>{[["Toor dal, 2 kg", "₹330"], ["Basmati rice, 5 kg", "₹640"], ["Sunflower oil, 2 L", "₹310"], ["Assam tea, 500 g", "₹270"]].map(([n, p]) => <li key={n}>{n}<span>{p}</span></li>)}</ul>
        <b>Pay ₹1,550 by UPI</b>
      </div>
      <div className="sc-card is-orders-list" style={{ right: 26, bottom: 28, width: 300 }}>
        <p className="sc-inv"><strong>Orders today</strong><small>5</small></p>
        <ul>{ROWS.map(([n, f, a, p]) => <li key={n}><span>{n}<small>{f}</small></span><span>{a}<small className={p === "Paid" ? "ok" : "due"}>{p}</small></span></li>)}</ul>
      </div>
    </>
  );
}

function System() {
  const v = [38, 46, 42, 57, 54, 69, 66, 84];
  const pts = v.map((y, i): [number, number] => [(i / 7) * 100, 100 - y]);
  const top = line().curve(curveMonotoneX)(pts) ?? "";
  const fill = area<[number, number]>().x((p) => p[0]).y0(100).y1((p) => p[1]).curve(curveMonotoneX)(pts) ?? "";
  return (
    <>
      <div className="sc-win" style={{ left: 30, right: "26%", top: 34 }}>
        {bar("app.guptatraders.in")}
        <div className="sc-app">
          <ul>{["Today", "Orders", "Customers", "Stock", "Invoices", "Staff"].map((n, i) => <li key={n} className={i ? undefined : "on"}>{n}</li>)}</ul>
          <div>
            <dl><div><dt>Collected this week</dt><dd>₹1.56L</dd></div><div><dt>Orders open</dt><dd>12</dd></div><div><dt>Low stock</dt><dd>3</dd></div></dl>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="sys-g" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#1F45C9" stopOpacity="0.34" /><stop offset="1" stopColor="#1F45C9" stopOpacity="0" /></linearGradient></defs><path d={fill} fill="url(#sys-g)" /><path d={top} fill="none" stroke="#1F45C9" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg>
            <p><span>Nov</span><span>Dec</span><span>Jan</span></p>
          </div>
        </div>
      </div>
      <div className="sc-card" style={{ right: 26, bottom: 28, width: 250 }}>
        <p className="sc-inv"><strong>INV-0231</strong><span><Check size={13} strokeWidth={2.5} aria-hidden="true" />Paid</span></p>
        <small>Khan Sanitary, Amritsar</small>
        <dl><dt>Taxable</dt><dd>₹5,920.00</dd><dt>GST 18%</dt><dd>₹1,065.60</dd><dt>Total</dt><dd>₹6,985.60</dd></dl>
      </div>
    </>
  );
}

function Marketing() {
  const weeks: [number, number, number][] = [[3, 3, 1], [4, 3, 2], [5, 4, 3], [6, 4, 3]];
  return (
    <>
      <div className="sc-win is-map" style={{ left: 30, right: "24%", top: 34 }}>
        {bar("kirana store near me", Search)}
        <svg viewBox="0 0 560 360" preserveAspectRatio="xMidYMid slice">
          <rect width="560" height="360" fill="#DFE7F6" />
          <g transform="rotate(-11 280 180) translate(-60 -60)">
            {[0, 78, 142, 232, 300, 384, 462, 548, 630].flatMap((x, i, xs) => [0, 66, 140, 196, 282, 344, 420].map((y, j, ys) => i < xs.length - 1 && j < ys.length - 1 ? <rect key={`${i}-${j}`} x={x + 4} y={y + 4} width={xs[i + 1] - x - 8} height={ys[j + 1] - y - 8} rx="3" fill={i === 3 && (j === 1 || j === 2) ? "#C9E4D8" : (i * 5 + j * 3) % 7 === 2 ? "#EDF2FB" : "#FAFBFE"} /> : null))}
            <path d="M142 420V282H300V140H462" fill="none" stroke="#1F45C9" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="142" cy="420" r="10" fill="#1F45C9" stroke="#fff" strokeWidth="4" />
          <g transform="translate(462 140) rotate(11)"><path d="M0 0C-8 -14 -19 -20 -19 -35A19 19 0 0 1 19 -35C19 -20 8 -14 0 0Z" fill="#B23A2A" stroke="#fff" strokeWidth="2.5" /><circle cy="-35" r="7" fill="#fff" /></g>
          </g>
        </svg>
      </div>
      <div className="sc-card" style={{ right: 26, bottom: 28, width: 244 }}>
        <strong>Enquiries this month</strong>
        <ol>{weeks.map((w, i) => <li key={i}>{w.map((n, k) => <i key={k} style={{ height: n * 8, background: ["#1F45C9", "#1E8560", "#C08A00"][k] }} />).reverse()}</li>)}</ol>
        <p className="sc-key"><span>Search</span><span>Maps</span><span>Ads</span></p>
      </div>
    </>
  );
}

const LOOK: Record<string, [string, Hue, PhotoId]> = { website: ["Globe", "blue", "IMG-B03"], orders: ["ShoppingBag", "green", "IMG-BL02"], system: ["LayoutDashboard", "navy", "IMG-B05"], marketing: ["Megaphone", "ochre", "IMG-BL04"] };
const SCENE = { website: Site, orders: Orders, system: System, marketing: Marketing } as Record<string, () => React.JSX.Element>;

export function ServiceScenes() {
  return (
    <ul className="sc-grid">
      {services.map((s) => {
        const Scene = SCENE[s.slug];
        return (
          <li key={s.slug} className={`sc slab h-${LOOK[s.slug][1]} is-${s.slug}`}>
            <div className="sc-copy">
              <Badge icon={LOOK[s.slug][0]} size="xl" />
              <h3><Link href={s.href}>{s.name}<ArrowUpRight size={22} strokeWidth={2} aria-hidden="true" /></Link></h3>
              <p>{s.line}</p>
              <p className="sc-price"><strong>{s.price}</strong> a month</p>
            </div>
            <div className="sc-stage" aria-hidden="true"><div className="sc-photo"><Photo id={LOOK[s.slug][2]} alt="" sizes="(min-width: 940px) 720px, 100vw" /></div><Scene /></div>
          </li>
        );
      })}
    </ul>
  );
}

/** Tools we connect, as their own logos in a ruled grid. */
export function ToolGrid({ ids }: { ids: string[] }) {
  return <ul className="sc-tools">{ids.map((id) => { const l = getLogo(id); return l ? <li key={id}><LogoChip logo={l} showNote={false} /></li> : null; })}</ul>;
}
