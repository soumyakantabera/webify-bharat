"use client";

import { ShopMark } from "@/components/proto/ShopMark";
import { ArrowUp, FileText, MapPin, MessageCircle, Navigation, Phone, Search, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { ADS, adOrders, adTotals, AUDIENCES, ME, results, walk, walkMins } from "@/components/proto/logic/tools";
import { inr } from "@/components/proto/logic/shared";
import { Stepper } from "@/components/proto/ui";
import { EXAMPLE } from "@/lib/examples";
import { asksIn, asTrade, TRADES, type Ask } from "@/lib/places";
import { View } from "./View";
import { Pick, Try, useTyped } from "./ui";

/** Working samples for getting found: search, map, assistant, ads, campaigns and the monthly report. */
const I = { size: 17, strokeWidth: 2, "aria-hidden": true } as const;

/* ---------- Google search ---------- */
type Hit = { q: string; title: string; text: string; links: [string, string][] };
const SEARCH: Record<"clinic" | "kirana", { name: string; url: string; hits: [Hit, Hit, Hit]; rest: [string, string][] }> = {
  kirana: {
    name: EXAMPLE.kirana.name, url: EXAMPLE.kirana.domain, rest: [["Grocery shops in Jaipur: top listings", "A directory. You are one name on a long list."], ["Grocery delivery app", "An app. Your regulars become its customers."]],
    hits: [
      { q: "kirana store near me", title: "Sharma Kirana, Jaipur: home delivery from your own list", text: "Reorder last month's groceries in two taps. Pay by UPI. Delivery every evening.", links: [["Reorder", "Opens last month's list: dal, rice, oil and tea, ₹1,550. They change what they need and pay."], ["Price list", "Opens today's prices. What you change at the shop changes here too."], ["WhatsApp", "Opens a chat with the shop, with \"I want to order\" already typed."]] },
      { q: "atta home delivery jaipur", title: "Atta, rice and dal, delivered this evening", text: "Choose 5 or 10 kg. Order by 4 pm and it reaches you between 6 and 9.", links: [["Choose a size", "5 kg for ₹265 or 10 kg for ₹510, with the delivery time shown before they pay."], ["Delivery areas", "They type a pincode and see if you deliver there."]] },
      { q: "sharma kirana", title: "Sharma Kirana: hours, phone and address", text: "Open 7 am to 10 pm, every day. Call, get directions or send your list.", links: [["Directions", "Opens Google Maps with your shop as the destination."], ["Call", "Rings the shop's own number, not a call centre."]] },
    ],
  },
  clinic: {
    name: EXAMPLE.clinic.name, url: EXAMPLE.clinic.domain, rest: [["Dentists in Pune: compare clinics", "A directory. You are one name on a long list."], ["Tooth pain: when to see a dentist", "A health article. No clinic named."]],
    hits: [
      { q: "dentist near me", title: "Sunrise Dental, Pune: book a check-up online", text: "See today's free times, fees before you book, and directions. Confirmation comes on WhatsApp.", links: [["Book a time", "Opens the calendar with today's free times. They pick one and it is held."], ["Fees", "Check-up ₹500, cleaning ₹800, filling ₹1,500. No surprise at the desk."], ["Directions", "Opens Google Maps with the clinic as the destination."]] },
      { q: "tooth cleaning cost pune", title: "Tooth cleaning at Sunrise Dental: ₹800", text: "What it includes, how long it takes and when the next time is free.", links: [["See what is included", "Scaling and polish, 30 minutes. Written in plain words."], ["Next free time", "Shows the next open time from the real calendar."]] },
      { q: "sunrise dental", title: "Sunrise Dental: hours, phone and address", text: "Open 10 to 1 and 4 to 7, Tuesday to Saturday. Call or send a message.", links: [["Call", "Rings the front desk."], ["WhatsApp", "Opens a chat with \"I want to book a visit\" already typed."]] },
    ],
  },
};

export function SearchView({ kind = "kirana" }: { kind?: keyof typeof SEARCH }) {
  const s = SEARCH[kind];
  const [at, setAt] = useState("0");
  const [link, setLink] = useState<number | null>(null);
  const h = s.hits[Number(at)];
  return (
    <View title="What people see when they search">
      <Try>Pick a search, then tap a button in your result.</Try>
      <p className="vs-q"><Search {...I} />{h.q}</p>
      <Pick label="Searches to try" options={s.hits.map((x, i) => [String(i), x.q] as const).filter(([i]) => i !== at)} value={at} onChange={(v) => { setAt(v); setLink(null); }} />
      <div className="vs-hit" key={at}>
        <p className="vs-url"><i>{s.name.charAt(0)}</i>{s.name}<span>{s.url}</span></p>
        <strong>{h.title}</strong>
        <p>{h.text}</p>
        <div className="ty-links">{h.links.map(([t], i) => <button key={t} type="button" aria-expanded={link === i} onClick={() => setLink(link === i ? null : i)}>{t}</button>)}</div>
        <p className="ty-said" aria-live="polite">{link === null ? "" : h.links[link][1]}</p>
      </div>
      <ul className="vs-rest">{s.rest.map(([t, d]) => <li key={t}>{t}<span>{d}</span></li>)}</ul>
    </View>
  );
}

/* ---------- Map ---------- */
const X = [0, 52, 96, 158, 206, 262, 330, 378, 440, 492, 560, 620];
const Y = [0, 44, 104, 146, 210, 258, 322, 370, 430, 480];
const PARK = new Set(["4-2", "5-2", "4-3", "5-3"]);
const BLOCKS: number[][] = [];
for (let i = 0; i < X.length - 1; i++)
  for (let j = 0; j < Y.length - 1; j++) {
    const main = i === 6 || j === 4 ? 7 : 3.5;
    const x = X[i] + main / 2, y = Y[j] + main / 2, w = X[i + 1] - X[i] - main, h = Y[j + 1] - Y[j] - main;
    if (PARK.has(`${i}-${j}`)) continue;
    const cut = (i * 7 + j * 5) % 3;
    if (cut && w > 40) BLOCKS.push([x, y, w * 0.46, h], [x + w * 0.5, y, w * 0.5, cut === 1 ? h : h * 0.5], ...(cut === 2 ? [[x + w * 0.5, y + h * 0.56, w * 0.5, h * 0.44]] : []));
    else BLOCKS.push([x, y, w, h]);
  }
/** Street corners, so every route can follow the streets. The first is the sample business. */
const AT: [number, number][] = [[330, 210], [206, 210], [440, 258], [378, 146]];

/** A working "near me" map: pick a place, filter by open now, get the way there, and see what an empty profile looks like. */
export function LocalView({ trade = "restaurant" }: { trade?: string }) {
  const t = TRADES[asTrade(trade)];
  const [full, setFull] = useState<"yes" | "no">("yes");
  const [openNow, setOpenNow] = useState(false);
  const [at, setAt] = useState(0);
  const [did, setDid] = useState<"way" | "call" | "chat" | null>(null);
  const empty = full === "no";
  const list = [t.you, ...t.others].map((p, i) => ({ ...p, i, far: walk(AT[i]) })).filter((p) => !openNow || (p.open && !(empty && p.i === 0))).sort((a, b) => a.far - b.far);
  const here = list.find((p) => p.i === at) ?? list[0];
  const you = here.i === 0;
  const bare = you && empty;
  const choose = (i: number) => { setAt(i); setDid(null); };
  const [hx, hy] = AT[here.i];
  return (
    <View title={<span className="vs-q is-title"><Search {...I} />{t.q}</span>} className="is-flush">
      <Try>Tap a pin or a name. Then try it with an empty profile.</Try>
      <div className="ty-bar">
        <Pick label="Your Google profile" options={[["yes", "Your profile filled in"], ["no", "Left empty"]] as const} value={full} onChange={(v) => { setFull(v); setDid(null); }} />
        <label className="ty-check"><input type="checkbox" checked={openNow} onChange={(e) => { setOpenNow(e.target.checked); setDid(null); }} />Open now</label>
      </div>
      <svg className="vl-map" viewBox="0 0 480 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="236" className="m-road" />
        <g transform="translate(-45 -75) rotate(-9 240 120)">
          {BLOCKS.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="2" className={i % 11 === 3 ? "m-block is-b" : "m-block"} />)}
          <rect x={208} y={106} width={120} height={102} rx="6" className="m-park" />
          <path d="M-60 404C80 372 150 420 268 396S470 340 700 372V460H-60Z" className="m-water" />
          <path key={here.i} d={`M${ME[0]} ${ME[1]}H${hx}V${hy}`} pathLength="1" className="m-route" />
          <circle cx={ME[0]} cy={ME[1]} r="7" className="m-me" />
          {[...list].sort((a, b) => Number(a.i === here.i) - Number(b.i === here.i)).map(({ i }) => {
            const on = i === here.i;
            return (
              <g key={i} transform={`translate(${AT[i][0]} ${AT[i][1]}) rotate(9)`} className={on ? "m-pin is-you" : "m-pin"} onClick={() => choose(i)}>
                <circle className="m-hit" cy={-16} r={24} />
                <path d={on ? "M0 0C-6 -11 -14 -15 -14 -26A14 14 0 0 1 14 -26C14 -15 6 -11 0 0Z" : "M0 0C-5 -9 -11 -12 -11 -21A11 11 0 0 1 11 -21C11 -12 5 -9 0 0Z"} />
                <circle cy={on ? -26 : -21} r={on ? 5 : 4} />
              </g>
            );
          })}
        </g>
      </svg>
      <div className="vl-you">
        <p><strong>{you ? <ShopMark name={here.name} size={30} /> : null}{here.name}{you ? <em>Your business</em> : null}</strong><span className={bare || !here.open ? "is-shut" : undefined}>{here.far} m, {bare ? "no hours listed" : here.hours.replace(/^Open/, "open").replace(/^Site/, "site").replace(/^Opens/, "opens")}</span></p>
        {bare ? null : (
          <div className="ty-acts">
            <button type="button" aria-pressed={did === "way"} onClick={() => setDid("way")}><Navigation {...I} />Directions</button>
            <button type="button" aria-pressed={did === "call"} onClick={() => setDid("call")}><Phone {...I} />Call</button>
            {you ? <button type="button" aria-pressed={did === "chat"} onClick={() => setDid("chat")}><MessageCircle {...I} />{t.act}</button> : null}
          </div>
        )}
      </div>
      <div className="ty-said" aria-live="polite">
        {bare ? <p>No hours, no phone number, no photos. The customer has nothing to tap, so they look at the next name.</p>
        : did === "way" ? <p>{walkMins(here.far)} {walkMins(here.far) === 1 ? "minute" : "minutes"} on foot: straight along the road{hy === ME[1] ? "" : ", then left at the crossing"}.</p>
        : did === "call" ? <p>{you ? "Your own phone rings. No one in between." : `${here.name}'s phone rings, not yours.`}</p>
        : did === "chat" ? <ol className="vm"><li className="them">{t.act}, please</li><li className="you">{t.reply}</li></ol>
        : null}
      </div>
      <ul className="vl-rest">{list.filter((p) => p.i !== here.i).map((p) => <li key={p.i}><button type="button" onClick={() => choose(p.i)}>{p.name}<span>{p.far} m</span></button></li>)}</ul>
    </View>
  );
}

/* ---------- AI assistant ---------- */
export function AiView({ trade = "healthcare", city }: { trade?: string; city?: string }) {
  const t = useMemo(() => { const set = TRADES[asTrade(trade)]; return { ...set, asks: asksIn(set.asks, city) }; }, [trade, city]);
  const [clear, setClear] = useState<"yes" | "no">("yes");
  const [q, setQ] = useState(t.asks[0].q);
  const [hit, setHit] = useState<Ask | null>(t.asks[0]);
  const [draft, setDraft] = useState("");
  const [nudge, setNudge] = useState(false);
  const [src, setSrc] = useState(false);
  const [run, setRun] = useState(0);
  const ask = (text: string) => {
    const low = text.toLowerCase();
    const best = t.asks.map((a) => ({ a, n: a.q === text ? 99 : a.words.filter((w) => low.includes(w)).length })).sort((x, y) => y.n - x.n)[0];
    setQ(text); setHit(best.n ? best.a : null); setDraft(""); setSrc(false); setRun((n) => n + 1);
  };
  const vague = clear === "no";
  const text = !hit ? `I could not find that on ${t.you.name}'s pages. This sample knows three answers; yours would know what your pages say.`
    : vague ? `I found ${t.you.name}, but its website does not say. You may want to call them, or try another business nearby.`
    : hit.a;
  const { shown, done } = useTyped(text, run);
  return (
    <View title="Asking an AI assistant" note="Example answers">
      <Try>Ask something, or type your own question.</Try>
      <Pick label="What your pages say" options={[["yes", "Pages with clear facts"], ["no", "Vague pages"]] as const} value={clear} onChange={(v) => { setClear(v); setSrc(false); setRun((n) => n + 1); }} />
      <p className="va-q">{q}</p>
      <div className="va-a">
        <Sparkles size={18} strokeWidth={2} aria-hidden="true" />
        <div>
          <p aria-hidden={!done}>{shown}<span className="ty-caret" hidden={done} /></p>
          <p className="sr-only" aria-live="polite">{done ? text : ""}</p>
          {done && hit && !vague ? (
            <div className="ty-src">
              <button type="button" aria-expanded={src} onClick={() => setSrc(!src)}>{hit.page.startsWith("/") ? <FileText {...I} /> : <MapPin {...I} />}<b>{hit.page.startsWith("/") ? `Your website${hit.page}` : hit.page}</b><span>{hit.from}</span></button>
              {src ? <p>{hit.fact}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
      <ul className="ty-asks">{t.asks.filter((a) => a.q !== q).map((a) => <li key={a.q}><button type="button" onClick={() => ask(a.q)}>{a.q}</button></li>)}</ul>
      <form className="ty-form" onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { ask(draft.trim()); setNudge(false); } else { setNudge(true); e.currentTarget.querySelector("input")?.focus(); } }}>
        <label className="sr-only" htmlFor={`ask-${trade}`}>Your question</label>
        <input id={`ask-${trade}`} value={draft} maxLength={90} placeholder={nudge ? "Type a question first" : "Type your question"} onChange={(e) => setDraft(e.target.value)} autoComplete="off" />
        <button type="submit" aria-label="Ask"><ArrowUp size={20} strokeWidth={2.4} aria-hidden="true" /></button>
      </form>
      <p className="v-note">Assistants quote pages that state facts clearly. We write yours that way. No one can promise a mention.</p>
    </View>
  );
}

/* ---------- Ads ---------- */
export function AdsView() {
  const [ads, setAds] = useState(ADS);
  const t = adTotals(ads);
  const most = Math.max(...ads.map(adOrders), 1);
  return (
    <View title="Which ad brings orders">
      <Try>Move money from a weak ad to a strong one.</Try>
      <dl className="vk">
        <div><dt>Spent this month</dt><dd>{inr(t.spent)}</dd></div>
        <div><dt>Orders from ads</dt><dd>{t.orders}</dd></div>
        <div><dt>Cost per order</dt><dd>{t.orders ? inr(t.each) : "None"}</dd></div>
      </dl>
      <ul className="ty-ads">
        {ads.map((a, i) => (
          <li key={a.name}>
            <p><strong>{a.name}</strong><span>{inr(a.cost)} for each order</span></p>
            <span className="vb"><i style={{ width: `${(adOrders(a) / most) * 100}%` }} /></span><b>{adOrders(a)}</b>
            <div className="ty-money"><Stepper name={`₹200 on ${a.name}`} qty={a.spend / 200} max={25} onChange={(n) => setAds(ads.map((x, k) => (k === i ? { ...x, spend: n * 200 } : x)))} /><span>{inr(a.spend)}</span></div>
          </li>
        ))}
      </ul>
      <p className="v-note">The sample keeps each ad&apos;s cost the same. Real costs move, so we check them every month.</p>
    </View>
  );
}

/* ---------- Campaign ---------- */
const TEXTS = [["boxes", "Diwali boxes", "Diwali boxes are ready. Order by Friday for home delivery in Kolkata. Reply STOP to opt out."], ["miss", "We miss you", "It has been a while. Your usual veg thali is on today's menu. Order here. Reply STOP to opt out."], ["party", "Party menu", "Planning a party? Here is our menu for 20 people or more. Reply with the date. Reply STOP to opt out."]] as const;
export function CampaignView() {
  const [who, setWho] = useState("all");
  const [msg, setMsg] = useState<"boxes" | "miss" | "party">("boxes");
  const [sent, setSent] = useState(false);
  const a = AUDIENCES.find((x) => x.id === who)!;
  const r = results(a);
  return (
    <View title="One message to your regulars">
      <Try>Choose the people and the message, then send it.</Try>
      <Pick label="Who gets it" options={AUDIENCES.map((x) => [x.id, x.name] as const)} value={who} onChange={(v) => { setWho(v); setSent(false); }} />
      <Pick label="Message" options={TEXTS.map(([id, n]) => [id, n] as const)} value={msg} onChange={(v) => { setMsg(v); setSent(false); }} />
      <div className="vc-msg"><p>{TEXTS.find((x) => x[0] === msg)![2]}</p><span>{EXAMPLE.restaurant.name}, to {a.agreed} people who agreed to messages</span></div>
      {sent ? (
        <ul className="vh" aria-live="polite">{r.map(([n, v], i) => <li key={n}><span>{n}</span><i><b style={{ width: `${(v / a.agreed) * 100}%`, ["--c" as string]: `var(--${["s5", "s1", "s1", "s2"][i]})` }} /></i><em>{v}</em></li>)}</ul>
      ) : <button type="button" className="ty-go" onClick={() => setSent(true)}><Send {...I} />Send to {a.agreed} people</button>}
    </View>
  );
}

/* ---------- Report ---------- */
const WEEKS = ["Week 1", "Week 2", "Week 3", "Week 4"];
const SRC: [string, string, number[], string][] = [["Google search", "s1", [3, 4, 5, 6], "Most typed: kirana home delivery. Next, a page for each area you deliver to."], ["Maps", "s2", [3, 3, 4, 4], "Most tapped: Directions. Next, new photos and the festival hours."], ["Ads", "s3", [1, 2, 3, 3], "Weekend ads did best. Next, stop the weekday ad."], ["AI assistants", "s4", [0, 1, 1, 1], "They quoted the delivery page. Next, state the free delivery amount there."]];
export function ReportView() {
  const [w, setW] = useState<number | null>(null);
  const [src, setSrc] = useState(0);
  const of = (v: number[]) => (w === null ? v.reduce((a, b) => a + b, 0) : v[w]);
  return (
    <View title={`Enquiries ${w === null ? "this month" : `in ${WEEKS[w].toLowerCase()}`}, by source`}>
      <Try>Tap a week, then a source.</Try>
      <div className="vr">
        <ol className="vr-cols">
          {WEEKS.map((n, i) => (
            <li key={n} className={w !== null && w !== i ? "is-dim" : undefined}>
              <button type="button" aria-pressed={w === i} aria-label={`${n}, ${SRC.reduce((t, s) => t + s[2][i], 0)} enquiries`} onClick={() => setW(w === i ? null : i)}>
                <em>{SRC.reduce((t, s) => t + s[2][i], 0)}</em>
                {[...SRC].reverse().map(([k, c, v]) => (v[i] ? <b key={k} style={{ height: v[i] * 12, ["--c" as string]: `var(--${c})` }} /> : null))}
                <span>{n}</span>
              </button>
            </li>
          ))}
        </ol>
        <ul className="vr-sum">
          {SRC.map(([n, c, v], i) => <li key={n}><button type="button" aria-pressed={src === i} onClick={() => setSrc(i)}><i style={{ ["--c" as string]: `var(--${c})` }} />{n}<b>{of(v)}</b></button></li>)}
          <li className="is-sum">Total<b>{SRC.reduce((t, s) => t + of(s[2]), 0)}</b></li>
        </ul>
      </div>
      <p className="ty-said" aria-live="polite"><strong>{SRC[src][0]}.</strong> {SRC[src][3]}</p>
    </View>
  );
}
