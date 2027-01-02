"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type Hue = "blue" | "teal" | "indigo" | "steel" | "slate";
export type Slide = { name: string; short?: string; hue: Hue; icon?: ReactNode; body: ReactNode };

/**
 * A row you can swipe, step through with arrows, or jump around in with tabs or dots.
 * It never moves by itself. Every slide is in the page, so it reads in order without JavaScript.
 */
export function Slides({ label, items, nav = "dots", className = "" }: { label: string; items: Slide[]; nav?: "dots" | "tabs" | "blocks"; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      const kids = [...el.children] as HTMLElement[];
      const start = kids[0].offsetLeft;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      const near = kids.reduce((best, k, i) => (Math.abs(k.offsetLeft - start - el.scrollLeft) < Math.abs(kids[best].offsetLeft - start - el.scrollLeft) ? i : best), 0);
      setAt(end && el.scrollLeft > 0 ? kids.length - 1 : near);
    };
    const on = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(read); };
    el.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(frame); el.removeEventListener("scroll", on); };
  }, []);

  /* On a phone the tabs scroll too: keep the chosen one in view. */
  useEffect(() => {
    const row = bar.current;
    const on = row?.children[at] as HTMLElement | undefined;
    if (row && on && row.scrollWidth > row.clientWidth) row.scrollTo({ left: on.offsetLeft - row.offsetLeft - 20, behavior: "smooth" });
  }, [at]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const kids = [...el.children] as HTMLElement[];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: kids[i].offsetLeft - kids[0].offsetLeft, behavior: still ? "instant" : "smooth" });
  };

  return (
    <div className={`sl is-${nav} ${className}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="sl-bar">
        <div className="sl-nav" ref={bar} role="group" aria-label={`${label}: choose one`}>
          {items.map((x, i) => (
            <button key={x.name} type="button" className={`hue-${x.hue}`} aria-pressed={i === at} aria-label={x.name} onClick={() => go(i)}>
              {nav === "dots" ? <i /> : <>{x.icon}<span>{x.short ?? x.name}</span></>}
            </button>
          ))}
        </div>
        <div className="sl-arrows">
          <button type="button" aria-label="Previous slide" disabled={at === 0} onClick={() => go(at - 1)}><ArrowLeft size={20} strokeWidth={2} aria-hidden="true" /></button>
          <button type="button" aria-label="Next slide" disabled={at === items.length - 1} onClick={() => go(at + 1)}><ArrowRight size={20} strokeWidth={2} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="sl-track" ref={track}>
        {items.map((x, i) => <div key={x.name} className={`sl-slide hue-${x.hue}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}: ${x.name}`}>{x.body}</div>)}
      </div>
    </div>
  );
}
