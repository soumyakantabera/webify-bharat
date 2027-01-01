"use client";

import NumberFlow from "@number-flow/react";
import { Check, ChevronLeft, MessageCircle, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ShopMark } from "./ShopMark";
import { inr, type Message, type Notice } from "./logic/shared";

export type LucideIcon = typeof Check;
export type Brand = "brick" | "green" | "blue" | "steel" | "navy" | "homes" | "sea";

/** Both screens side by side; on small screens, one at a time with a switch. */
export function Stage({ brand, owner, steps, notice, phone, desk, onReset, customer = "Customer" }: { customer?: string; brand: Brand; owner: string; steps: [string, boolean][]; notice: Notice | null; phone: ReactNode; desk: ReactNode; onReset: () => void }) {
  const [view, setView] = useState<"phone" | "desk">("phone");
  const [seen, setSeen] = useState(0);
  const next = steps.findIndex(([, done]) => !done);
  const waiting = notice && notice.id > seen && notice.side !== view ? notice.side : null;
  const go = (v: "phone" | "desk") => { setView(v); if (notice) setSeen(notice.id); };
  return (
    <div className={`pt pt-${brand}`}>
      <div className="pt-guide">
        <ol aria-label="Things to try">
          {steps.map(([text, done], i) => <li key={text} className={done ? "is-done" : i === next ? "is-next" : undefined}><i aria-hidden="true">{done ? <Check size={15} strokeWidth={3} /> : i + 1}</i>{text}{done ? <span className="sr-only"> (done)</span> : null}</li>)}
        </ol>
        <button type="button" className="pt-reset" onClick={onReset}><RotateCcw size={17} strokeWidth={2} aria-hidden="true" />Start again</button>
      </div>
      <div className="pt-switch" role="group" aria-label="Choose a screen">
        <button type="button" aria-pressed={view === "phone"} onClick={() => go("phone")}>{customer}&apos;s phone{waiting === "phone" ? <b>New</b> : null}</button>
        <button type="button" aria-pressed={view === "desk"} onClick={() => go("desk")}>{owner}{waiting === "desk" ? <b>New</b> : null}</button>
      </div>
      <h3 className="sr-only">{customer}&apos;s phone and {owner.toLowerCase()}, side by side</h3>
      <div className="pt-pair" data-view={view}>{phone}{desk}</div>
      <p className="sr-only" aria-live="polite">{notice ? `${notice.title}. ${notice.text}` : ""}</p>
    </div>
  );
}

/** A notice that leaves by itself after a few seconds. */
export function Toast({ notice, side }: { notice: Notice | null; side: Notice["side"] }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!notice || notice.side !== side) return;
    const t = window.setTimeout(() => setShown(notice.id), 5200);
    return () => clearTimeout(t);
  }, [notice, side]);
  if (!notice || notice.side !== side || shown === notice.id) return null;
  return <div key={notice.id} className="pt-toast" aria-hidden="true"><strong>{notice.title}</strong><span>{notice.text}</span></div>;
}

export type Tab<T extends string> = { id: T; label: string; icon: LucideIcon; count?: number };

export function Phone<T extends string>({ time, tabs, at, onTab, notice, children, foot, sheet }: { time: string; tabs: Tab<T>[]; at: T; onTab: (t: T) => void; notice: Notice | null; children: ReactNode; foot?: ReactNode; sheet?: ReactNode }) {
  const screen = useRef<HTMLDivElement>(null);
  return (
    <section className="pt-phone" aria-label="Customer's phone">
      <div className="pt-glass">
        <p className="pt-time" aria-hidden="true"><span>{time}</span><i /></p>
        <div className="pt-screen" ref={screen}>{children}</div>
        {foot ? <div className="pt-foot">{foot}</div> : null}
        <nav className="pt-tabs" aria-label="Customer app">
          {tabs.map((t) => <button key={t.id} type="button" aria-current={t.id === at ? "page" : undefined} onClick={() => { onTab(t.id); screen.current?.scrollTo({ top: 0 }); }}><t.icon size={23} strokeWidth={1.7} aria-hidden="true" />{t.label}{t.count ? <b>{t.count}</b> : null}</button>)}
        </nav>
        {sheet}
        <Toast notice={notice} side="phone" />
      </div>
    </section>
  );
}

/** A panel that rises over the phone. Escape or the close button sends it away. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const close = useRef<HTMLButtonElement>(null);
  const last = useRef<Element | null>(null);
  useEffect(() => {
    last.current = document.activeElement;
    close.current?.focus({ preventScroll: true });
    return () => { if (last.current instanceof HTMLElement && last.current.isConnected) last.current.focus({ preventScroll: true }); };
  }, []);
  return (
    <div className="pt-sheet" role="dialog" aria-label={title} onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
      <button type="button" className="pt-shade" tabIndex={-1} aria-hidden="true" onClick={onClose} />
      <div>
        <header><h4>{title}</h4><button ref={close} type="button" className="pt-round" aria-label="Close" onClick={onClose}><X size={20} strokeWidth={2} /></button></header>
        {children}
      </div>
    </div>
  );
}

export function Back({ to, onClick }: { to: string; onClick: () => void }) {
  return <button type="button" className="pt-back" onClick={onClick}><i><ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" /></i>{to}</button>;
}

export function Desk<T extends string>({ shop, role, nav, at, onNav, notice, title, sub, actions, children }: { shop: string; role: string; nav: Tab<T>[]; at: T; onNav: (t: T) => void; notice: Notice | null; title: string; sub: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className={`pt-desk at-${nav.findIndex((n) => n.id === at)}`} aria-label={`${shop}, ${role}`}>
      <nav className="pt-rail" aria-label={`${shop} office`}>
        <p className="pt-brand"><ShopMark name={shop} /><span>{shop}</span></p>
        {nav.map((n) => <button key={n.id} type="button" aria-current={n.id === at ? "page" : undefined} onClick={() => onNav(n.id)}><n.icon size={25} strokeWidth={1.6} aria-hidden="true" />{n.label}{n.count ? <b>{n.count}</b> : null}</button>)}
      </nav>
      <div className="pt-work">
        <header className="pt-work-top">
          <div><h3>{title}</h3><p>{sub}</p></div>
          {actions}
          <em>Sample data</em>
          <ShopMark name={shop} size={42} />
        </header>
        <div className="pt-body" key={at}>{children}</div>
      </div>
      <Toast notice={notice} side="desk" />
    </section>
  );
}

const FACES = ["blue", "teal", "indigo", "steel", "slate"];
/** A person's initials on a deep colour. The same name always gets the same colour. */
export function Face({ name }: { name: string }) {
  const n = [...name].reduce((t, c) => t + c.charCodeAt(0), 0);
  return <i className={`pt-face hue-${FACES[n % FACES.length]}`} aria-hidden="true">{name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</i>;
}

export function Figures({ list, tones = ["blue", "teal", "indigo", "steel"] }: { tones?: string[]; list: [string, number | string, boolean?][] }) {
  return <dl className="pt-figs">{list.map(([name, v, money], i) => <div key={name} className={`is-${tones[i % tones.length]}`}><dt>{name}</dt><dd>{typeof v === "number" ? <NumberFlow value={v} locales="en-IN" format={money ? { style: "currency", currency: "INR", maximumFractionDigits: 0 } : undefined} /> : v}</dd></div>)}</dl>;
}

export function Stepper({ name, qty, min = 0, max = 99, onChange }: { name: string; qty: number; min?: number; max?: number; onChange: (n: number) => void }) {
  return (
    <div className="pt-step">
      <button type="button" aria-label={`One less ${name}`} disabled={qty <= 0} onClick={() => onChange(qty <= min ? 0 : qty - 1)}><Minus size={18} strokeWidth={2.4} aria-hidden="true" /></button>
      <output aria-label={`${name}: ${qty}`}>{qty}</output>
      <button type="button" aria-label={`One more ${name}`} disabled={qty >= max} onClick={() => onChange(qty < min ? min : qty + 1)}><Plus size={18} strokeWidth={2.4} aria-hidden="true" /></button>
    </div>
  );
}

export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string, string?][]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="pt-choice" role="group" aria-label={label}>
      {options.map(([v, text, note]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{text}{note ? <small>{note}</small> : null}</button>)}
    </div>
  );
}

export function Chat({ from, list, empty }: { from: string; list: Message[]; empty: string }) {
  return (
    <div className="pt-chat">
      <h4>{from}</h4>
      <p className="pt-quiet">WhatsApp messages the system sends for you</p>
      {list.length ? <ul>{list.map((m, i) => <li key={i}>{m.text}<time>{m.at}</time></li>)}</ul> : <p className="pt-empty"><i><MessageCircle size={26} strokeWidth={1.6} aria-hidden="true" /></i>{empty}</p>}
    </div>
  );
}

export function Switch({ on, label, onChange }: { on: boolean; label: string; onChange: () => void }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="pt-toggle" onClick={onChange}><i /></button>;
}

export const Tag = ({ kind, children }: { kind: "ok" | "wait" | "bad" | "plain"; children: ReactNode }) => <span className={`pt-tag is-${kind}`}>{children}</span>;

/** Stands in for the customer's own UPI app. It never asks for a PIN. */
export function Upi({ amount, to, onClose, onDone, title = "Approve in your UPI app", shown }: { title?: string; shown?: string; amount: number; to: string; onClose: () => void; onDone: () => void }) {
  const [going, setGoing] = useState(false);
  useEffect(() => {
    if (!going) return;
    const t = window.setTimeout(onDone, 1100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [going]);
  return (
    <Sheet title={title} onClose={onClose}>
      <p className="pt-pay"><span>To {to}</span><b>{shown ?? inr(amount)}</b></p>
      <p className="pt-quiet">This is a sample, so no money moves.</p>
      <button type="button" className="pt-go" disabled={going} onClick={() => setGoing(true)}><b>{going ? "Waiting for the bank" : "Approve payment"}</b></button>
    </Sheet>
  );
}

export function Table({ head, rows, end = [] }: { head: string[]; rows: ReactNode[][]; end?: number[] }) {
  return (
    <div className="pt-scroll" tabIndex={0} role="region" aria-label={`Table: ${head.join(", ")}`}>
      <table className="pt-table"><thead><tr>{head.map((h, i) => <th key={h} scope="col" className={end.includes(i) ? "is-end" : undefined}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, k) => (k ? <td key={k} className={end.includes(k) ? "is-end" : undefined}>{c}</td> : <th key={k} scope="row">{c}</th>))}</tr>)}</tbody></table>
    </div>
  );
}
