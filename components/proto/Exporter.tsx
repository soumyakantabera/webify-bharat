"use client";

import { Bed, Check, Grid2x2, Sofa, Utensils, FileCheck2, Inbox, Landmark, MessageCircle, Package, Ship } from "lucide-react";
import { useReducer, useState } from "react";
import { bank, initial, money, PAPERS, product, PRODUCTS, quote, RATE, reducer, STAGES, unit, YOU, type Cur, type Deal, type State } from "./logic/exporter";
import { inr } from "./logic/shared";
import { Back, Chat, Choice, Desk, Figures, Phone, Stage, Stepper, Table, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

const ICON = [Bed, Grid2x2, Utensils, Sofa].map((I, k) => <I key={k} size={38} strokeWidth={2} />);
type PhoneTab = "shop" | "orders" | "messages";
type DeskTab = "enquiries" | "papers" | "money";

export function Exporter() {
  const [s, act] = useReducer(reducer, initial);
  const [tab, setTab] = useState<PhoneTab>("shop");
  const [desk, setDesk] = useState<DeskTab>("enquiries");
  const [cur, setCur] = useState<Cur>("EUR");
  const [pick, setPick] = useState<string | null>(null);
  const [qty, setQty] = useState(0);
  const [asking, setAsking] = useState(false);
  const [open, setOpen] = useState(118);

  const mine = s.deals.filter((d) => d.buyer === YOU);
  const d = mine[0];
  const q = d ? quote(d) : null;
  const pay = d && (d.stage === 1 || d.stage === 3) ? (d.stage === 1 ? q!.advance : q!.balance) : 0;
  const p = pick ? product(pick) : null;
  const ask = () => { if (!p) return; act({ type: "ask", item: p.id, qty, cur }); setOpen(s.next); setDesk("enquiries"); setPick(null); setTab("orders"); };
  const steps: [string, boolean][] = [["Ask for a quote on the phone", mine.length > 0], ["Send the quote", mine.some((x) => x.stage > 0)], ["Pay the advance", mine.some((x) => x.stage > 1)], ["Finish the papers and ship", mine.some((x) => x.stage > 2)]];

  return (
    <Stage
      brand="sea" customer="Buyer" owner="Export desk" steps={steps} notice={s.notice}
      onReset={() => { act({ type: "reset" }); setTab("shop"); setDesk("enquiries"); setPick(null); setAsking(false); setOpen(118); setCur("EUR"); }}
      phone={
        <Phone
          time="3:20 pm"
          tabs={[{ id: "shop", label: "Catalogue", icon: Package }, { id: "orders", label: "My orders", icon: Ship, count: pay ? 1 : undefined }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab} onTab={(t) => { setTab(t); setPick(null); }} notice={s.notice}
          foot={tab === "shop" && p ? <button type="button" className="pt-go" onClick={ask}><b>Ask for a quote</b><span>{qty} pieces</span></button> : tab === "orders" && pay ? <button type="button" className="pt-go" onClick={() => setAsking(true)}><b>{d.stage === 1 ? "Accept and pay 30%" : "Pay the balance"}</b><span>{money(pay, d.cur)}</span></button> : null}
          sheet={asking && pay ? <Upi to="Neel Handlooms" title="Approve with your card" amount={pay} shown={money(pay, d.cur)} onClose={() => setAsking(false)} onDone={() => { act({ type: "pay", id: d.id }); setAsking(false); setDesk(d.stage === 1 ? "papers" : "money"); }} /> : null}
        >
          {tab === "messages" ? <Chat from="Neel Handlooms" list={s.messages} empty="Ask for a quote and the answers arrive here." />
          : tab === "orders" ? (
            <div className="pt-page">
              <h4>My orders</h4>
              {mine.length ? mine.map((x) => { const y = quote(x); return (
                <article key={x.id} className="pt-mine">
                  <header><strong>Order {x.id}</strong><b>{x.stage ? money(y.total, x.cur) : "Waiting"}</b></header>
                  <p>{x.qty} × {product(x.item).name.toLowerCase()}, to {x.place}</p>
                  {x.stage ? <dl className="pt-bill"><dt>Goods</dt><dd>{money(y.goods, x.cur)}</dd>{y.off ? <><dt>{x.off}% off</dt><dd>−{money(y.off, x.cur)}</dd></> : null}<dt>Sea freight</dt><dd>{money(x.freight, x.cur)}</dd><dt className="is-total">Total</dt><dd className="is-total">{money(y.total, x.cur)}</dd></dl> : null}
                  <ol className="pt-trail">{["Quote asked", "Quote sent", "Advance paid, weaving", "At sea", "Paid in full"].map((t, i) => <li key={t} className={i < x.stage || x.stage === 4 ? "is-done" : i === x.stage ? "is-at" : undefined}><i aria-hidden="true">{i <= x.stage ? <Check size={14} strokeWidth={3} /> : null}</i>{t}</li>)}</ol>
                </article>
              ); }) : <p className="pt-empty">No orders yet.<button type="button" className="pt-second" onClick={() => setTab("shop")}>Open the catalogue</button></p>}
            </div>
          ) : p ? (
            <div className="pt-page">
              <Back to="Catalogue" onClick={() => setPick(null)} />
              <h4>{p.name}</h4>
              <p className="pt-quiet">{p.note}</p>
              <dl className="pt-facts"><dt>Each</dt><dd>{money(unit(p.id, cur), cur)}</dd><dt>Smallest order</dt><dd>{p.min} pieces</dd></dl>
              <h5>How many?</h5>
              <div className="pt-many"><Stepper name={`${p.step} pieces`} qty={qty / p.step} min={p.min / p.step} max={40} onChange={(n) => setQty(Math.max(p.min, n * p.step))} /><strong>{qty} pieces</strong></div>
              <dl className="pt-bill"><dt className="is-total">Goods, before freight</dt><dd className="is-total">{money(unit(p.id, cur) * qty, cur)}</dd></dl>
            </div>
          ) : (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Neel Handlooms" size={50} /><h4>Neel Handlooms</h4><p>Handwoven in Panipat, shipped worldwide.</p></header>
              <Choice label="Currency" value={cur} onChange={setCur} options={[["EUR", "€ EUR"], ["USD", "$ USD"], ["GBP", "£ GBP"]]} />
              <ul className="pt-picks">{PRODUCTS.map((x, k) => <li key={x.id}><button type="button" className="has-no has-icon" onClick={() => { setPick(x.id); setQty(x.min * 2); }}><i aria-hidden="true">{ICON[k]}</i><strong>{x.name}</strong><span>{x.note}</span><b>{money(unit(x.id, cur), cur)}<small>from {x.min}</small></b></button></li>)}</ul>
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Neel Handlooms" role="export desk" at={desk} onNav={setDesk} notice={s.notice}
          nav={[{ id: "enquiries", label: "Orders", icon: Inbox, count: s.deals.filter((x) => !x.stage).length || undefined }, { id: "papers", label: "Papers", icon: FileCheck2, count: s.deals.filter((x) => x.stage === 2).length || undefined }, { id: "money", label: "Money", icon: Landmark }]}
          title={{ enquiries: "Orders", papers: "Shipping papers", money: "Money received" }[desk]}
          sub={{ enquiries: "From the first question to the last payment", papers: "Nothing ships until all four are ready", money: `Sample rates: $1 is ₹${RATE.USD}, €1 is ₹${RATE.EUR}, £1 is ₹${RATE.GBP}` }[desk]}
        >
          {desk === "enquiries" ? <Deals s={s} open={open} onOpen={setOpen} onQuote={(id, off, freight) => act({ type: "quote", id, off, freight })} />
          : desk === "papers" ? <Papers s={s} onPaper={(id, paper) => act({ type: "paper", id, paper })} onShip={(id) => act({ type: "ship", id })} />
          : <><Figures list={[["In your bank", bank(s), true], ["Countries", new Set(s.deals.filter((x) => x.stage > 1).map((x) => x.place)).size]]} /><Table head={["Order", "Buyer", "Total", "Received", "In rupees"]} end={[2, 3, 4]} rows={s.deals.map((x) => { const y = quote(x); return [String(x.id), `${x.buyer}, ${x.place}`, x.stage ? money(y.total, x.cur) : "No quote yet", x.stage >= 4 ? money(y.total, x.cur) : x.stage >= 2 ? money(y.advance, x.cur) : "–", inr(x.inr)]; })} /></>}
        </Desk>
      }
    />
  );
}

function Deals({ s, open, onOpen, onQuote }: { s: State; open: number; onOpen: (n: number) => void; onQuote: (id: number, off: number, freight: number) => void }) {
  const d = s.deals.find((x) => x.id === open) ?? s.deals[0];
  const n = (...k: number[]) => s.deals.filter((x) => k.includes(x.stage)).length;
  return (
    <>
    <Figures tones={["blue", "ochre", "indigo", "teal"]} list={[["Quotes open", n(0, 1)], ["Being made", n(2)], ["At sea", n(3)], ["Paid in full", n(4)]]} />
    <div className="pt-split">
      <ul className="pt-people">{s.deals.map((x) => <li key={x.id}><button type="button" aria-pressed={x === d} onClick={() => onOpen(x.id)}><strong>{x.buyer}</strong><b>{x.id}</b><span>{x.place}. {STAGES[x.stage]}</span></button></li>)}</ul>
      <Quote key={d.id} d={d} onQuote={onQuote} />
    </div>
    </>
  );
}

function Quote({ d, onQuote }: { d: Deal; onQuote: (id: number, off: number, freight: number) => void }) {
  const [off, setOff] = useState(d.stage ? d.off : 5);
  const [freight, setFreight] = useState(d.stage ? d.freight : 180);
  const x = d.stage ? d : { ...d, off, freight };
  const q = quote(x);
  return (
    <div className="pt-card">
      <h4>{d.qty} × {product(d.item).name.toLowerCase()}</h4>
      <p className="pt-quiet">{d.buyer}, {d.place}</p>
      {d.stage ? null : (
        <div className="pt-quote">
          <p><span>Discount</span><Stepper name="percent off" qty={off} max={15} onChange={setOff} /></p>
          <p><span>Freight, {d.cur}</span><Stepper name="twenty of freight" qty={freight / 20} max={40} onChange={(n) => setFreight(n * 20)} /></p>
        </div>
      )}
      <dl className="pt-bill"><dt>Goods at {money(unit(d.item, d.cur), d.cur)}</dt><dd>{money(q.goods, d.cur)}</dd><dt>{x.off}% off</dt><dd>−{money(q.off, d.cur)}</dd><dt>Sea freight</dt><dd>{money(x.freight, d.cur)}</dd><dt className="is-total">Total<small>{inr(q.total * RATE[d.cur])} at the sample rate</small></dt><dd className="is-total">{money(q.total, d.cur)}</dd><dt>30% in advance</dt><dd>{money(q.advance, d.cur)}</dd><dt>After shipping</dt><dd>{money(q.balance, d.cur)}</dd></dl>
      {d.stage ? <p><Tag kind={d.stage === 4 ? "ok" : "wait"}>{STAGES[d.stage]}</Tag></p> : <button type="button" className="pt-main" onClick={() => onQuote(d.id, off, freight)}>Send the quote</button>}
    </div>
  );
}

function Papers({ s, onPaper, onShip }: { s: State; onPaper: (id: number, p: string) => void; onShip: (id: number) => void }) {
  const list = s.deals.filter((d) => d.stage === 2);
  const gone = s.deals.filter((d) => d.stage > 2);
  return (
    <>
      <div className="pt-two">{list.map((d) => (
        <div key={d.id} className="pt-card">
          <h4>{d.buyer}</h4>
          <p className="pt-quiet">Order {d.id}, {d.qty} × {product(d.item).name.toLowerCase()}, {d.place}</p>
          <ul className="pt-pack">{PAPERS.map((p) => <li key={p}><button type="button" role="checkbox" aria-checked={d.papers.includes(p)} onClick={() => onPaper(d.id, p)}><i aria-hidden="true">{d.papers.includes(p) ? <Check size={17} strokeWidth={3} /> : null}</i><span>{p}</span></button></li>)}</ul>
          <button type="button" className="pt-main" disabled={d.papers.length < PAPERS.length} onClick={() => onShip(d.id)}>{d.papers.length < PAPERS.length ? `${PAPERS.length - d.papers.length} still to do` : "Ship it"}</button>
        </div>
      ))}</div>
      {list.length ? null : <p className="pt-empty">No papers waiting. They open when an advance is paid.</p>}
      <h4 className="pt-h">Shipped</h4>
      <Table head={["Order", "Buyer", "To", "Stage"]} rows={gone.map((d) => [String(d.id), d.buyer, d.place, <Tag key="t" kind={d.stage === 4 ? "ok" : "wait"}>{d.stage === 4 ? "Paid in full" : "Balance to come"}</Tag>])} />
    </>
  );
}
