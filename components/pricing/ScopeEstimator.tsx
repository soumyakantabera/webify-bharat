"use client";

import { ArrowLeft, ArrowRight, Blocks, Building2, FileText, Globe2, IndianRupee, Megaphone, MessageCircle, RotateCcw, Ruler, Rocket, ShieldCheck, Sparkles, Star, Store, TrendingUp, Users } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Choices, KindField, Stepper } from "@/components/form";
import { IconWhatsApp } from "@/components/icons";
import { Rolling } from "@/components/site/Rolling";
import { track } from "@/lib/analytics";
import { EXTRA_ADDONS, FEATURES, inr, quoteAll, reachTotals, REACH_OPTIONS, type FeatureId, type Needs, type PlanSlug } from "@/lib/estimator";
import { kinds } from "@/lib/kinds";
import { addons, getStage, THIRD_PARTY_COSTS } from "@/lib/offers";
import { waLink } from "@/lib/wa-link";
import { waEstimate } from "@/lib/wa";

type PathOpt = { slug: string; name: string; suggestedTier: PlanSlug };
const big = { size: 34, strokeWidth: 2.2, "aria-hidden": true } as const;
const PLAN_ICON: Record<string, ReactNode> = { starter: <Store {...big} />, business: <Star {...big} />, command: <Building2 {...big} />, custom: <Ruler {...big} /> };
const PATH: Record<string, [ReactNode, string]> = { launch: [<Rocket key="l" {...big} />, "Starting new, nothing set up"], organise: [<Blocks key="o" {...big} />, "Running, but scattered"], grow: [<TrendingUp key="g" {...big} />, "Online, and wants more"] };
const FEATURE_ICON: Record<FeatureId, ReactNode> = { payments: <IndianRupee {...big} />, whatsapp: <MessageCircle {...big} />, invoicing: <FileText {...big} />, staff: <ShieldCheck {...big} />, international: <Globe2 {...big} />, crm: <Users {...big} /> };
const plain = (s: string) => s.replace(" — ", ", ");

const NEEDS: { key: keyof Needs; label: string; note: string; step: number; min?: number }[] = [
  { key: "users", label: "People who'll log in", note: "You and your staff", step: 1 },
  { key: "products", label: "Products to sell online", note: "0 if you don't sell online", step: 25 },
  { key: "orders", label: "Orders or bookings a month", note: "Never capped on any plan. It helps us plan", step: 50 },
  { key: "locations", label: "Shops, offices or branches", note: "Places you work from", step: 1 },
  { key: "integrations", label: "Tools to connect", note: "Tally, Zoho, Shiprocket, Sheets", step: 1 },
];
const START: Needs = { users: 1, products: 0, orders: 0, locations: 1, integrations: 0 };
const STEPS = ["Your business", "Its size", "Features", "Extras"];

/** Price estimator (content-plan §10.7): four short steps, with the price always in view. The maths is in lib/estimator.ts. */
export function ScopeEstimator({ paths, gstNote = "" }: { paths: PathOpt[]; gstNote?: string }) {
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState("");
  const [path, setPath] = useState("");
  const [needs, setNeeds] = useState<Needs>(START);
  const [features, setFeatures] = useState<FeatureId[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [reach, setReach] = useState<string[]>([]);

  const { quotes, best } = useMemo(() => quoteAll(needs, features), [needs, features]);
  const pathOpt = paths.find((p) => p.slug === path);
  const known = kinds.find((x) => x.name === kind);
  const extraAddons = addons.filter((a) => (EXTRA_ADDONS as readonly string[]).includes(a.slug));
  const pickedExtras = extraAddons.filter((a) => extras.includes(a.slug));
  const r = reachTotals(reach);
  const reachPrice = (id: string, monthly: number) => (id === "ai" && (reach.includes("search") || reach.includes("search-growth")) ? 10000 : monthly);

  const stage = best ? getStage(best.stage)! : null;
  const planMonthly = (best?.monthly ?? 0) + pickedExtras.reduce((t, a) => t + (a.amount ?? 0), 0);
  const setup = (best?.setup ?? 0) + r.setup;
  const monthly = planMonthly + r.monthly;
  const annual = planMonthly * 10 + r.monthly * 12;
  const lines: [string, string][] = [
    ...(stage ? [[`${stage.name} plan`, inr(best!.base)] as [string, string]] : []),
    ...(best?.lines.map((l): [string, string] => [l.label, inr(l.amount)]) ?? []),
    ...pickedExtras.map((a): [string, string] => [a.name, a.amount ? inr(a.amount) : a.price]),
    ...r.picked.map((p): [string, string] => [plain(p.label), inr(reachPrice(p.id, p.monthly))]),
  ];
  const addonNames = [...(best?.lines.map((l) => l.label) ?? []), ...pickedExtras.map((a) => a.name), ...r.picked.map((p) => p.label)];
  const message = waEstimate({ kind: kind.trim(), path: pathOpt?.name ?? "not sure", tier: stage?.name ?? "not sure", addons: addonNames, from: `${inr(setup)} setup + ${inr(monthly)}/month` });

  const flip = <T extends string>(set: (f: (l: T[]) => T[]) => void) => (id: T) => set((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const reset = () => { setStep(0); setKind(""); setPath(""); setNeeds(START); setFeatures([]); setExtras([]); setReach([]); };

  return (
    <div className="es">
      <form className="es-form" onSubmit={(e) => e.preventDefault()}>
        <div className="es-steps" role="group" aria-label="Steps">
          {STEPS.map((s, i) => <button key={s} type="button" aria-label={`Step ${i + 1}: ${s}`} aria-current={i === step ? "step" : undefined} className={i < step ? "is-done" : undefined} onClick={() => setStep(i)}><b>{i + 1}</b><span>{s}</span></button>)}
        </div>
        {step === 0 ? (
          <fieldset>
            <legend>What do you run?</legend>
            <KindField label="Your kind of business" value={kind} onChange={setKind} />
            <p className="fm-label">Where is it today?</p>
            <Choices label="Where is it today?" value={path} onPick={setPath} options={paths.map((p) => ({ id: p.slug, name: p.name, icon: PATH[p.slug]?.[0], note: PATH[p.slug]?.[1] }))} />
            {known ? <p className="es-tip">This kind of business usually starts on {getStage(known.plan)!.name}. Your numbers decide the real fit.</p> : pathOpt ? <p className="es-tip">{pathOpt.name} usually starts on {getStage(pathOpt.suggestedTier)!.name}. Your numbers decide the real fit.</p> : null}
          </fieldset>
        ) : step === 1 ? (
          <fieldset>
            <legend>Roughly how big is it?</legend>
            {NEEDS.map((f) => <Stepper key={f.key} label={f.label} note={f.note} step={f.step} value={needs[f.key]} onChange={(n) => setNeeds((x) => ({ ...x, [f.key]: n }))} />)}
          </fieldset>
        ) : step === 2 ? (
          <fieldset>
            <legend>What should it do for you?</legend>
            <Choices many label="What it should do" value={features} onPick={flip<FeatureId>(setFeatures)} options={FEATURES.map((f) => { const [name, note] = f.label.replace(")", "").split(" ("); return { id: f.id, name, note, icon: FEATURE_ICON[f.id] }; })} />
          </fieldset>
        ) : (
          <fieldset>
            <legend>Anything extra? You can skip this.</legend>
            <p className="fm-label"><Sparkles size={22} strokeWidth={2.2} aria-hidden="true" />On top of your plan</p>
            <Choices many rows label="On top of your plan" value={extras} onPick={flip<string>(setExtras)} options={extraAddons.map((a) => ({ id: a.slug, name: a.name, price: a.price }))} />
            <p className="fm-label"><Megaphone size={22} strokeWidth={2.2} aria-hidden="true" />Marketing, a month</p>
            <Choices many rows label="Marketing" value={reach} onPick={flip<string>(setReach)} options={REACH_OPTIONS.map((o) => ({ id: o.id, name: plain(o.label), note: [o.setup ? `${inr(o.setup)} setup` : "", o.note ?? ""].filter(Boolean).join(". "), price: inr(reachPrice(o.id, o.monthly)) }))} />
          </fieldset>
        )}
        <div className="es-go">
          {step ? <button type="button" className="fm-btn is-quiet" onClick={() => setStep(step - 1)}><ArrowLeft size={19} strokeWidth={2.2} aria-hidden="true" />Back</button> : null}
          {step < 3 ? <button type="button" className="fm-btn" onClick={() => setStep(step + 1)}>Next: {STEPS[step + 1].toLowerCase()}<ArrowRight size={19} strokeWidth={2.2} aria-hidden="true" /></button> : <button type="button" className="fm-btn is-quiet" onClick={reset}><RotateCcw size={18} strokeWidth={2.2} aria-hidden="true" />Start again</button>}
        </div>
      </form>

      <aside className="es-out" aria-label="Your estimate">
        <div aria-live="polite">
          <h3>{PLAN_ICON[stage?.slug ?? "custom"]}{stage ? `${stage.name} fits best` : "Let's talk about Custom"}</h3>
          <p className="es-big"><Rolling value={monthly} money /><span>a month</span></p>
        </div>
        <ul className="es-lines">{lines.map(([n, p]) => <li key={n}><span>{n}</span><b>{p}</b></li>)}</ul>
        <dl><div><dt>Setup, once</dt><dd>{inr(setup)}</dd></div><div><dt>If you pay yearly</dt><dd>{inr(annual)}</dd></div></dl>
        <a className="wa-cta wa-cta--primary" href={waLink(message)} target="_blank" rel="noopener noreferrer" data-wa-section="estimator" onClick={() => track("estimator_send", { tier: stage?.name ?? "custom", addons: addonNames.length })}><IconWhatsApp size={20} /><span className="wa-cta-label">Send this on WhatsApp</span></a>
        <details>
          <summary>The same needs on other plans</summary>
          <ul className="es-lines">
            {quotes.filter((q) => q.stage !== best?.stage).map((q) => <li key={q.stage}><span>{getStage(q.stage)!.name}{!q.feasible && q.reason ? <small>{q.reason}</small> : null}</span><b>{q.feasible ? inr(q.monthly) : "Won't fit"}</b></li>)}
            <li><span>Custom<small>Unique workflows, many units, platforms. Quoted after a chat.</small></span><b>{getStage("custom")!.monthly}</b></li>
          </ul>
        </details>
        <p>An estimate{gstNote ? `, ${gstNote}` : ""}. Paying yearly gives you 2 months free on your plan. Billed separately: {THIRD_PARTY_COSTS.map((c, i) => (i && !c.startsWith("WhatsApp") ? c.charAt(0).toLowerCase() + c.slice(1) : c)).join(", ")}.</p>
      </aside>
    </div>
  );
}
