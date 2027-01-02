"use client";

import { Building2, CalendarDays, Check, KeyRound, MessageCircle, PhoneCall, TrendingUp } from "lucide-react";
import { useReducer, useState } from "react";
import { AGENTS, busy, DAYS, emi, initial, KINDS, lakh, open as isOpen, price, reducer, sources, TIMES, TOKEN, when, YOU, type Agent, type Flat, type Kind, type State } from "./logic/homes";
import { inr } from "./logic/shared";
import { Back, Chat, Choice, Desk, Face, Figures, Phone, Stage, Stepper, Tag, Upi } from "./ui";
import { ShopMark } from "./ShopMark";

const FLOOR = ["steel", "teal", "blue", "indigo", "slate"];
type PhoneTab = "flats" | "mine" | "messages";
type DeskTab = "visits" | "flats" | "follow" | "sources";

export function Homes() {
  const [s, act] = useReducer(reducer, initial);
  const [tab, setTab] = useState<PhoneTab>("flats");
  const [desk, setDesk] = useState<DeskTab>("visits");
  const [kind, setKind] = useState<Kind>("2 BHK");
  const [flat, setFlat] = useState<string | null>(null);
  const [step, setStep] = useState<"see" | "when">("see");
  const [day, setDay] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [years, setYears] = useState(20);
  const [asking, setAsking] = useState(false);

  const f = s.flats.find((x) => x.id === flat);
  const visit = s.visits.find((v) => v.who === YOU);
  const held = s.flats.find((x) => x.who === YOU && x.status === "held");
  const seen = visit?.done;
  const steps: [string, boolean][] = [["Book a site visit on the phone", !!visit], ["Give the visit to an agent", !!visit?.agent || s.visits.some((v) => v.id === 63 && v.agent)], ["Mark the visit done", s.visits.some((v) => v.done)], ["Hold a flat", s.flats.some((x) => x.who === YOU)]];
  const book = () => { if (!f || !time) return; act({ type: "visit", flat: f.id, day, time }); setDesk("visits"); setTab("mine"); setFlat(null); setStep("see"); setTime(null); };
  const mine = held ?? (visit ? s.flats.find((x) => x.id === visit.flat) : undefined);

  return (
    <Stage
      brand="homes" customer="Buyer" owner="Sales office" steps={steps} notice={s.notice}
      onReset={() => { act({ type: "reset" }); setTab("flats"); setDesk("visits"); setFlat(null); setStep("see"); setTime(null); setDay(0); setAsking(false); setKind("2 BHK"); setYears(20); }}
      phone={
        <Phone
          time="11:40 am"
          tabs={[{ id: "flats", label: "Flats", icon: Building2 }, { id: "mine", label: "My visit", icon: KeyRound, count: visit && !visit.done ? 1 : undefined }, { id: "messages", label: "Messages", icon: MessageCircle }]}
          at={tab} onTab={(t) => { setTab(t); setFlat(null); setStep("see"); }} notice={s.notice}
          foot={tab === "flats" && f ? (step === "see" ? <button type="button" className="pt-go" disabled={!!visit && !visit.done} onClick={() => setStep("when")}><b>{visit && !visit.done ? "You have a visit booked" : "Book a site visit"}</b></button> : <button type="button" className="pt-go" disabled={!time} onClick={book}><b>{time ? `Visit on ${DAYS[day][0]}, ${time}` : "Choose a time"}</b></button>)
            : tab === "mine" && seen && !held && mine?.status === "free" ? <button type="button" className="pt-go" onClick={() => setAsking(true)}><b>Hold flat {mine.id} for 7 days</b><span>{inr(TOKEN)}</span></button> : null}
          sheet={asking && mine ? <Upi to="Banyan Court Homes" amount={TOKEN} onClose={() => setAsking(false)} onDone={() => { act({ type: "hold", flat: mine.id }); setAsking(false); setDesk("flats"); }} /> : null}
        >
          {tab === "messages" ? <Chat from="Banyan Court Homes" list={s.messages} empty="Book a visit and the details arrive here." />
          : tab === "mine" ? (
            <div className="pt-page">
              <h4>{held ? "Your flat" : "My visit"}</h4>
              {visit ? (
                <article className="pt-mine">
                  <header><strong>Flat {held?.id ?? visit.flat}</strong><b>{mine ? lakh(price(mine)) : ""}</b></header>
                  <p>{when(visit)}{visit.agent ? `, with ${visit.agent}` : ""}</p>
                  <ol className="pt-trail">{["Visit booked", "Agent confirmed", "Visited", "Held for you"].map((t, i) => { const at = held ? 4 : visit.done ? 2 : visit.agent ? 1 : 0; return <li key={t} className={i < at ? "is-done" : i === at ? "is-at" : undefined}><i aria-hidden="true">{i <= at ? <Check size={14} strokeWidth={3} /> : null}</i>{t}</li>; })}</ol>
                  {held ? <button type="button" className="pt-second" onClick={() => act({ type: "release", flat: held.id })}>Release it, get {inr(TOKEN)} back</button> : null}
                </article>
              ) : <p className="pt-empty">No visit booked.<button type="button" className="pt-second" onClick={() => setTab("flats")}>See the flats</button></p>}
            </div>
          ) : f && step === "when" ? (
            <div className="pt-page">
              <Back to={`Flat ${f.id}`} onClick={() => setStep("see")} />
              <h4>When can you come?</h4>
              <div className="pt-days" role="group" aria-label="Day">{DAYS.map(([n, d], i) => <button key={n} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setTime(null); }}>{n}<b>{d}</b></button>)}</div>
              <h5>Time</h5>
              <div className="pt-slots is-two">{TIMES.map((t) => <button key={t} type="button" disabled={!isOpen(s, day, t)} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}</div>
            </div>
          ) : f ? (
            <div className="pt-page">
              <Back to="All flats" onClick={() => setFlat(null)} />
              <h4>Flat {f.id}, {f.kind}</h4>
              <dl className="pt-facts"><dt>Price</dt><dd>{lakh(price(f))}</dd><dt>Size</dt><dd>{KINDS[f.kind].size}</dd><dt>Floor</dt><dd>{f.floor} of 5</dd></dl>
              <h5>Monthly loan payment</h5>
              <p className="pt-pay"><span>80% loan, {years} years at 8.5%</span><b>{inr(emi(price(f) * 0.8, 8.5, years))}</b></p>
              <div className="pt-many"><Stepper name="year" qty={years} min={5} max={30} onChange={(n) => setYears(Math.max(5, n))} /><strong>{years} years</strong></div>
              <p className="pt-quiet">A sample sum. Registration and GST are extra, and each bank sets its own rate.</p>
            </div>
          ) : (
            <div className="pt-page">
              <header className="pt-shop"><ShopMark name="Banyan Court Homes" size={50} /><h4>Banyan Court Homes</h4><p>Bhubaneswar. Sample flat open every day.</p></header>
              <Choice label="Flat size" value={kind} onChange={setKind} options={[["2 BHK", "2 BHK", KINDS["2 BHK"].size], ["3 BHK", "3 BHK", KINDS["3 BHK"].size]]} />
              <ul className="pt-picks">{s.flats.filter((x) => x.kind === kind && x.status === "free").map((x) => <li key={x.id}><button type="button" className={`has-no hue-${FLOOR[x.floor - 1]}`} onClick={() => setFlat(x.id)}><i aria-hidden="true">{x.floor}</i><strong>Flat {x.id}</strong><span>Floor {x.floor}</span><b>{lakh(price(x))}</b></button></li>)}</ul>
            </div>
          )}
        </Phone>
      }
      desk={
        <Desk
          shop="Banyan Court Homes" role="sales office" at={desk} onNav={setDesk} notice={s.notice}
          nav={[{ id: "visits", label: "Visits", icon: CalendarDays, count: s.visits.filter((v) => !v.agent).length || undefined }, { id: "flats", label: "Flats", icon: Building2 }, { id: "follow", label: "Follow-up", icon: PhoneCall, count: s.leads.filter((l) => !l.done).length || undefined }, { id: "sources", label: "Sources", icon: TrendingUp }]}
          title={{ visits: "Site visits", flats: "Every flat", follow: "Follow-ups", sources: "Where buyers come from" }[desk]}
          sub={{ visits: "An agent can take one visit at a time", flats: "Tap a held flat to release it", follow: "One next step for each buyer", sources: "Counted from the open visits and follow-ups" }[desk]}
        >
          {desk === "visits" ? <><Visits s={s} onAssign={(id, agent) => act({ type: "assign", id, agent })} onDone={(id) => act({ type: "done", id })} /><Week s={s} /></>
          : desk === "flats" ? <Grid s={s} onRelease={(id) => act({ type: "release", flat: id })} />
          : desk === "follow" ? <ul className="pt-dealers">{s.leads.map((l) => <li key={l.who + l.wants}><div className="pt-who"><Face name={l.who} /><strong>{l.who}</strong><span>{l.wants}</span></div><div><strong>{l.next}</strong><span>Came from: {l.from.toLowerCase()}</span></div>{l.done ? <Tag kind="ok">Done</Tag> : <button type="button" className="pt-second" onClick={() => act({ type: "follow", who: l.who })}>Done<span className="sr-only">: {l.who}</span></button>}</li>)}</ul>
          : <figure><figcaption>Buyers by source</figcaption><ul className="pt-rank">{sources(s).map(([n, v], _, all) => <li key={n}><span>{n}</span><i><b style={{ width: `${(v / all[0][1]) * 100}%` }} /></i><em>{v}</em></li>)}</ul></figure>}
        </Desk>
      }
    />
  );
}

function Visits({ s, onAssign, onDone }: { s: State; onAssign: (id: number, a: Agent) => void; onDone: (id: number) => void }) {
  const list = s.visits.filter((v) => !v.done).sort((a, b) => a.day - b.day || TIMES.indexOf(a.time) - TIMES.indexOf(b.time));
  return list.length ? (
    <ul className="pt-dealers">{list.map((v) => (
      <li key={v.id} className={v.who === YOU ? "is-yours" : undefined}>
        <div className="pt-who"><Face name={v.who} /><strong>{v.who}</strong><span>Flat {v.flat}. {when(v)}</span></div>
        <div className="pt-tiers" role="group" aria-label={`Agent for ${v.who}`}>{AGENTS.map((a) => { const no = busy(s, a, v.day, v.time, v.id); return <button key={a} type="button" className={`is-${a.toLowerCase()}`} aria-pressed={v.agent === a} disabled={no} title={no ? `${a} has another visit then` : undefined} onClick={() => onAssign(v.id, a)}>{a}{no ? ", busy" : ""}</button>; })}</div>
        <button type="button" className="pt-second" disabled={!v.agent} onClick={() => onDone(v.id)}>{v.agent ? "Visit done" : "No agent"}<span className="sr-only"> for {v.who}</span></button>
      </li>
    ))}</ul>
  ) : <p className="pt-empty">No visits waiting.</p>;
}

/** The next five days. Each agent has a colour, so a clash or a gap shows at once. */
function Week({ s }: { s: State }) {
  return (
    <>
      <h4 className="pt-h">The week ahead</h4>
      <div className="pt-week">{DAYS.map(([n, d], i) => {
        const list = s.visits.filter((v) => v.day === i).sort((a, b) => TIMES.indexOf(a.time) - TIMES.indexOf(b.time));
        return <div key={n}><p>{n}<b>{d}</b></p><ul>{list.length ? list.map((v) => <li key={v.id} className={v.agent ? `is-${v.agent.toLowerCase()}` : undefined}><strong>{v.time}</strong>{v.who}<small>{v.done ? "Done" : v.agent ?? "No agent yet"}</small></li>) : <li className="is-blank">Nobody yet</li>}</ul></div>;
      })}</div>
    </>
  );
}

const WORD = { free: "Free", held: "Held", sold: "Sold" };
function Grid({ s, onRelease }: { s: State; onRelease: (id: string) => void }) {
  const [at, setAt] = useState("204");
  const f = s.flats.find((x) => x.id === at)!;
  const n = (k: Flat["status"]) => s.flats.filter((x) => x.status === k).length;
  return (
    <>
      <Figures tones={["teal", "ochre", "slate"]} list={[["Free", n("free")], ["Held", n("held")], ["Sold", n("sold")]]} />
      <div className="pt-note"><p><strong>Flat {f.id}, {f.kind}, {lakh(price(f))}</strong><br />{f.status === "free" ? "Free to show" : `${WORD[f.status]} by ${f.who}`}</p>{f.status === "held" ? <button type="button" className="pt-main" onClick={() => onRelease(f.id)}>Release it</button> : null}</div>
      <div className="pt-floors">{[5, 4, 3, 2, 1].map((fl) => <div key={fl}><span>Floor {fl}</span>{s.flats.filter((x) => x.floor === fl).map((x) => <button key={x.id} type="button" className={`is-${x.status}${x.who === YOU ? " is-yours" : ""}`} aria-pressed={x.id === at} onClick={() => setAt(x.id)}><strong>{x.id}</strong>{WORD[x.status]}</button>)}</div>)}</div>
    </>
  );
}
