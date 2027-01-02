"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A few tables behind named tabs, all in the page. A link to #id opens that tab. */
export function Tabs({ label, items, side = false }: { label: string; items: { id: string; name: string; icon?: ReactNode; body: ReactNode }[]; side?: boolean }) {
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const read = () => { const i = items.findIndex((x) => `#${x.id}` === location.hash); if (i >= 0) { setAt(i); box.current?.scrollIntoView(); } };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={`tbs${side ? " is-side" : ""}`} ref={box}>
      <div className="tbs-nav" role="group" aria-label={label}>{items.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} aria-controls={`tab-${x.id}`} onClick={() => setAt(i)}>{x.icon}{x.name}</button>)}</div>
      {items.map((x, i) => <div key={x.id} id={`tab-${x.id}`} className="tbs-body" hidden={i !== at}><h3 className="sr-only">{x.name}</h3>{x.body}</div>)}
    </div>
  );
}
