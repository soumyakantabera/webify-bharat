"use client";

import { BookCheck, Boxes, Check, ClipboardList, FileText, Handshake, MessageCircle, Package, Search, Store, Wallet } from "lucide-react";
import { useReducer, useState } from "react";
import { account, balance, bill, cartLines, free, GST, HOME_STATE, initial, ME, orderTotal, rateFor, reducer, reserved, room, short, sku, SKUS, SLAB, STAGES, TIERS, used, type Action, type DealerId, type Order, type State, type Tier } from "./logic/dealer";
import { inr, inr2, sum } from "./logic/shared";
import { Back, Chat, Choice, Desk, Figures, Phone, Sheet, Stage, Stepper, Table, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

type PhoneTab = "shop" | "orders" | "money" | "messages";
type DeskTab = "orders" | "stock" | "dealers" | "books";
const START: Record<string, number> = { "GT-104": 10, "GT-118": 12 };
const boxes = (n: number) => `${n} ${n === 1 ? "box" : "boxes"}`;

export function Dealer() {
  const [s, act] = useReducer(reducer, initial);
  const [cart, setCart] = useState(START);
  const [tab, setTab] = useState<PhoneTab>("shop");
  const [screen, setScreen] = useState<"list" | "cart">("list");
  const [find, setFind] = useState("");
  const [pay, setPay] = useState<"Credit" | "UPI">("Credit");
  const [asking, setAsking] = useState<"order" | "dues" | null>(null);
  const [paper, setPaper] = useState<number | null>(null);
  const [desk, setDesk] = useState<DeskTab>("orders");
  const [open, setOpen] = useState(217);

  const me = account(s, ME);
  const lines = cartLines(s, cart);
  const b = bill(lines, me.state);
  const left = room(s, ME);
  const over = pay === "Credit" && b.total > left;
  const mine = s.orders.filter((o) => o.dealer === ME);
  const list = SKUS.filter((k) => `${k.name} ${k.id} ${k.group}`.toLowerCase().includes(find.trim().toLowerCase()));
  const place = () => {
    act({ type: "place", cart, pay });
    setOpen(Math.max(...s.orders.map((o) => o.no)) + 1);
    setCart({}); setScreen("list"); setAsking(null); setTab("orders"); setDesk("orders");
  };
  const changed = (id: number, stage: number) => mine.some((o) => o.no > id && o.stage >= stage);

  const steps: [string, boolean][] = [
    ["Order stock on the phone", mine.length > 1],
    ["Confirm and dispatch it", changed(217, 3)],
    ["Change the dealer's price tier", me.tier !== "B"],
    ["Send the books to Tally", s.vouchers.every((v) => v.posted) && s.vouchers.length > 2],
  ];
  const invoice = paper === null ? undefined : mine.find((o) => o.invoice === paper);

  return (
    <Stage
      brand="blue"
      owner="Factory's screen"
      steps={steps}
      notice={s.notice}
      onReset={() => { act({ type: "reset" }); setCart(START); setTab("shop"); setScreen("list"); setFind(""); setPay("Credit"); setAsking(null); setPaper(null); setDesk("orders"); setOpen(217); }}
      phone={
        <Phone
          time="11:20 am"
          tabs={[{ id: "shop", label: "Order", icon: Store, count: lines.length || undefined }, { id: "orders", label: "My orders", icon: Package, count: mine.filter((o) => o.stage < 4).length || undefined }, { id: "money", label: "Account", icon: Wallet }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab}
          onTab={(t) => { setTab(t); setScreen("list"); }}
          notice={s.notice}
          foot={tab === "shop" && lines.length ? (screen === "list" ? <button type="button" className="pt-go" onClick={() => setScreen("cart")}><span>{boxes(sum(lines.map((l) => l.qty)))}</span><b>Review order</b><span>{inr(b.goods)}</span></button> : <button type="button" className="pt-go" disabled={over} onClick={() => (pay === "UPI" ? setAsking("order") : place())}><b>{over ? "Over your credit limit" : pay === "UPI" ? `Pay ${inr(b.total)} by UPI` : "Place the order on credit"}</b></button>) : null}
          sheet={
            asking ? <Upi to="Gupta Traders" amount={asking === "order" ? b.total : me.due} onClose={() => setAsking(null)} onDone={() => { if (asking === "order") place(); else { act({ type: "pay", amount: me.due }); setAsking(null); } }} />
            : invoice ? <Sheet title={`Invoice INV-0${invoice.invoice}`} onClose={() => setPaper(null)}><Invoice s={s} o={invoice} /></Sheet>
            : null
          }
        >
          {tab === "messages" ? <Chat from="Gupta Traders" list={s.messages} empty="Order updates, price changes and receipts arrive here." />
          : tab === "orders" ? (
            <div className="pt-page">
              <h4>My orders</h4>
              {mine.map((o) => (
                <article key={o.no} className="pt-mine">
                  <header><strong>D-{o.no}</strong><b>{inr(orderTotal(s, o))}</b></header>
                  <p>{o.lines.map((l) => `${boxes(l.qty)} ${sku(l.sku).name.toLowerCase()}`).join(", ")}</p>
                  <ol className="pt-dots" aria-label={`Status: ${STAGES[o.stage]}`}>{STAGES.map((x, i) => <li key={x} className={i < o.stage ? "is-done" : i === o.stage ? "is-at" : undefined} />)}</ol>
                  <p><b>{STAGES[o.stage] === "To confirm" ? "Waiting for Gupta Traders to confirm" : STAGES[o.stage]}</b>{o.lr ? `, ${o.transport}, ${o.lr}` : ""}</p>
                  <div className="pt-pairs">{o.invoice ? <button type="button" className="pt-second" onClick={() => setPaper(o.invoice)}>See invoice</button> : null}{o.stage === 3 ? <button type="button" className="pt-second" onClick={() => act({ type: "received", no: o.no })}>Goods received</button> : null}{o.stage === 4 ? <button type="button" className="pt-second" onClick={() => { setCart(Object.fromEntries(o.lines.map((l) => [l.sku, l.qty]))); setTab("shop"); setScreen("cart"); }}>Order again</button> : null}</div>
                </article>
              ))}
            </div>
          ) : tab === "money" ? (
            <div className="pt-page">
              <h4>Your account</h4>
              <Meter used={used(s, ME)} limit={me.limit} />
              <dl className="pt-bill"><dt>Invoices to pay</dt><dd>{inr(me.due)}</dd><dt>Orders not yet invoiced</dt><dd>{inr(used(s, ME) - me.due)}</dd><dt className="is-total">Left to order on credit</dt><dd className="is-total">{inr(left)}</dd></dl>
              <button type="button" className="pt-second" disabled={me.due <= 0} onClick={() => setAsking("dues")}>{me.due > 0 ? `Pay ${inr(me.due)} by UPI` : "Nothing to pay"}</button>
              <h5>Ledger</h5>
              <ul className="pt-plain">{s.ledger.map((e, i) => <li key={i}><span>{e.what}<small>{e.day}</small></span><b>{e.credit ? `−${inr2(e.credit)}` : inr2(e.debit)}</b></li>)}<li className="is-total"><span>Balance</span><b>{inr2(balance(s))}</b></li></ul>
            </div>
          ) : screen === "cart" ? (
            <div className="pt-page">
              <Back to="Price list" onClick={() => setScreen("list")} />
              <h4>Your order</h4>
              {lines.length ? (
                <>
                  <ul className="pt-lines">{lines.map((l) => <li key={l.sku}><div><strong>{sku(l.sku).name}</strong><span>{inr(l.rate)} a box{l.qty >= SLAB.from ? `, ${SLAB.off}% bulk saving in` : ""}</span></div><Stepper name={sku(l.sku).name} qty={l.qty} min={sku(l.sku).min} onChange={(n) => setCart({ ...cart, [l.sku]: n })} /><b>{inr(l.qty * l.rate)}</b></li>)}</ul>
                  <dl className="pt-bill"><dt>Goods</dt><dd>{inr2(b.goods)}</dd>{b.igst ? <><dt>IGST {GST}%</dt><dd>{inr2(b.igst)}</dd></> : <><dt>CGST {GST / 2}%</dt><dd>{inr2(b.cgst)}</dd><dt>SGST {GST / 2}%</dt><dd>{inr2(b.sgst)}</dd></>}<dt className="is-total">Total</dt><dd className="is-total">{inr2(b.total)}</dd></dl>
                  <Choice label="How to pay" value={pay} onChange={setPay} options={[["Credit", "On credit", `${inr(left)} left`], ["UPI", "UPI now", "Nothing added to dues"]]} />
                  {over ? <p className="pt-warn">This order is {inr(b.total - left)} over your limit. Remove some boxes, pay by UPI, or clear your dues first.</p> : null}
                </>
              ) : <p className="pt-empty">Nothing here yet. Add boxes from the price list.</p>}
            </div>
          ) : (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Gupta Traders" size={50} /><h4>Gupta Traders</h4><p>{me.name}, {me.city}. Price tier {me.tier}, {TIERS[me.tier]}% below list.</p></header>
              <label className="pt-find"><Search size={19} strokeWidth={2} aria-hidden="true" /><span className="sr-only">Search the price list</span><input type="search" value={find} placeholder="Search valves, taps, codes" onChange={(e) => setFind(e.target.value)} /></label>
              {list.length ? (["Valves", "Taps", "Fittings"] as const).filter((g) => list.some((k) => k.group === g)).map((g) => (
                <section key={g} aria-label={g}>
                  <h5>{g}</h5>
                  <ul className="pt-menu">{list.filter((k) => k.group === g).map((k) => {
                    const q = cart[k.id] ?? 0;
                    return (
                      <li key={k.id}>
                        <div><strong>{k.name}</strong><span>{k.id}, {k.pack} in a box{k.min > 1 ? `, from ${k.min} boxes` : ""}</span><b>{inr(rateFor(k.id, me.tier, q))} <s>{inr(k.list)}</s></b></div>
                        {q ? <Stepper name={k.name} qty={q} min={k.min} onChange={(n) => setCart({ ...cart, [k.id]: n })} /> : <button type="button" className="pt-add" aria-label={`Add ${k.name}`} onClick={() => setCart({ ...cart, [k.id]: k.min })}>Add</button>}
                      </li>
                    );
                  })}</ul>
                </section>
              )) : <p className="pt-empty">Nothing matches that. Try a code such as GT-104.</p>}
              <p className="pt-quiet">{SLAB.from} boxes or more of one item: {SLAB.off}% less. Prices before GST.</p>
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Gupta Traders"
          role="factory's screen"
          nav={[{ id: "orders", label: "Orders", icon: ClipboardList, count: s.orders.filter((o) => o.stage === 0).length || undefined }, { id: "stock", label: "Stock", icon: Boxes }, { id: "dealers", label: "Dealers", icon: Handshake }, { id: "books", label: "Books", icon: BookCheck, count: s.vouchers.filter((v) => !v.posted).length || undefined }]}
          at={desk}
          onNav={setDesk}
          notice={s.notice}
          title={{ orders: "Dealer orders", stock: "Stock", dealers: "Dealers", books: "Books" }[desk]}
          sub={{ orders: "From every dealer, in one list", stock: "In boxes. Reserved means promised to a confirmed order", dealers: "Change a tier and that dealer's prices change at once", books: "Invoices and receipts, ready for Tally" }[desk]}
        >
          {desk === "orders" ? <Orders s={s} act={act} open={open} onOpen={setOpen} /> : desk === "stock" ? <StockDesk s={s} act={act} /> : desk === "dealers" ? <Dealers s={s} act={act} /> : <Books s={s} act={act} />}
        </Desk>
      }
    />
  );
}

function Meter({ used: u, limit }: { used: number; limit: number }) {
  const p = Math.min(100, Math.max(0, (u / limit) * 100));
  return <div className="pt-meter"><p><span>{inr(u)} used</span><span>Limit {inr(limit)}</span></p><i><b className={p > 85 ? "is-high" : undefined} style={{ width: `${p}%` }} /></i></div>;
}

function Invoice({ s, o }: { s: State; o: Order }) {
  const a = account(s, o.dealer);
  const b = bill(o.lines, a.state);
  return (
    <div className="pt-paper">
      <p><strong>Gupta Traders</strong><span>Ludhiana, {HOME_STATE}</span></p>
      <p><span>To</span><strong>{a.name}</strong><span>{a.city}, {a.state}</span></p>
      <ul className="pt-plain">{o.lines.map((l) => <li key={l.sku}><span>{sku(l.sku).name}<small>{boxes(l.qty)} at {inr(l.rate)}</small></span><b>{inr2(l.qty * l.rate)}</b></li>)}{b.igst ? <li><span>IGST {GST}%</span><b>{inr2(b.igst)}</b></li> : <><li><span>CGST {GST / 2}%</span><b>{inr2(b.cgst)}</b></li><li><span>SGST {GST / 2}%</span><b>{inr2(b.sgst)}</b></li></>}<li className="is-total"><span>Total</span><b>{inr2(b.total)}</b></li></ul>
      <p className="pt-quiet">{o.transport}, {o.lr}. Sample, not a tax document.</p>
    </div>
  );
}

const CARRIERS = ["Punjab Carriers", "Green Roadlines", "Own tempo"];
function Orders({ s, act, open, onOpen }: { s: State; act: (a: Action) => void; open: number; onOpen: (n: number) => void }) {
  const o = s.orders.find((x) => x.no === open) ?? s.orders[0];
  const a = account(s, o.dealer);
  const b = bill(o.lines, a.state);
  const gaps = short(s, o);
  const [by, setBy] = useState(CARRIERS[0]);
  const [lr, setLr] = useState("LR 88240");
  return (
    <div className="pt-split is-orders">
      <ul className="pt-people">{s.orders.map((x) => <li key={x.no}><button type="button" aria-pressed={x.no === o.no} onClick={() => onOpen(x.no)}><strong>D-{x.no}</strong><span>{account(s, x.dealer).name}, {x.day}</span><b>{inr(orderTotal(s, x))}</b><Tag kind={x.stage === 0 ? "wait" : x.stage === 4 ? "ok" : "plain"}>{STAGES[x.stage]}</Tag></button></li>)}</ul>
      <div className="pt-card">
        <h4>D-{o.no}, {a.name}</h4>
        <p className="pt-quiet">{a.city}, {a.state}. Tier {a.tier}. {o.pay === "UPI" ? "Paid by UPI." : "On credit."}</p>
        <ol className="pt-line">{STAGES.map((x, i) => <li key={x} className={i < o.stage ? "is-done" : i === o.stage ? "is-at" : undefined}><i aria-hidden="true">{i < o.stage || o.stage === 4 ? <Check size={13} strokeWidth={3} /> : null}</i>{x}</li>)}</ol>
        <Table head={["Item", "Boxes", "Rate", "Amount"]} end={[1, 2, 3]} rows={o.lines.map((l) => [<span key="i">{sku(l.sku).name}{o.stage < 3 ? <small>{gaps.some((g) => g.sku === l.sku) ? `${gaps.find((g) => g.sku === l.sku)!.gap} short` : "In stock"}</small> : null}</span>, l.qty, inr(l.rate), inr(l.qty * l.rate)])} />
        <ul className="pt-plain"><li><span>{b.igst ? `IGST ${GST}%, to another state` : `CGST and SGST, ${GST / 2}% each`}</span><b>{inr2(b.igst || b.cgst + b.sgst)}</b></li><li className="is-total"><span>Total</span><b>{inr2(b.total)}</b></li></ul>
        {o.stage === 0 ? <button type="button" className="pt-main" onClick={() => act({ type: "confirm", no: o.no })}>{gaps.length ? "Confirm and send to production" : "Confirm, everything is in stock"}</button> : null}
        {o.stage === 1 ? <button type="button" className="pt-main" onClick={() => act({ type: "made", no: o.no })}>{gaps.length ? `${boxes(sum(gaps.map((g) => g.gap)))} made, start packing` : "Start packing"}</button> : null}
        {o.stage === 2 ? (
          <div className="pt-send">
            <label className="pt-field">Transport<select value={by} onChange={(e) => setBy(e.target.value)}>{CARRIERS.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="pt-field">LR number<input value={lr} maxLength={16} onChange={(e) => setLr(e.target.value)} /></label>
            <button type="button" className="pt-main" disabled={!lr.trim() || gaps.length > 0} onClick={() => act({ type: "dispatch", no: o.no, transport: by, lr })}>{gaps.length ? "Waiting for stock" : `Dispatch and make INV-0${s.invoiceNo + 1}`}</button>
          </div>
        ) : null}
        {o.stage >= 3 ? <p className="pt-note is-ok"><FileText size={19} strokeWidth={1.8} aria-hidden="true" /><span><strong>INV-0{o.invoice}</strong> with {o.transport}, {o.lr}</span></p> : null}
      </div>
    </div>
  );
}

function StockDesk({ s, act }: { s: State; act: (a: Action) => void }) {
  const most = Math.max(...SKUS.map((k) => Math.max(s.stock[k.id].hand, reserved(s, k.id))));
  const low = SKUS.filter((k) => free(s, k.id) < s.stock[k.id].low);
  return (
    <>
      <Figures list={[["Items", SKUS.length], ["Boxes in hand", sum(SKUS.map((k) => s.stock[k.id].hand))], ["Reserved", sum(SKUS.map((k) => reserved(s, k.id)))], ["Running low", low.length]]} />
      <ul className="pt-stock">
        {SKUS.map((k) => {
          const { hand, low: min } = s.stock[k.id];
          const r = reserved(s, k.id);
          const f = free(s, k.id);
          return (
            <li key={k.id}>
              <div><strong>{k.name}</strong><span>{k.id}</span></div>
              <i title={`${hand} in hand, ${r} reserved, reorder below ${min}`}><b style={{ width: `${(Math.max(0, f) / most) * 100}%` }} /><b className="is-held" style={{ width: `${(Math.min(r, hand) / most) * 100}%` }} /><u style={{ left: `${(min / most) * 100}%` }} /></i>
              <p><b>{f < 0 ? `${-f} short` : `${f} free`}</b><span>{r ? `${r} reserved` : "None reserved"}</span></p>
              {f < min ? <button type="button" className="pt-small" onClick={() => act({ type: "stock", sku: k.id, add: 20 })} aria-label={`Add 20 boxes of ${k.name}`}>Add 20</button> : <Tag kind="ok">Enough</Tag>}
            </li>
          );
        })}
      </ul>
      <p className="pt-key"><span>Free to sell</span><span className="is-held">Reserved</span><span className="is-mark">Reorder level</span></p>
    </>
  );
}

function Dealers({ s, act }: { s: State; act: (a: Action) => void }) {
  return (
    <>
      <ul className="pt-dealers">
        {s.accounts.map((a) => (
          <li key={a.id}>
            <div><strong>{a.name}</strong><span>{a.city}, {a.state}</span>{a.overdue ? <Tag kind={a.overdue > 30 ? "bad" : "wait"}>{a.overdue} days overdue</Tag> : <Tag kind="ok">On time</Tag>}</div>
            <Meter used={used(s, a.id)} limit={a.limit} />
            <div className="pt-tiers" role="group" aria-label={`Price tier for ${a.name}`}>{(Object.keys(TIERS) as Tier[]).map((t) => <button key={t} type="button" aria-pressed={a.tier === t} onClick={() => act({ type: "tier", id: a.id as DealerId, tier: t })}>{t}<small>−{TIERS[t]}%</small></button>)}</div>
          </li>
        ))}
      </ul>
      <p className="pt-quiet">Orders already placed keep the price they were placed at.</p>
    </>
  );
}

function Books({ s, act }: { s: State; act: (a: Action) => void }) {
  const wait = s.vouchers.filter((v) => !v.posted);
  const by = (k: string, posted?: boolean) => sum(s.vouchers.filter((v) => v.kind === k && (posted === undefined || v.posted === posted)).map((v) => v.amount));
  return (
    <>
      <Figures list={[["Invoiced", by("Sales"), true], ["Received", by("Receipt"), true], ["Waiting for Tally", wait.length]]} />
      {wait.length ? <div className="pt-note"><p><strong>{wait.length} {wait.length === 1 ? "entry is" : "entries are"} ready.</strong> Parties, tax and amounts are filled in.</p><button type="button" className="pt-main" onClick={() => act({ type: "post" })}>Send to Tally</button></div> : <p className="pt-note is-ok"><strong>Tally is up to date.</strong> New invoices and receipts will wait here.</p>}
      <Table head={["Entry", "Type", "Party", "Amount", "Tally"]} end={[3]} rows={s.vouchers.map((v) => [v.no, v.kind, v.who, inr2(v.amount), <Tag key="t" kind={v.posted ? "ok" : "wait"}>{v.posted ? "Posted" : "Ready"}</Tag>])} />
    </>
  );
}
