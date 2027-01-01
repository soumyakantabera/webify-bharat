"use client";

import { BookCheck, ChartColumn, Check, ClipboardList, MessageCircle, ReceiptText, Users, UtensilsCrossed } from "lucide-react";
import { useReducer, useState } from "react";
import { bill, CATS, customers, dayEntry, dish, DISHES, FREE_FROM, hours, initial, isOpen, lineText, nextStage, OFFER, OFFER_FROM, orderTotal, priceOf, reducer, sold, today, YOU, type Cat, type Line, type Mode, type Order, type Portion, type Spice } from "./logic/restaurant";
import { clock, inr, inr2, sum } from "./logic/shared";
import { Back, Chat, Choice, Desk, Figures, Phone, Sheet, Stage, Stepper, Switch, Table, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

function Mark({ veg }: { veg: boolean }) {
  const c = veg ? "#1B7A3D" : "#8A3B1E";
  return <svg className="pt-veg" width="15" height="15" viewBox="0 0 14 14" fill="none" role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"}><path d="M1 1H13V13H1Z" stroke={c} strokeWidth="1.5" />{veg ? <circle cx="7" cy="7" r="3" fill={c} /> : <path d="M7 3.5L10.5 10H3.5Z" fill={c} />}</svg>;
}

const same = (a: Line, b: Line) => a.dish === b.dish && a.portion === b.portion && a.spice === b.spice && a.note === b.note;
const START: Line[] = [{ dish: "veg-thali", portion: "Full", spice: null, note: "", qty: 1 }, { dish: "doi", portion: "Full", spice: null, note: "", qty: 2 }];
type PhoneTab = "menu" | "orders" | "messages";
type DeskTab = "orders" | "menu" | "customers" | "today" | "close";

export function Restaurant() {
  const [s, act] = useReducer(reducer, initial);
  const [cart, setCart] = useState(START);
  const [tab, setTab] = useState<PhoneTab>("menu");
  const [screen, setScreen] = useState<"list" | "cart">("list");
  const [cat, setCat] = useState<Cat | "All">("All");
  const [pick, setPick] = useState<Line | null>(null);
  const [mode, setMode] = useState<Mode>("Delivery");
  const [pay, setPay] = useState<"UPI" | "Cash">("UPI");
  const [asking, setAsking] = useState(false);
  const [desk, setDesk] = useState<DeskTab>("orders");
  const [who, setWho] = useState(YOU);

  const mine = s.orders.filter((o) => o.who === YOU && o.source === "Direct");
  const lines = cart.filter((l) => l.qty && !s.soldOut.includes(l.dish));
  const count = sum(lines.map((l) => l.qty));
  const offer = s.offers.includes(YOU);
  const b = bill(lines, mode, offer ? OFFER : 0);
  const gone = cart.filter((l) => l.qty && s.soldOut.includes(l.dish));

  const set = (line: Line, qty: number) => setCart((c) => (c.some((l) => same(l, line)) ? c.map((l) => (same(l, line) ? { ...l, qty } : l)) : [...c, { ...line, qty }]).filter((l) => l.qty > 0));
  const inCart = (id: string) => sum(cart.filter((l) => l.dish === id).map((l) => l.qty));
  const place = () => { act({ type: "place", lines, mode, pay }); setCart([]); setAsking(false); setScreen("list"); setTab("orders"); setDesk("orders"); };
  const again = (o: Order) => { setCart(o.lines); setScreen("cart"); setTab("menu"); };

  const steps: [string, boolean][] = [
    ["Place an order on the phone", mine.length > 0],
    ["Accept it in the kitchen", mine.some((o) => o.stage !== "new")],
    ["Mark a dish sold out", s.soldOut.join() !== initial.soldOut.join()],
    ["Close the day", s.closed],
  ];

  return (
    <Stage
      brand="brick"
      owner="Restaurant's screen"
      steps={steps}
      notice={s.notice}
      onReset={() => { act({ type: "reset" }); setCart(START); setTab("menu"); setScreen("list"); setCat("All"); setPick(null); setAsking(false); setDesk("orders"); setWho(YOU); }}
      phone={
        <Phone
          time={clock(s.now)}
          tabs={[{ id: "menu", label: "Menu", icon: UtensilsCrossed, count: count || undefined }, { id: "orders", label: "My orders", icon: ReceiptText, count: mine.filter(isOpen).length || undefined }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab}
          onTab={(t) => { setTab(t); setScreen("list"); }}
          notice={s.notice}
          foot={tab === "menu" && count ? (screen === "list" ? <button type="button" className="pt-go" onClick={() => setScreen("cart")}><span>{count} {count === 1 ? "item" : "items"}</span><b>See your order</b><span>{inr(b.items)}</span></button> : <button type="button" className="pt-go" disabled={s.closed} onClick={() => (pay === "UPI" ? setAsking(true) : place())}><b>{s.closed ? "Closed for today" : pay === "UPI" ? `Pay ${inr(b.total)} by UPI` : `Order, pay ${inr(b.total)} in cash`}</b></button>) : null}
          sheet={
            pick ? <Options line={pick} onClose={() => setPick(null)} onAdd={(l) => { set(l, (cart.find((c) => same(c, l))?.qty ?? 0) + l.qty); setPick(null); }} />
            : asking ? <Upi to="Annapurna Rasoi" amount={b.total} onClose={() => setAsking(false)} onDone={place} />
            : null
          }
        >
          {tab === "messages" ? <Chat from="Annapurna Rasoi" list={s.messages} empty="Place an order and the updates arrive here." />
          : tab === "orders" ? <MyOrders list={mine} onAgain={again} onMenu={() => setTab("menu")} />
          : screen === "cart" ? (
            <div className="pt-page">
              <Back to="Menu" onClick={() => setScreen("list")} />
              <h4>Your order</h4>
              {gone.length ? <p className="pt-warn">{gone.map((l) => dish(l.dish).name).join(" and ")} just sold out, so {gone.length === 1 ? "it is" : "they are"} left out.</p> : null}
              {lines.length ? (
                <>
                  <ul className="pt-lines">{lines.map((l, i) => <li key={i}><div><strong><Mark veg={dish(l.dish).veg} />{l.portion === "Half" ? "Half " : ""}{l.portion === "Half" ? dish(l.dish).name.toLowerCase() : dish(l.dish).name}</strong><span>{[l.spice, l.note].filter(Boolean).join(", ") || inr(priceOf(l))}</span></div><Stepper name={dish(l.dish).name} qty={l.qty} onChange={(n) => set(l, n)} /><b>{inr(priceOf(l) * l.qty)}</b></li>)}</ul>
                  <Choice label="Delivery or pickup" value={mode} onChange={setMode} options={[["Delivery", "Delivery", "Sector 2, about 40 min"], ["Pickup", "Pickup", "Ready in about 25 min"]]} />
                  <dl className="pt-bill">
                    <dt>Food</dt><dd>{inr(b.items)}</dd>
                    {b.off ? <><dt>Regular&apos;s offer</dt><dd>−{inr(b.off)}</dd></> : null}
                    {mode === "Delivery" ? <><dt>Delivery{b.delivery ? <small>Free from {inr(FREE_FROM)}</small> : null}</dt><dd>{b.delivery ? inr(b.delivery) : "Free"}</dd></> : null}
                    <dt className="is-total">To pay<small>Includes GST {inr2(b.gst)}</small></dt><dd className="is-total">{inr(b.total)}</dd>
                  </dl>
                  {offer && !b.off ? <p className="pt-quiet">Add {inr(OFFER_FROM - b.items)} more to use your {inr(OFFER)} offer.</p> : null}
                  <Choice label="How to pay" value={pay} onChange={setPay} options={[["UPI", "UPI", "Pay now"], ["Cash", "Cash", mode === "Delivery" ? "Pay the rider" : "Pay at the counter"]]} />
                </>
              ) : <p className="pt-empty">Nothing here yet. Add something from the menu.</p>}
            </div>
          ) : (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Annapurna Rasoi" size={50} /><h4>Annapurna Rasoi</h4><p>{s.closed ? "Closed for today. Opens at 12 tomorrow." : "Salt Lake, Kolkata. Open until 11 pm."}</p></header>
              {offer ? <p className="pt-offer"><strong>{inr(OFFER)} off for you</strong>On an order of {inr(OFFER_FROM)} or more</p> : null}
              <div className="pt-chips" role="group" aria-label="Menu section">{(["All", ...CATS] as const).map((c) => <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
              {CATS.filter((c) => cat === "All" || c === cat).map((c) => (
                <section key={c} aria-label={c}>
                  <h5>{c}</h5>
                  <ul className="pt-menu">
                    {DISHES.filter((d) => d.cat === c).map((d) => {
                      const out = s.soldOut.includes(d.id);
                      const plain: Line = { dish: d.id, portion: "Full", spice: null, note: "", qty: 1 };
                      return (
                        <li key={d.id} className={out ? "is-out" : undefined}>
                          <div><strong><Mark veg={d.veg} />{d.name}</strong><span>{d.note}</span><b>{d.half ? `${inr(d.half)} half, ${inr(d.price)} full` : inr(d.price)}</b></div>
                          {out ? <em>Sold out</em> : d.half ? <button type="button" className="pt-add" onClick={() => setPick({ ...plain, spice: "Medium" })}>{inCart(d.id) ? `${inCart(d.id)} added` : "Choose"}</button> : inCart(d.id) ? <Stepper name={d.name} qty={inCart(d.id)} onChange={(n) => set(plain, n)} /> : <button type="button" className="pt-add" aria-label={`Add ${d.name}`} onClick={() => set(plain, 1)}>Add</button>}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Annapurna Rasoi"
          role="owner's screen"
          nav={[{ id: "orders", label: "Orders", icon: ClipboardList, count: s.orders.filter((o) => o.stage === "new").length || undefined }, { id: "menu", label: "Menu", icon: UtensilsCrossed }, { id: "customers", label: "Customers", icon: Users }, { id: "today", label: "Today", icon: ChartColumn }, { id: "close", label: "Day close", icon: BookCheck }]}
          at={desk}
          onNav={setDesk}
          notice={s.notice}
          title={{ orders: "Kitchen orders", menu: "Menu", customers: "Customers", today: "Today so far", close: "Close the day" }[desk]}
          sub={{ orders: `Tuesday 5 January, ${clock(s.now)}`, menu: "Switch a dish off and it leaves the phone menu at once", customers: "Everyone who ordered direct, kept by you", today: "Direct, counter and delivery app orders together", close: "One entry for the books, checked before it goes to Tally" }[desk]}
        >
          {desk === "orders" ? <Board orders={s.orders} now={s.now} onNext={(no) => act({ type: "advance", no })} onRefuse={(no) => act({ type: "refuse", no })} />
          : desk === "menu" ? <MenuDesk soldOut={s.soldOut} n={sold(s)} onSwitch={(d) => act({ type: "stock", dish: d })} />
          : desk === "customers" ? <People list={customers(s)} who={who} onWho={setWho} sent={s.offers} onOffer={(w) => act({ type: "offer", who: w })} />
          : desk === "today" ? <Today t={today(s)} h={hours(s)} n={sold(s)} />
          : <Close open={s.orders.filter(isOpen)} entry={dayEntry(s)} closed={s.closed} onFinish={() => act({ type: "finish-all" })} onClose={() => act({ type: "close" })} />}
        </Desk>
      }
    />
  );
}

function Options({ line, onClose, onAdd }: { line: Line; onClose: () => void; onAdd: (l: Line) => void }) {
  const d = dish(line.dish);
  const [portion, setPortion] = useState<Portion>("Full");
  const [spice, setSpice] = useState<Spice>("Medium");
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);
  const l: Line = { dish: d.id, portion, spice, note: note.trim(), qty };
  return (
    <Sheet title={d.name} onClose={onClose}>
      <p className="pt-quiet">{d.note}</p>
      <Choice label="Portion" value={portion} onChange={setPortion} options={[["Half", "Half", inr(d.half!)], ["Full", "Full", inr(d.price)]]} />
      <Choice label="How spicy" value={spice} onChange={setSpice} options={[["Mild", "Mild"], ["Medium", "Medium"], ["Hot", "Hot"]]} />
      <label className="pt-field">Note for the kitchen<input value={note} maxLength={60} placeholder="Less oil, no coriander" onChange={(e) => setNote(e.target.value)} /></label>
      <div className="pt-sheet-go"><Stepper name={d.name} qty={qty} min={1} onChange={(n) => setQty(Math.max(1, n))} /><button type="button" className="pt-go" onClick={() => onAdd(l)}><b>Add {inr(priceOf(l) * qty)}</b></button></div>
    </Sheet>
  );
}

const TRAIL: [Order["stage"], string][] = [["new", "Order placed"], ["cooking", "Accepted, cooking"], ["ready", "Packed"], ["out", "On the way"], ["done", "Delivered"]];
function MyOrders({ list, onAgain, onMenu }: { list: Order[]; onAgain: (o: Order) => void; onMenu: () => void }) {
  return (
    <div className="pt-page">
      <h4>My orders</h4>
      {list.length ? list.map((o) => {
        const trail = o.mode === "Pickup" ? TRAIL.filter(([k]) => k !== "out").map(([k, t]): [Order["stage"], string] => [k, k === "ready" ? "Packed, come and collect" : k === "done" ? "Collected" : t]) : TRAIL;
        const at = trail.findIndex(([k]) => k === o.stage);
        return (
          <article key={o.no} className="pt-mine">
            <header><strong>Order {o.no}</strong><b>{inr(orderTotal(o))}</b></header>
            <p>{o.lines.map(lineText).join(", ")}</p>
            {o.stage === "refused" ? <p className="pt-warn">The kitchen could not take this order. {o.pay === "UPI" ? "Your money is on its way back." : "Nothing to pay."}</p> : (
              <ol className="pt-trail">{trail.map(([k, t], i) => <li key={k} className={i < at ? "is-done" : i === at ? "is-at" : undefined}><i aria-hidden="true">{i <= at ? <Check size={14} strokeWidth={3} /> : null}</i>{t}{i === at && o.due && o.stage === "cooking" ? <small>Ready by about {clock(o.due)}</small> : null}</li>)}</ol>
            )}
            {o.stage === "done" || o.stage === "refused" ? <button type="button" className="pt-second" onClick={() => onAgain(o)}>Order this again</button> : null}
          </article>
        );
      }) : <p className="pt-empty">No orders yet.<button type="button" className="pt-second" onClick={onMenu}>Open the menu</button></p>}
    </div>
  );
}

const COLS: [Order["stage"], string, string][] = [["new", "New", "Accept"], ["cooking", "Cooking", "Mark packed"], ["ready", "Packed", "Hand to rider"], ["out", "On the way", "Delivered"]];
function Board({ orders, now, onNext, onRefuse }: { orders: Order[]; now: number; onNext: (no: number) => void; onRefuse: (no: number) => void }) {
  const [src, setSrc] = useState<"All" | Order["source"]>("All");
  const list = orders.filter((o) => src === "All" || o.source === src);
  const done = list.filter((o) => o.stage === "done" || o.stage === "refused");
  return (
    <>
      <div className="pt-chips" role="group" aria-label="Where orders came from">{(["All", "Direct", "Counter", "Delivery app"] as const).map((x) => <button key={x} type="button" aria-pressed={x === src} onClick={() => setSrc(x)}>{x}</button>)}</div>
      <div className="pt-board">
        {COLS.map(([k, name, verb]) => {
          const here = list.filter((o) => o.stage === k);
          return (
            <section key={k} aria-label={name}>
              <h4>{name}<span>{here.length}</span></h4>
              <ul>
                {here.map((o) => (
                  <li key={o.no} className={o.who === YOU ? "is-yours" : undefined}>
                    <p><strong>{o.no}</strong><span>{Math.max(0, now - o.at)} min</span></p>
                    <p>{o.who}</p>
                    <ul>{o.lines.map((l, i) => <li key={i}>{lineText(l)}{l.spice && l.spice !== "Medium" ? `, ${l.spice.toLowerCase()}` : ""}{l.note ? <small>{l.note}</small> : null}</li>)}</ul>
                    <p className="pt-amt"><b>{inr(orderTotal(o))}</b><Tag kind={o.paid ? "ok" : "wait"}>{o.pay === "App" ? "App" : o.paid ? "UPI paid" : "Cash due"}</Tag></p>
                    <button type="button" onClick={() => onNext(o.no)}>{o.mode === "Pickup" && k === "ready" ? "Collected" : verb}</button>
                    {k === "new" ? <button type="button" className="is-plain" onClick={() => onRefuse(o.no)}>Can&apos;t make it</button> : null}
                  </li>
                ))}
              </ul>
              {here.length ? null : <p className="pt-none">{k === "new" ? "Nothing waiting" : "None"}</p>}
            </section>
          );
        })}
      </div>
      <h4 className="pt-h">Finished today</h4>
      <Table head={["Order", "Customer", "Items", "Amount", "Paid by"]} rows={done.map((o) => [String(o.no), o.who, o.lines.map(lineText).join(", "), inr(orderTotal(o)), o.stage === "refused" ? <Tag key="r" kind="bad">Declined</Tag> : o.pay === "App" ? "Delivery app" : o.pay])} />
    </>
  );
}

function MenuDesk({ soldOut, n, onSwitch }: { soldOut: string[]; n: Record<string, number>; onSwitch: (id: string) => void }) {
  return <Table head={["Dish", "Section", "Price", "Sold today", "On the menu"]} end={[2, 3]} rows={DISHES.map((d) => [<span key="n" className="pt-dish"><Mark veg={d.veg} />{d.name}</span>, d.cat, d.half ? `${inr(d.half)} / ${inr(d.price)}` : inr(d.price), n[d.id] ?? 0, <span key="s" className="pt-onoff"><Switch on={!soldOut.includes(d.id)} label={`${d.name} on the menu`} onChange={() => onSwitch(d.id)} />{soldOut.includes(d.id) ? "Sold out" : "Yes"}</span>])} />;
}

function People({ list, who, onWho, sent, onOffer }: { list: ReturnType<typeof customers>; who: string; onWho: (w: string) => void; sent: string[]; onOffer: (w: string) => void }) {
  const c = list.find((x) => x.name === who) ?? list[0];
  const asked = sent.includes(c.name);
  return (
    <div className="pt-split">
      <ul className="pt-people">{list.map((x) => <li key={x.name}><button type="button" aria-pressed={x.name === c.name} onClick={() => onWho(x.name)}><strong>{x.name}</strong><span>{x.orders} orders, last {x.last.toLowerCase() === "today" ? "today" : x.last}</span><b>{inr(x.total)}</b></button></li>)}</ul>
      <div className="pt-card">
        <h4>{c.name}</h4>
        <p className="pt-quiet">{c.phone}, {c.area}</p>
        <Figures list={[["Orders", c.orders], ["Spent", c.total, true], ["Each time", Math.round(c.total / c.orders), true]]} />
        {c.today.length ? <><h5>Today</h5><ul className="pt-plain">{c.today.map((o) => <li key={o.no}><span>{o.lines.map(lineText).join(", ")}</span><b>{inr(orderTotal(o))}</b></li>)}</ul></> : null}
        <button type="button" className="pt-main" disabled={asked} onClick={() => onOffer(c.name)}>{asked ? "Offer sent on WhatsApp" : `Send ${inr(OFFER)} off the next order`}</button>
      </div>
    </div>
  );
}

function Today({ t, h, n }: { t: ReturnType<typeof today>; h: ReturnType<typeof hours>; n: Record<string, number> }) {
  const top = Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const most = Math.max(1, ...h.map((x) => x.own + x.app));
  return (
    <>
      <Figures list={[["Orders", t.orders], ["Sales", t.sales, true], ["Direct from you", t.direct + t.counter, true], ["Through apps", t.app, true]]} />
      <div className="pt-two">
        <figure>
          <figcaption>Orders by hour</figcaption>
          <ul className="pt-bars" aria-label="Orders by hour">{h.map((x) => <li key={x.hour} title={`${x.hour} pm: ${x.own} direct or counter, ${x.app} through an app`}><small>{x.own + x.app || ""}</small>{x.app ? <i className="is-app" style={{ height: `${(x.app / most) * 130}px` }} /> : null}{x.own ? <i style={{ height: `${(x.own / most) * 130}px` }} /> : null}<span>{x.hour}</span></li>)}</ul>
          <p className="pt-key"><span>Direct and counter</span><span className="is-app">Delivery app</span></p>
        </figure>
        <figure>
          <figcaption>Most ordered</figcaption>
          <ul className="pt-rank">{top.map(([id, q]) => <li key={id}><span>{dish(id).name}</span><i><b style={{ width: `${(q / top[0][1]) * 100}%` }} /></i><em>{q}</em></li>)}</ul>
        </figure>
      </div>
      <h4 className="pt-h">How it was paid</h4>
      <Table head={["Way", "Amount", "Where it is"]} end={[1]} rows={[["UPI", inr(t.upi), "Your bank account"], ["Cash", inr(t.cash), "The drawer"], ["Cash still to come", inr(t.cashDue), "With the rider or the customer"], ["Delivery app", inr(t.app), "Paid to you later by the app"]]} />
    </>
  );
}

function Close({ open, entry, closed, onFinish, onClose }: { open: Order[]; entry: ReturnType<typeof dayEntry>; closed: boolean; onFinish: () => void; onClose: () => void }) {
  const total = (l: [string, number][]) => sum(l.map(([, v]) => v));
  return (
    <>
      {open.length ? <div className="pt-note"><p><strong>{open.length} {open.length === 1 ? "order is" : "orders are"} still open.</strong> Finish {open.length === 1 ? "it" : "them"} before closing: {open.map((o) => o.no).join(", ")}.</p><button type="button" className="pt-main" onClick={onFinish}>Finish them all</button></div> : closed ? <p className="pt-note is-ok"><strong>Closed and sent to Tally.</strong> The phone menu now says closed until tomorrow.</p> : <div className="pt-note"><p><strong>Everything is delivered.</strong> Count the cash: it should be {inr(entry.debit[1][1])}.</p><button type="button" className="pt-main" onClick={onClose}>Cash matches, close the day</button></div>}
      <div className="pt-two is-books">
        {([["Money in", entry.debit], ["What it was for", entry.credit]] as const).map(([name, list]) => (
          <figure key={name}><figcaption>{name}</figcaption><ul className="pt-plain">{list.map(([k, v]) => <li key={k}><span>{k}</span><b>{inr2(v)}</b></li>)}<li className="is-total"><span>Total</span><b>{inr2(total(list))}</b></li></ul></figure>
        ))}
      </div>
    </>
  );
}
