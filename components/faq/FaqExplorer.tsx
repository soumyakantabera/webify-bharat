"use client";

import { KeyRound, LifeBuoy, ListChecks, Ruler, Stamp, Wallet, type LucideIcon } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { SearchField } from "@/components/form";

type Item = { key: string; q: string; a: string; category: string; qNode?: ReactNode; aNode?: ReactNode };
type Cat = { id: string; label: string };
const ICON: Record<string, LucideIcon> = { custom: Ruler, process: ListChecks, payments: Wallet, launch: Stamp, ownership: KeyRound, support: LifeBuoy };

/** One topic at a time beside its names, or a search across every answer. */
export function FaqExplorer({ categories, items, notHere }: { categories: Cat[]; items: Item[]; notHere: ReactNode }) {
  const [tab, setTab] = useState(categories[0].id);
  const [q, setQ] = useState("");
  const words = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);
  const hit = (f: Item) => (words.length ? words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w)) : f.category === tab);
  const count = items.filter(hit).length;
  return (
    <div className="fq">
      <SearchField label="Search questions" value={q} onChange={setQ} placeholder="Try lock-in, GST or source code" />
      <div className="fq-side">
        <div className="tbs-nav" role="group" aria-label="Topics">
          {categories.map((c) => { const I = ICON[c.id]; return <button key={c.id} type="button" aria-pressed={!words.length && tab === c.id} onClick={() => { setQ(""); setTab(c.id); }}><I size={30} strokeWidth={2.2} aria-hidden="true" />{c.label}</button>; })}
        </div>
        {notHere}
      </div>
      <div className="fq-list">
        <p className="sr-only" aria-live="polite">{count} {count === 1 ? "question" : "questions"} shown</p>
        {words.length ? <h2>{count ? `${count} ${count === 1 ? "answer" : "answers"} for “${q.trim()}”` : `No answer for “${q.trim()}” yet`}</h2> : null}
        {categories.map((c) => {
          const list = items.filter((f) => f.category === c.id);
          const any = list.some(hit);
          return (
            <section key={c.id} hidden={!any}>
              {words.length ? <h3>{c.label}</h3> : <h2>{c.label}</h2>}
              <div className="faq-list">{list.map((f) => <details key={f.key} className="faq-row" hidden={!hit(f)}><summary>{f.qNode ?? f.q}</summary><p>{f.aNode ?? f.a}</p></details>)}</div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
