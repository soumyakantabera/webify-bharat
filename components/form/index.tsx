"use client";

import { Check, ChevronDown, Minus, Plus, Search, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { findKinds, kinds } from "@/lib/kinds";

/** The one set of form parts for the whole site. Look: app/site.css, "Forms". Rules: DESIGN.md, "Forms". */

type Option<T extends string> = { id: T; name: string; note?: string; icon?: ReactNode; price?: string };

/** Big tiles to choose from. `many` lets the visitor pick more than one. */
export function Choices<T extends string>({ label, options, value, onPick, many = false, rows = false }: { label: string; options: Option<T>[]; value: T | T[] | ""; onPick: (id: T) => void; many?: boolean; rows?: boolean }) {
  const name = useId();
  const on = (id: T) => (Array.isArray(value) ? value.includes(id) : value === id);
  return (
    <div className={`fm-choices${rows ? " is-rows" : ""}`} role={many ? "group" : "radiogroup"} aria-label={label}>
      {options.map((o) => (
        <label key={o.id} className={on(o.id) ? "is-on" : undefined}>
          <input type={many ? "checkbox" : "radio"} name={name} checked={on(o.id)} onChange={() => onPick(o.id)} />
          {o.icon}
          <span><strong>{o.name}</strong>{o.note ? <small>{o.note}</small> : null}</span>
          {o.price ? <b>{o.price}</b> : null}
          <i aria-hidden="true">{on(o.id) ? <Check size={17} strokeWidth={3} /> : null}</i>
        </label>
      ))}
    </div>
  );
}

/** A number with minus and plus. It can be typed too. */
export function Stepper({ label, note, value, onChange, min = 0, max = 100000, step = 1 }: { label: string; note?: string; value: number; onChange: (n: number) => void; min?: number; max?: number; step?: number }) {
  const id = useId();
  const set = (n: number) => onChange(Math.max(min, Math.min(max, n)));
  return (
    <div className="fm-step">
      <label htmlFor={id}>{label}{note ? <small id={`${id}-n`}>{note}</small> : null}</label>
      <div>
        <button type="button" aria-label={`Less: ${label}`} disabled={value <= min} onClick={() => set(value - step)}><Minus size={20} strokeWidth={2.4} aria-hidden="true" /></button>
        <input id={id} inputMode="numeric" value={String(value)} aria-describedby={note ? `${id}-n` : undefined} onFocus={(e) => e.target.select()} onChange={(e) => set(Number(e.target.value.replace(/[^\d]/g, "")) || 0)} />
        <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => set(value + step)}><Plus size={20} strokeWidth={2.4} aria-hidden="true" /></button>
      </div>
    </div>
  );
}

/** One line of text or a number, with a unit inside the field. */
export function Field({ label, note, before, after, hideLabel, ...input }: { label: string; note?: string; before?: ReactNode; after?: ReactNode; hideLabel?: boolean } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">) {
  const id = useId();
  return (
    <div className="fm-field">
      <label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>{label}</label>
      <div>{before ? <span>{before}</span> : null}<input id={id} aria-describedby={note ? `${id}-n` : undefined} {...input} />{after ? <span>{after}</span> : null}</div>
      {note ? <small id={`${id}-n`}>{note}</small> : null}
    </div>
  );
}

/** A search box with a button to clear it. */
export function SearchField({ label, value, onChange, placeholder, onEnter }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; onEnter?: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="fm-field is-search">
      <div>
        <span><Search size={22} strokeWidth={2.2} aria-hidden="true" /></span>
        <input ref={ref} type="search" aria-label={label} value={value} maxLength={60} placeholder={placeholder} autoComplete="off" onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onEnter?.(); } if (e.key === "Escape") onChange(""); }} />
        {value ? <button type="button" aria-label="Clear the search" onClick={() => { onChange(""); ref.current?.focus(); }}><X size={20} strokeWidth={2.2} aria-hidden="true" /></button> : null}
      </div>
    </div>
  );
}

/** Type or pick any kind of business. What is typed counts even when it is not in the list. */
export function KindField({ label, value, onChange }: { label: string; value: string; onChange: (name: string) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(-1);
  const exact = kinds.some((x) => x.name === value);
  const list = exact ? kinds : findKinds(value);
  const pick = (name: string) => { onChange(name); setOpen(false); setAt(-1); };
  const move = (to: number) => { const n = (to + list.length) % list.length; setOpen(true); setAt(n); requestAnimationFrame(() => document.getElementById(`${id}-${n}`)?.scrollIntoView({ block: "nearest" })); };
  return (
    <div className="fm-field fm-kind" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(false); setAt(-1); } }}>
      <label htmlFor={id}>{label}</label>
      <div>
        <span><Search size={22} strokeWidth={2.2} aria-hidden="true" /></span>
        <input
          id={id} role="combobox" aria-expanded={open && list.length > 0} aria-controls={`${id}-list`} aria-autocomplete="list" aria-activedescendant={open && at >= 0 ? `${id}-${at}` : undefined}
          value={value} maxLength={40} placeholder="Hotel, salon, factory" autoComplete="off"
          onFocus={(e) => { e.target.select(); setOpen(true); }} onClick={() => setOpen(true)}
          onChange={(e) => { onChange(e.target.value); setOpen(true); setAt(-1); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && list.length) { e.preventDefault(); move(at + 1); }
            else if (e.key === "ArrowUp" && list.length) { e.preventDefault(); move(at < 0 ? -1 : at - 1); }
            else if (e.key === "Enter") { e.preventDefault(); if (open && at >= 0) pick(list[at].name); else setOpen(false); }
            else if (e.key === "Escape") setOpen(false);
          }}
        />
        <button type="button" tabIndex={-1} aria-label={open ? "Close the list" : "Show every kind of business"} onClick={() => setOpen(!open)}><ChevronDown size={21} strokeWidth={2.2} aria-hidden="true" /></button>
      </div>
      <ul id={`${id}-list`} role="listbox" aria-label={label} hidden={!open || !list.length}>
        {list.map((x, i) => <li key={x.name} id={`${id}-${i}`} role="option" aria-selected={x.name === value} className={i === at ? "is-at" : undefined} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(x.name)}><x.icon size={22} strokeWidth={2.2} aria-hidden="true" />{x.name}</li>)}
      </ul>
      {open && !list.length ? <small>Not in our list, and that&apos;s fine. We build for any business.</small> : null}
    </div>
  );
}
