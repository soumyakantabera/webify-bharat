"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SearchField } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { waCity } from "@/lib/wa";

type Item = { slug: string; zone: string; name: string; state: string; hub?: string };
const slugOf = (el: Element | null) => el?.closest("a")?.getAttribute("href")?.match(/\/cities\/([^/?#]+)\/?$/)?.[1] ?? null;

/** Every city as a plain list by region, beside the map. Typing or picking a region narrows both. */
export function CityExplorer({ zones, items, map }: { zones: { id: string; label: string }[]; items: Item[]; map: ReactNode }) {
  const [q, setQ] = useState("");
  const [zone, setZone] = useState("all");
  const [at, setAt] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const typed = q.trim().toLowerCase();
  const shown = items.filter((c) => (typed ? `${c.name} ${c.state} ${c.hub ?? ""}`.toLowerCase().includes(typed) : zone === "all" || c.zone === zone));
  const names = shown.map((c) => c.slug).join();

  useEffect(() => {
    const on = new Set(names.split(","));
    box.current?.querySelectorAll("a").forEach((a) => {
      const s = slugOf(a) ?? "";
      a.classList.toggle("is-dim", !on.has(s));
      a.classList.toggle("is-at", s === at);
    });
  }, [names, at]);

  return (
    <div className="cf">
      <div className="cf-map" ref={box} onPointerOver={(e) => setAt(slugOf(e.target as Element))} onPointerLeave={() => setAt(null)}>{map}</div>
      <div className="cf-list">
        <SearchField label="Search your city or state" value={q} onChange={setQ} placeholder="Search your city or state" />
        <div className="cf-zones" role="group" aria-label="Region">
          {[{ id: "all", label: "All" }, ...zones].map((z) => <button key={z.id} type="button" aria-pressed={!typed && zone === z.id} onClick={() => { setQ(""); setZone(z.id); }}>{z.label}</button>)}
        </div>
        {zones.map((z) => {
          const list = shown.filter((c) => c.zone === z.id);
          return list.length ? (
            <section key={z.id} aria-label={z.label}>
              <h3>{z.label}</h3>
              <ul>{list.map((c) => <li key={c.slug}><Link href={`/cities/${c.slug}`} className={at === c.slug ? "is-at" : undefined} onPointerEnter={() => setAt(c.slug)} onPointerLeave={() => setAt(null)} onFocus={() => setAt(c.slug)} onBlur={() => setAt(null)}><strong>{c.name}</strong><span>{c.state}</span></Link></li>)}</ul>
            </section>
          ) : null;
        })}
        {shown.length ? null : (
          <div className="cf-none" aria-live="polite">
            <p>We don&apos;t have a page for “{q.trim()}” yet. We work there the same way, at the same prices.</p>
            <WhatsAppCTA message={waCity(q.trim())} context="city-search" label="Ask from my city" />
          </div>
        )}
      </div>
    </div>
  );
}
