"use client";

import { Check, IndianRupee, MessageCircle, Package, PackageOpen, ReceiptText, Search, ShoppingBasket, Users } from "lucide-react";
import { useReducer, useState } from "react";
import { basketTotal, DUE, gap, given, GROUPS, gst, initial, isDue, item, ITEMS, LAST, lineTotal, onAccount, orderTotal, owes, ready, reducer, STAGES, toBuy, YOU, type Basket, type Group, type Order, type State } from "./logic/kirana";
import { clock, inr, inr2, sum } from "./logic/shared";
import { Back, Chat, Choice, Desk, Face, Figures, Phone, Stage, Stepper, Table, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

type PhoneTab = "list" | "orders" | "messages";
type DeskTab = "orders" | "regulars" | "accounts" | "stock" | "gst";
const SLOTS: [string, string, string][] = [["Today, 6 to 9 pm", "Today", "6 to 9 pm"], ["Tomorrow, 8 to 11 am", "Tomorrow", "8 to 11 am"]];

export function Kirana() {
  const [s, act] = useReducer(reducer, initial);
  const [tab, setTab] = useState<PhoneTab>("list");
  const [desk, setDesk] = useState<DeskTab>("orders");
  const [step, setStep] = useState<"basket" | "add" | "check">("basket");
  const [basket, setBasket] = useState<Basket>(LAST);
  const [find, setFind] = useState("");
  const [group, setGroup] = useState<Group | "All">("All");
  const [slot, setSlot] = useState(SLOTS[0][0]);
  const [pay, setPay] = useState<Order["pay"]>("UPI");
  const [asking, setAsking] = useState(false);

  const mine = s.orders.filter((o) => o.who === YOU);
  const total = basketTotal(basket);
  const room = onAccount(s, YOU, total);
  const me = owes(s, YOU);
  const put = (id: string, q: number) => { const b = { ...basket, [id]: q }; if (!q) delete b[id]; setBasket(b); };
  const place = () => { act({ type: "order", basket, slot, pay }); setAsking(false); setBasket({}); setStep("basket"); setTab("orders"); setDesk("orders"); };
  const seen = ITEMS.filter((i) => (group === "All" || i.group === group) && i.name.toLowerCase().includes(find.trim().toLowerCase()));

  const steps: [string, boolean][] = [
    ["Repeat last month's order", mine.length > 0],
    ["Offer a substitute while packing", s.orders.some((o) => o.lines.some((l) => l.ask))],
    ["Remind a regular", s.reminded.length > 0],
    ["Take an account payment", s.taken > 0],
  ];

  return (
    <Stage
      brand="steel" owner="Shop's screen" steps={steps} notice={s.notice}
      onReset={() => { act({ type: "reset" }); setTab("list"); setDesk("orders"); setStep("basket"); setBasket(LAST); setFind(""); setGroup("All"); setPay("UPI"); setSlot(SLOTS[0][0]); setAsking(false); }}
      phone={
        <Phone
          time={clock(s.now)}
          tabs={[{ id: "list", label: "My list", icon: ShoppingBasket }, { id: "orders", label: "My orders", icon: ReceiptText, count: mine.filter((o) => o.lines.some((l) => l.ask === "asked")).length || undefined }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab} onTab={(t) => { setTab(t); setStep("basket"); }} notice={s.notice}
          foot={tab !== "list" ? null
            : step === "add" ? <button type="button" className="pt-go" onClick={() => setStep("basket")}><b>Back to my list</b><span>{inr(total)}</span></button>
            : step === "basket" ? <button type="button" className="pt-go" disabled={!total} onClick={() => setStep("check")}><b>{total ? "Choose delivery" : "Your list is empty"}</b>{total ? <span>{inr(total)}</span> : null}</button>
            : <button type="button" className="pt-go" disabled={pay === "Account" && !room} onClick={() => (pay === "UPI" ? setAsking(true) : place())}><b>{pay === "UPI" ? `Pay ${inr(total)}` : room ? `Put ${inr(total)} on my account` : "Over your account limit"}</b></button>}
          sheet={asking ? <Upi to="Sharma Kirana" amount={total} onClose={() => setAsking(false)} onDone={place} /> : null}
        >
          {tab === "messages" ? <Chat from="Sharma Kirana" list={s.messages} empty="Order something and the updates arrive here." />
          : tab === "orders" ? <Mine list={mine} onAnswer={(o, i, yes) => act({ type: "answer", order: o, item: i, yes })} onShop={() => setTab("list")} />
          : step === "check" ? (
            <div className="pt-page">
              <Back to="My list" onClick={() => setStep("basket")} />
              <h4>Delivery and payment</h4>
              <Choice label="Delivery" value={slot} onChange={setSlot} options={SLOTS} />
              <Choice label="How to pay" value={pay} onChange={setPay} options={[["UPI", "UPI now", "Paid to the shop"], ["Account", "Monthly account", `${inr(me.limit - me.owed)} left`]]} />
              {pay === "Account" && !room ? <p className="pt-warn">This order would take your account past its limit of {inr(me.limit)}. Pay by UPI, or take something off the list.</p> : null}
              <dl className="pt-bill"><dt>{Object.keys(basket).length} items</dt><dd>{inr(total)}</dd><dt>Delivery</dt><dd>Free</dd><dt className="is-total">To pay</dt><dd className="is-total">{inr(total)}</dd></dl>
              <p className="pt-quiet">If something is finished, the shop asks before it changes anything.</p>
            </div>
          ) : step === "add" ? (
            <div className="pt-page">
              <Back to="My list" onClick={() => setStep("basket")} />
              <label className="pt-find"><Search size={19} strokeWidth={2} aria-hidden="true" /><span className="sr-only">Search the shop</span><input type="search" value={find} placeholder="Search dal, oil, soap" onChange={(e) => setFind(e.target.value)} /></label>
              <div className="pt-chips" style={{ marginTop: 10 }} role="group" aria-label="Shelf">{(["All", ...GROUPS] as const).map((g) => <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}</div>
              <ul className="pt-menu">{seen.map((i) => <li key={i.id} className={s.stock[i.id] ? undefined : "is-out"}><div><strong>{i.name}</strong><span>{i.size}</span><b>{inr(i.price)}</b></div>{s.stock[i.id] === 0 ? <em>Finished today</em> : basket[i.id] ? <Stepper name={i.name} qty={basket[i.id]} max={Math.min(9, s.stock[i.id])} onChange={(q) => put(i.id, q)} /> : <button type="button" className="pt-add" onClick={() => put(i.id, 1)} aria-label={`Add ${i.name}`}>Add</button>}</li>)}</ul>
              {seen.length ? null : <p className="pt-empty">Nothing with that name. Try a shorter word.</p>}
            </div>
          ) : (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Sharma Kirana" size={50} /><h4>Sharma Kirana</h4><p>Jaipur. Welcome back, Meena.</p></header>
              <h5>{mine.length ? "New list" : "Same as last month"}</h5>
              <ul className="pt-lines">{Object.entries(basket).map(([id, q]) => <li key={id}><div><strong>{item(id).name}</strong><span>{item(id).size}, {inr(item(id).price)}</span></div><Stepper name={item(id).name} qty={q} max={Math.min(9, s.stock[id])} onChange={(n) => put(id, n)} /><b>{inr(item(id).price * q)}</b></li>)}</ul>
              {total ? null : <p className="pt-empty">Nothing on the list yet.<button type="button" className="pt-second" onClick={() => setBasket(Object.fromEntries(Object.entries(LAST).filter(([id, q]) => s.stock[id] >= q)))}>Use last month&apos;s list</button></p>}
              <button type="button" className="pt-second" style={{ width: "100%", marginTop: 14 }} onClick={() => setStep("add")}>Add something else</button>
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Sharma Kirana" role="shop's screen" at={desk} onNav={setDesk} notice={s.notice}
          nav={[{ id: "orders", label: "Orders", icon: PackageOpen, count: s.orders.filter((o) => !o.stage).length || undefined }, { id: "regulars", label: "Regulars", icon: Users }, { id: "accounts", label: "Accounts", icon: IndianRupee }, { id: "stock", label: "Stock", icon: Package, count: toBuy(s).length || undefined }, { id: "gst", label: "GST", icon: ReceiptText }]}
          title={{ orders: "Orders", regulars: "Regulars", accounts: "Monthly accounts", stock: "Stock", gst: "GST this month" }[desk]}
          sub={{ orders: "Tick each item as it goes in the bag", regulars: `Due means ${DUE} days since the last order`, accounts: "What each family owes, and their limit", stock: "On hand, and what to buy from whom", gst: "Sales by tax rate, ready for your accountant" }[desk]}
        >
          {desk === "orders" ? <Orders s={s} onPack={(o, i) => act({ type: "pack", order: o, item: i })} onMissing={(o, i) => act({ type: "missing", order: o, item: i })} onForward={(o) => act({ type: "forward", order: o })} />
          : desk === "regulars" ? <Regulars s={s} onRemind={(w) => act({ type: "remind", who: w })} />
          : desk === "accounts" ? <Accounts s={s} onTake={(w, n) => act({ type: "take", who: w, amount: n })} />
          : desk === "stock" ? <Stock s={s} onBuy={(i) => act({ type: "restock", item: i })} />
          : <Gst s={s} />}
        </Desk>
      }
    />
  );
}

function Mine({ list, onAnswer, onShop }: { list: Order[]; onAnswer: (o: number, item: string, yes: boolean) => void; onShop: () => void }) {
  return (
    <div className="pt-page">
      <h4>My orders</h4>
      {list.length ? list.map((o) => (
        <article key={o.id} className="pt-mine">
          <header><strong>Order {o.id}</strong><b>{inr(orderTotal(o))}</b></header>
          <p>{o.slot}. {o.pay === "UPI" ? "Paid by UPI" : "On your account"}</p>
          {o.lines.filter((l) => l.ask === "asked").map((l) => { const sub = item(item(l.id).sub!); return <div key={l.id} className="pt-offer" style={{ marginTop: 12 }}><strong>{item(l.id).name} is finished</strong>{sub.name}, {sub.size} at {inr(sub.price)} instead of {inr(item(l.id).price)}?<div className="pt-pairs"><button type="button" className="pt-second" onClick={() => onAnswer(o.id, l.id, true)}>Yes, send it</button><button type="button" className="pt-second" onClick={() => onAnswer(o.id, l.id, false)}>Leave it out</button></div></div>; })}
          <ol className="pt-trail">{STAGES.map((t, i) => <li key={t} className={i < o.stage || o.stage === 3 ? "is-done" : i === o.stage ? "is-at" : undefined}><i aria-hidden="true">{i <= o.stage ? <Check size={14} strokeWidth={3} /> : null}</i>{["Shop is packing", "Packed", "On the way", "Delivered"][i]}</li>)}</ol>
          <ul className="pt-plain">{o.lines.map((l) => <li key={l.id}><span>{l.qty} {given(l).name}{l.ask === "no" ? <small>Left out</small> : l.ask === "yes" ? <small>Instead of {item(l.id).name.toLowerCase()}</small> : null}</span><b>{inr(lineTotal(l))}</b></li>)}</ul>
          {gap(o) ? <p>{gap(o) < 0 ? `${inr(-gap(o))} comes back to you by UPI.` : `${inr(gap(o))} more to pay at the door.`}</p> : null}
        </article>
      )) : <p className="pt-empty">No orders yet.<button type="button" className="pt-second" onClick={onShop}>Open my list</button></p>}
    </div>
  );
}

const ACT = ["", "Send it out", "Delivered", ""];
function Orders({ s, onPack, onMissing, onForward }: { s: State; onPack: (o: number, i: string) => void; onMissing: (o: number, i: string) => void; onForward: (o: number) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const packing = s.orders.filter((o) => !o.stage);
  const open = packing.find((o) => o.id === pick) ?? packing[0];
  const rest = s.orders.filter((o) => o.stage);
  return (
    <>
      <div className="pt-split is-pack">
        <ul className="pt-people">{packing.length ? packing.map((o) => <li key={o.id}><button type="button" aria-pressed={o.id === open?.id} onClick={() => setPick(o.id)}><strong>{o.who}</strong><b>{inr(orderTotal(o))}</b><span>{o.id}, {o.lines.filter((l) => l.packed || l.ask === "no").length} of {o.lines.length} in the bag</span></button></li>) : <li className="pt-quiet">Nothing to pack.</li>}</ul>
        {open ? (
          <div className="pt-card">
            <h4>Pack order {open.id}</h4>
            <p className="pt-quiet">{open.slot}, {open.pay === "UPI" ? "paid by UPI" : "on account"}</p>
            <ul className="pt-pack">{open.lines.map((l) => {
              const sub = item(l.id).sub;
              const can = sub && s.stock[sub] >= l.qty;
              return (
                <li key={l.id}>
                  {l.ask === "no" ? <p><strong>{item(l.id).name}</strong><Tag kind="bad">Left out</Tag></p>
                  : l.ask === "asked" ? <p><strong>{item(l.id).name}</strong><Tag kind="wait">Asked Meena</Tag></p>
                  : <button type="button" role="checkbox" aria-checked={l.packed} onClick={() => onPackOrSub(l.id)}><i aria-hidden="true">{l.packed ? <Check size={17} strokeWidth={3} /> : null}</i><span>{l.qty} × {given(l).name}<small>{given(l).size}{l.ask === "yes" ? `, instead of ${item(l.id).name.toLowerCase()}` : ""}</small></span></button>}
                  {!l.ask && !l.packed && can ? <button type="button" className="pt-plainbtn" onClick={() => onMissing(open.id, l.id)}>Finished<span className="sr-only">: {item(l.id).name}. Ask about a substitute</span></button> : null}
                </li>
              );
              function onPackOrSub(id: string) { onPack(open!.id, id); }
            })}</ul>
            <button type="button" className="pt-main" disabled={!ready(open)} onClick={() => onForward(open.id)}>{ready(open) ? "Close the bag" : open.lines.some((l) => l.ask === "asked") ? "Waiting for an answer" : "Tick every item first"}</button>
          </div>
        ) : <p className="pt-empty">Every bag is closed.</p>}
      </div>
      <h4 className="pt-h">Packed and after</h4>
      <Table head={["Order", "For", "Delivery", "Total", "Stage", ""]} end={[3]} rows={rest.map((o) => [String(o.id), o.who, o.slot, inr(orderTotal(o)), <Tag key="t" kind={o.stage === 3 ? "ok" : "wait"}>{STAGES[o.stage]}</Tag>, ACT[o.stage] ? <button key="b" type="button" className="pt-second" onClick={() => onForward(o.id)}>{ACT[o.stage]}<span className="sr-only"> order {o.id}</span></button> : ""])} />
    </>
  );
}

function Regulars({ s, onRemind }: { s: State; onRemind: (w: string) => void }) {
  const list = [...s.regulars].sort((a, b) => b.days[0] - a.days[0]);
  return (
    <>
      <Figures tones={["steel", "ochre", "teal"]} list={[["Regulars", list.length], ["Due now", list.filter(isDue).length], ["Reminded today", s.reminded.length]]} />
      <ul className="pt-regs">{list.map((r) => (
        <li key={r.name}>
          <p className="pt-who"><Face name={r.name} /><strong>{r.name}</strong><span>{r.days[0] ? `${r.days[0]} days ago` : "Ordered today"}</span></p>
          <div className="pt-time-line" role="img" aria-label={`Orders ${r.days.map((d) => `${d} days ago`).join(", ")}`}>{r.days.map((d, i) => <i key={i} style={{ left: `${100 - (Math.min(d, 96) / 96) * 100}%` }} />)}</div>
          {isDue(r) ? <button type="button" className="pt-second" disabled={s.reminded.includes(r.name)} onClick={() => onRemind(r.name)}>{s.reminded.includes(r.name) ? "Sent" : "Remind"}<span className="sr-only"> {r.name}</span></button> : <Tag kind="ok">Not due</Tag>}
        </li>
      ))}</ul>
      <p className="pt-key"><span>One order. The right edge is today, the left edge is three months ago.</span></p>
    </>
  );
}

function Accounts({ s, onTake }: { s: State; onTake: (w: string, n: number) => void }) {
  return (
    <>
      <Figures tones={["steel", "brick", "teal"]} list={[["Owed to the shop", sum(s.families.map((f) => f.owed)), true], ["Late", s.families.filter((f) => f.late).length], ["Received today", s.taken, true]]} />
      <ul className="pt-dealers">{s.families.map((f) => (
        <li key={f.name}>
          <div className="pt-who"><Face name={f.name} /><strong>{f.name}</strong>{f.owed ? <Tag kind={f.late ? "bad" : "plain"}>{f.late ? `Late since ${f.due}` : `Due ${f.due}`}</Tag> : <Tag kind="ok">All paid</Tag>}</div>
          <div className="pt-meter"><p><span>{inr(f.owed)} used</span><span>Limit {inr(f.limit)}</span></p><i><b className={f.owed / f.limit > 0.85 ? "is-high" : undefined} style={{ width: `${(f.owed / f.limit) * 100}%` }} /></i></div>
          <div className="pt-pairs" style={{ marginTop: 0 }}><button type="button" className="pt-second" disabled={!f.owed} onClick={() => onTake(f.name, 1000)}>Take {inr(Math.min(1000, f.owed))}<span className="sr-only"> from {f.name}</span></button><button type="button" className="pt-second" disabled={f.owed <= 1000} onClick={() => onTake(f.name, f.owed)}>Take all<span className="sr-only"> from {f.name}</span></button></div>
        </li>
      ))}</ul>
    </>
  );
}

function Stock({ s, onBuy }: { s: State; onBuy: (i: string) => void }) {
  const buy = toBuy(s);
  const from = [...new Set(buy.map((i) => i.from))];
  return (
    <>
      {from.length ? <><h4 className="pt-h" style={{ marginTop: 4 }}>Buy list, by supplier</h4><div className="pt-two">{from.map((f) => <div key={f} className="pt-card"><h4>{f}</h4><ul className="pt-plain">{buy.filter((i) => i.from === f).map((i) => <li key={i.id}><span>{i.name}<small>{s.stock[i.id] ? `${s.stock[i.id]} left` : "Finished"}</small></span><button type="button" className="pt-second" onClick={() => onBuy(i.id)}>20 came in<span className="sr-only">: {i.name}</span></button></li>)}</ul></div>)}</div></> : <p className="pt-note is-ok">Nothing is low.</p>}
      <h4 className="pt-h">On the shelf</h4>
      <Table head={["Item", "Shelf", "Price", "Tax", "On hand"]} end={[2, 4]} rows={ITEMS.map((i) => [<span key="n">{i.name}<small>{i.size}</small></span>, i.group, inr(i.price), `${i.tax}%`, s.stock[i.id] <= i.low ? <Tag key="t" kind={s.stock[i.id] ? "wait" : "bad"}>{s.stock[i.id]}</Tag> : s.stock[i.id]])} />
    </>
  );
}

function Gst({ s }: { s: State }) {
  const rows = gst(s);
  const t = (k: "sales" | "taxable" | "tax") => sum(rows.map((r) => r[k]));
  return (
    <>
      <Figures list={[["Sales, tax included", t("sales"), true], ["Tax inside them", inr2(t("tax"))]]} />
      <Table head={["Tax rate", "Sales", "Taxable value", "Tax"]} end={[1, 2, 3]} rows={[...rows.map((r) => [`${r.rate}%`, inr2(r.sales), inr2(r.taxable), inr2(r.tax)]), ["Total", inr2(t("sales")), inr2(t("taxable")), inr2(t("tax"))]]} />
      <p className="pt-quiet" style={{ marginTop: 16 }}>Tax rates here are samples. Your accountant confirms the rate for each item once, and the system remembers it.</p>
    </>
  );
}
