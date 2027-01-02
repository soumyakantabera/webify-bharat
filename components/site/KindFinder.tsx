"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SearchField } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { anyKind, findKinds, kinds, SYSTEM_NAME } from "@/lib/kinds";
import { getStage } from "@/lib/offers";
import { waKind } from "@/lib/wa";

/** Every kind of business on equal footing: find yours, see what we would build, try the closest system. */
export function KindFinder({ start = "Hotel or homestay" }: { start?: string }) {
  const [q, setQ] = useState("");
  const [at, setAt] = useState(start);
  const row = useRef<HTMLDivElement>(null);
  /* On a phone the kinds slide sideways: start with the chosen one in view. */
  useEffect(() => {
    const el = row.current;
    const on = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && on && el.scrollWidth > el.clientWidth) el.scrollLeft = on.offsetLeft - el.offsetLeft - 20;
  }, []);
  const list = findKinds(q);
  const kind = list.length ? (kinds.find((x) => x.name === at) ?? kinds[0]) : anyKind(q.trim());
  const plan = getStage(kind.plan)!;
  return (
    <div className="kf">
      <div className="kf-pick">
        <SearchField label="Search your business" value={q} onChange={setQ} placeholder="Search your business" onEnter={() => list[0] && setAt(list[0].name)} />
        <div className="kf-list" ref={row} role="group" aria-label="Kinds of business">
          {list.map((x) => <button key={x.name} type="button" aria-pressed={x.name === kind.name} onClick={() => setAt(x.name)}><x.icon size={22} strokeWidth={2.2} aria-hidden="true" />{x.name}</button>)}
          {list.length ? null : <p>Not in our list, and that&apos;s fine. Send us what you typed.</p>}
        </div>
      </div>
      <article className={`kf-card hue-${kind.hue}`} aria-live="polite">
        <kind.icon size={64} strokeWidth={2} aria-hidden="true" />
        <h3>{kind.name}</h3>
        <p>{kind.problem}</p>
        <ul>{kind.builds.map((b) => <li key={b}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{b}</li>)}</ul>
        <p className="kf-plan">Usually starts on <Link href={`/pricing/${plan.slug}`}>{plan.name}</Link>, {plan.monthly} a month</p>
        <div className="kf-acts">
          <WhatsAppCTA message={waKind(kind.phrase)} context="kind-finder" label="Ask about yours" />
          {list.length ? <Link className="hue-btn" href={kind.page ? `${kind.page}#prototype` : `/prototypes#${kind.system}`}>{kind.page ? "Try the system" : `Try a ${SYSTEM_NAME[kind.system]} system`}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link> : null}
        </div>
      </article>
    </div>
  );
}
