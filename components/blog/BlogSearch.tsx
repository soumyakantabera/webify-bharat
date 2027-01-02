"use client";

import { LayoutGrid } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { SearchField } from "@/components/form";

type Item = { slug: string; category: string; text: string; node: ReactNode };

/**
 * Blog search + category chips (§9.14). Filters pre-rendered cards on the
 * client; `?q=` and `?topic=` in the URL pre-fill the search and chip (matches the site's SearchAction).
 */
export function BlogSearch({ categories, items, empty }: { categories: { slug: string; name: string; count: number; icon: ReactNode }[]; items: Item[]; empty: ReactNode }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("q");
    const topic = params.get("topic");
    if (initial) setQ(initial);
    if (topic && categories.some((c) => c.slug === topic)) setCat(topic);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((i) => (cat === "all" || i.category === cat) && words.every((w) => i.text.includes(w)));
  }, [q, cat, items]);

  return (
    <div className="gs">
      <SearchField label="Search guides" value={q} onChange={setQ} placeholder="Search guides: UPI, WhatsApp, GST" />
      <div className="gn" role="group" aria-label="Filter by topic">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")}><LayoutGrid size={30} strokeWidth={2.2} aria-hidden="true" />All<b>{items.length}</b></button>
        {categories.map((c) => <button key={c.slug} type="button" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.icon}{c.name}<b>{c.count}</b></button>)}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} guides shown
      </p>
      {shown.length ? (
        <div className="gg">
          {shown.map((i) => (
            <div key={i.slug}>{i.node}</div>
          ))}
        </div>
      ) : (
        empty
      )}
    </div>
  );
}
