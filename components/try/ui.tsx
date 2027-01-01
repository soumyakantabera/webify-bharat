"use client";

import { Hand } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Says what can be done here. Every working sample starts with one. */
export const Try = ({ children }: { children: ReactNode }) => <p className="ty-hint"><Hand size={18} strokeWidth={2} aria-hidden="true" />{children}</p>;

export function Pick<T extends string>({ label, options, value, onChange }: { label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return <div className="ty-pick" role="group" aria-label={label}>{options.map(([v, t]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}</div>;
}

/** Shows a text word by word, or at once when the visitor prefers less motion. `run` changes when a new text should play. */
export function useTyped(text: string, run: number) {
  const words = text.split(" ");
  const [n, setN] = useState(words.length);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(words.length); return; }
    setN(0);
    const t = window.setInterval(() => setN((k) => { if (k >= words.length) clearInterval(t); return k + 1; }), 38);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, text]);
  return { shown: words.slice(0, n).join(" "), done: n >= words.length };
}
