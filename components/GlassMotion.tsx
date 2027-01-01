"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Glass motion (DESIGN.md, section 13). Slabs below the fold start frosted and
 * clear once, when they come into view; their charts then draw themselves.
 * The styles are in app/slabs.css, section 12. Without this script everything is simply visible.
 */
export default function GlassMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    // The first screen plays from CSS alone; once it has, mark the page settled.
    const root = document.documentElement;
    root.classList.remove("is-settled");
    timers.push(window.setTimeout(() => root.classList.add("is-settled"), 2200));
    const fold = innerHeight * 0.92;
    const waiting = [...document.querySelectorAll<HTMLElement>("main .slab, main .bt-fees")].filter((el) => el.getBoundingClientRect().top > fold);
    waiting.forEach((el) => el.classList.add("is-frosted"));
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.classList.replace("is-frosted", "is-clear");
          // Leave no animation behind, so the slab is plain content again (and captures cleanly).
          timers.push(window.setTimeout(() => target.classList.remove("is-clear"), 2200));
          seen.unobserve(target);
        }
      },
      // The tall top margin counts slabs that a jump link or the End key skipped past.
      { rootMargin: "99999px 0px -12% 0px" },
    );
    waiting.forEach((el) => seen.observe(el));

    return () => {
      seen.disconnect();
      timers.forEach(clearTimeout);
      waiting.forEach((el) => el.classList.remove("is-frosted", "is-clear"));
    };
  }, [pathname]);

  return null;
}
