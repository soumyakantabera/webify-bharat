import { Check, Globe, LayoutDashboard, Lock, Megaphone, ShoppingBag } from "lucide-react";
import { Dashboard } from "@/components/site/Dashboard";
import { Photo } from "@/components/site/Photo";
import { MapArt } from "@/components/site/Scenes";
import { Slides, type Slide } from "@/components/site/Slides";
import { EXAMPLE } from "@/lib/examples";

/** The four things we build, as four screens under the home headline. All sample data. */

function Website() {
  return (
    <div className="nx-dash hs hs-site">
      <p className="sc-bar"><i /><i /><i /><span><Lock size={12} strokeWidth={2} aria-hidden="true" />{EXAMPLE.clinic.domain}</span><em>Sample screen</em></p>
      <div className="hs-page">
        <div>
          <p className="hs-brand"><strong>{EXAMPLE.clinic.name}</strong><span>Treatments</span><span>Dentists</span><span>Find us</span></p>
          <p className="hs-title">Your dentist in Pune, without the waiting room.</p>
          <ul>{[["Check-up", "₹500"], ["Cleaning", "₹800"], ["Child check-up", "₹400"]].map(([n, p]) => <li key={n}>{n}<b>{p}</b></li>)}</ul>
        </div>
        <div className="hs-photo">
          <Photo id="IMG-I-CLI-2" alt="" sizes="(min-width: 960px) 620px, 100vw" />
          <div className="hs-book">
            <strong>Dr. Rao, Wednesday 6 January</strong>
            <p>{["10:00", "11:30", "4:30"].map((t, i) => <span key={t} className={i === 1 ? "is-on" : undefined}>{t}</span>)}</p>
            <small><Check size={14} strokeWidth={2.5} aria-hidden="true" />Confirmed on WhatsApp</small>
          </div>
        </div>
      </div>
    </div>
  );
}

const COLUMNS: [string, string, [string, string, string][]][] = [
  ["Confirmed", "blue", [["D-218", "Verma Hardware", "40 boxes"], ["D-219", "Shree Tools", "12 boxes"]]],
  ["Making", "bronze", [["D-217", "Khan Sanitary", "25 boxes"]]],
  ["Packed", "indigo", [["D-216", "Shree Tools", "18 boxes"], ["D-214", "Verma Hardware", "30 boxes"]]],
  ["Sent", "teal", [["D-215", "Nair & Sons", "22 boxes"]]],
];

function System() {
  return (
    <div className="nx-dash hs hs-system">
      <div className="nx-dash-side" aria-hidden="true">
        <strong>{EXAMPLE.traders.name}</strong>
        <ul>{["Dealer orders", "Customers", "Stock", "Invoices", "Staff", "Reports"].map((n, i) => <li key={n} className={i ? undefined : "is-on"}>{n}</li>)}</ul>
      </div>
      <div className="hs-main">
        <div className="nx-dash-top"><strong>Dealer orders</strong><span>Sample screen</span></div>
        <div className="hs-board">
          {COLUMNS.map(([name, hue, cards]) => (
            <section key={name} className={`hue-${hue}`}>
              <p><b>{name}</b><span>{cards.length}</span></p>
              <ul>{cards.map(([no, who, n]) => <li key={no}><small>{no}</small><b>{who}</b><span>{n}</span></li>)}</ul>
            </section>
          ))}
        </div>
      </div>
      <div className="nx-dash-who">
        <strong>Stock, in boxes</strong>
        <p>Updates when an order is sent</p>
        <ul className="hs-stock">{([["Basin taps", 84, "teal"], ["Pipe fittings", 61, "blue"], ["Wall brackets", 37, "indigo"], ["Hinges", 9, "brick"]] as const).map(([n, v, hue]) => <li key={n} className={`hue-${hue}`}><span>{n}</span><b>{v}{v < 10 ? ", reorder" : ""}</b><i><u style={{ width: `${v}%` }} /></i></li>)}</ul>
      </div>
    </div>
  );
}

const WEEKS: [number, number, number][] = [[3, 3, 1], [4, 3, 2], [5, 4, 3], [6, 4, 3]];

function Marketing() {
  const sum = (k: number) => WEEKS.reduce((n, w) => n + w[k], 0);
  return (
    <div className="nx-dash hs hs-marketing">
      <div className="hs-map" aria-hidden="true"><MapArt /><div className="hs-pin"><strong>{EXAMPLE.kirana.name}</strong><small>Open until 10 pm</small></div></div>
      <div className="hs-main">
        <div className="nx-dash-top"><strong>Enquiries this month</strong><span>Sample screen</span></div>
        <div className="hs-split">
          <ol className="hs-weeks">{WEEKS.map((w, i) => <li key={i}><div>{(["indigo", "blue", "bronze"] as const).map((hue, k) => <i key={hue} className={`hue-${hue}`} style={{ height: w[k] * 15 }} title={`Week ${i + 1}: ${w[k]}`} />)}</div><span>Week {i + 1}</span></li>)}</ol>
          <dl>{([["Google search", 0, "indigo"], ["Maps", 1, "blue"], ["Ads", 2, "bronze"]] as const).map(([n, k, hue]) => <div key={n} className={`hue-${hue}`}><dt>{n}</dt><dd>{sum(k)}</dd></div>)}<div className="is-all"><dt>All enquiries</dt><dd>{sum(0) + sum(1) + sum(2)}</dd></div></dl>
        </div>
      </div>
    </div>
  );
}

const at = { size: 20, strokeWidth: 1.8, "aria-hidden": true } as const;
const SCREENS: Slide[] = [
  { name: "Orders and payments", short: "Orders", hue: "teal", icon: <ShoppingBag {...at} />, body: <Dashboard /> },
  { name: "Website", hue: "blue", icon: <Globe {...at} />, body: <Website /> },
  { name: "Business system", short: "System", hue: "indigo", icon: <LayoutDashboard {...at} />, body: <System /> },
  { name: "Marketing", hue: "steel", icon: <Megaphone {...at} />, body: <Marketing /> },
];

export const HeroScreens = () => <Slides label="What we build" items={SCREENS} nav="blocks" className="sl-hero" />;
