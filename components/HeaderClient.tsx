"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; badge: ReactNode };

function current(pathname: string, to: string) {
  const here = pathname.replace(/\/$/, "");
  return here === to || here.startsWith(`${to}/`) ? ("page" as const) : undefined;
}

export default function HeaderClient({ logo, links, menu, cta }: { logo: ReactNode; links: Item[]; menu: Item[]; cta: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nx-header site-header">
      <div className="nx-bar">
        <Link href="/" className="nx-home" aria-label="Webify Bharat home">
          {logo}
        </Link>
        <nav className="nx-nav" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(pathname, l.href)}>
              {l.badge}
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nx-header-end">
          {cta}
          <button ref={button} type="button" className="nx-burger" aria-expanded={open} aria-controls="nx-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={open ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 14h14"} />
            </svg>
          </button>
        </div>
      </div>
      <nav id="nx-menu" className="nx-menu" aria-label="Menu" hidden={!open}>
        <div className="nx-menu-grid">
          {menu.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(pathname, l.href)} onClick={() => setOpen(false)}>
              {l.badge}
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
