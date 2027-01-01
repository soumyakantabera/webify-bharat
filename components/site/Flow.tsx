import { sankey, sankeyJustify } from "d3-sankey";
import type { ReactNode } from "react";
import { Badge } from "@/components/site/glass";
import type { Hue } from "@/lib/section-icons";

/** Series colours: s1 blue, s2 green, s3 ochre, s4 brick, s5 ink. They switch to lighter steps on dark glass (theme.css). */
export type Series = "s1" | "s2" | "s3" | "s4" | "s5";
type Node = { id: string; name: string; c: Series; note?: string };
type Link = { source: string; target: string; value: number };

/**
 * A flow chart with three columns. Band height is proportional to value (d3-sankey).
 * Drawn on the server; labels are HTML, so they stay readable on phones.
 */
export function Flow({ id, nodes, links, height = 300, format, label }: { id: string; nodes: Node[]; links: Link[]; height?: number; format: (v: number) => string; label: string }) {
  const graph = sankey<Node, Link>()
    .nodeId((d) => d.id)
    .nodeAlign(sankeyJustify)
    .nodeWidth(1.1)
    .nodePadding(26)
    .nodeSort(null)
    .linkSort(null)
    .extent([[0, 10], [100, height - 10]])({ nodes: nodes.map((n) => ({ ...n })), links: links.map((l) => ({ ...l })) });
  // Each band is a filled shape, not a thick line, so it keeps its edges when the chart stretches.
  const band = (x0: number, a: number, x1: number, b: number, w: number) => {
    const m = (x0 + x1) / 2, h = w / 2;
    return `M${x0} ${a - h}C${m} ${a - h} ${m} ${b - h} ${x1} ${b - h}V${b + h}C${m} ${b + h} ${m} ${a + h} ${x0} ${a + h}Z`;
  };
  return (
    <div className="fl" style={{ height }} role="img" aria-label={label}>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          {graph.links.map((l, i) => {
            const s = l.source as typeof graph.nodes[number];
            const t = l.target as typeof graph.nodes[number];
            return (
              <linearGradient key={i} id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1={s.x1} x2={t.x0} y1="0" y2="0">
                <stop offset="0" style={{ stopColor: `var(--${s.c})` }} stopOpacity="0.5" />
                <stop offset="1" style={{ stopColor: `var(--${t.c})` }} stopOpacity="0.34" />
              </linearGradient>
            );
          })}
        </defs>
        {graph.links.map((l, i) => {
          const s = l.source as typeof graph.nodes[number];
          const t = l.target as typeof graph.nodes[number];
          return <path key={i} d={band(s.x1 ?? 0, l.y0 ?? 0, t.x0 ?? 0, l.y1 ?? 0, Math.max(1.5, l.width ?? 1))} fill={`url(#${id}-${i})`} />;
        })}
        {graph.nodes.map((n) => (
          <rect key={n.id} x={n.x0} y={n.y0} width={(n.x1 ?? 0) - (n.x0 ?? 0)} height={Math.max(2, (n.y1 ?? 0) - (n.y0 ?? 0))} style={{ fill: `var(--${n.c})` }} />
        ))}
      </svg>
      {graph.nodes.map((n) => {
        const end = (n.x1 ?? 0) > 99;
        const thin = (n.y1 ?? 0) - (n.y0 ?? 0) < 38;
        return (
          <span key={n.id} className={`fl-n${end ? " is-end" : ""}${thin ? " is-thin" : ""}`} aria-hidden="true" style={{ top: ((n.y0 ?? 0) + (n.y1 ?? 0)) / 2, ...(end ? { right: "2.6%" } : { left: `${(n.x1 ?? 0) + 1.5}%` }) }}>
            {n.name}
            <b>{n.note ?? format(n.value ?? 0)}</b>
          </span>
        );
      })}
    </div>
  );
}

/** The shared slab for every sample screen and chart: coloured glass with the content in its well. */
export function View({ title, icon, hue = "blue", note = "Sample data", children, className }: { title: ReactNode; icon?: string; hue?: Hue; note?: string | null; children: ReactNode; className?: string }) {
  return (
    <figure className={`vw slab h-${hue}${className ? ` ${className}` : ""}`}>
      <figcaption className="slab-head">{icon ? <Badge icon={icon} size="lg" /> : null}<strong className="slab-title">{title}</strong>{note ? <span className="slab-note">{note}</span> : null}</figcaption>
      <div className="slab-well">{children}</div>
    </figure>
  );
}
