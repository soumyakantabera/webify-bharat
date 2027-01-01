import Link from "next/link";
import { cities } from "@/lib/cities";
import { CITY_XY, INDIA } from "@/lib/india-map";

/** Cities whose name sits on the left, so it clears a neighbour. */
const LABEL_LEFT = new Set(["bengaluru", "srinagar", "shimla", "gandhinagar", "amaravati"]);

/**
 * India with one dot per city page, and lines from Kolkata, where the team is.
 * Outline and positions come from lib/india-map.ts (scripts/brand/build_map.py).
 */
export function IndiaDotMap({ active, className, linkDots = true, credit = true }: { active?: string; className?: string; linkDots?: boolean; credit?: boolean }) {
  const [hx, hy] = CITY_XY.kolkata;
  const named = new Set(active ? [active, "kolkata"] : ["kolkata", "delhi", "mumbai", "bengaluru", "chennai", "srinagar", "dispur", "port-blair"]);
  const lines = cities.filter((c) => c.slug !== "kolkata" && (!active || active === "kolkata" || active === c.slug));
  return (
    <>
      <svg viewBox={`0 0 ${INDIA.w} ${INDIA.h}`} className={`im${className ? ` ${className}` : ""}`} role={linkDots ? "group" : "img"} aria-label={`Map of India with the ${cities.length} cities we have pages for, all served from Kolkata`}>
        <defs>
          <linearGradient id="im-g" x1="0" x2="1" y1="0" y2="1"><stop className="im-t0" /><stop offset="1" className="im-t1" /></linearGradient>
          <linearGradient id="im-a" gradientUnits="userSpaceOnUse" x1="0" x2={INDIA.w}><stop className="im-a0" /><stop offset="1" className="im-a1" /></linearGradient>
          <pattern id="im-p" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5.5" cy="5.5" r="1.5" className="im-lat" /></pattern>
        </defs>
        <path d={INDIA.d} className="im-land" />
        <path d={INDIA.d} className="im-dots" />
        {lines.map((c) => {
          const [x, y] = CITY_XY[c.slug];
          const lift = Math.hypot(x - hx, y - hy) * 0.2;
          return <path key={c.slug} d={`M${hx} ${hy}Q${(x + hx) / 2} ${(y + hy) / 2 - lift} ${x} ${y}`} className="im-arc" />;
        })}
        {cities.map((c) => {
          const [x, y] = CITY_XY[c.slug];
          const left = x > INDIA.w * 0.74 || LABEL_LEFT.has(c.slug);
          const dot = (
            <g className={c.slug === "kolkata" ? "is-hub" : active === c.slug ? "is-active" : undefined}>
              <circle cx={x} cy={y} r="16" fill="transparent" />
              <circle cx={x} cy={y} r={c.slug === "kolkata" || active === c.slug ? 8 : 5.5} className="im-dot" />
              {named.has(c.slug) ? <text x={left ? x - 12 : x + 12} y={y + 6} textAnchor={left ? "end" : "start"} className="im-label">{c.name}</text> : null}
            </g>
          );
          return linkDots ? <Link key={c.slug} href={`/cities/${c.slug}`} aria-label={c.name}><title>{c.name}</title>{dot}</Link> : <g key={c.slug}><title>{c.name}</title>{dot}</g>;
        })}
      </svg>
      {credit ? <p className="im-credit">Outline: MapSVG, CC BY 4.0. For illustration only.</p> : null}
    </>
  );
}
