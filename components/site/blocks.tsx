import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Badge, Slab, Tile } from "@/components/site/glass";
import { hueFor } from "@/lib/section-icons";
import { blocks, getBlock, type BlockSlug } from "@/lib/blocks";
import { BUILD_ROUTES } from "@/lib/build-routes";
import type { ChannelSet } from "@/lib/channels";
import { EXAMPLE } from "@/lib/examples";
import type { DayMoment } from "@/lib/industries";
import { registrations } from "@/lib/registrations";

/** Tables and small diagrams shared by the inner pages. */

/** Problem on the left, what we build on the right. */
export function PairTable({ head, rows }: { head: [string, string]; rows: { a: ReactNode; b: ReactNode; href?: string; link?: string }[] }) {
  return (
    <table className="bt-pair">
      <thead><tr><th scope="col">{head[0]}</th><th scope="col">{head[1]}</th></tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}><th scope="row">{r.a}</th><td>{r.b}{r.href ? <> <Link href={r.href}>{r.link}</Link></> : null}</td></tr>)}</tbody>
    </table>
  );
}

/** A day as a timeline: time, what happens, which part does it. */
export function DayLine({ day }: { day: DayMoment[] }) {
  return (
    <ol className="bt-day">
      {day.map((m) => {
        const b = getBlock(m.block);
        return <li key={m.time}>{b ? <Badge icon={b.icon} hue={hueFor(b.slug)} /> : null}<time>{m.time}</time><p>{m.scene}</p>{b ? <Link href={`/systems/${b.slug}`}><Icon name={b.icon} size={17} />{b.name}</Link> : null}</li>;
      })}
    </ol>
  );
}

/** How a rented channel's costs stack up step by step, next to owning the channel. */
export function Climb({ set }: { set: ChannelSet }) {
  return (
    <div className="bt-climb">
      <Slab icon="TrendUp" hue="brick" title={set.rentLabel} text={set.keep}>
        <ol>
          {set.stages.map((s, i) => (
            <li key={s.name}>
              <div aria-hidden="true">{set.stages.slice(0, i + 1).reverse().map((x, k) => <i key={x.name} className={k ? undefined : "is-new"}>{x.name}</i>)}</div>
              <strong>{s.name}</strong>
              <span>{s.detail}</span>
            </li>
          ))}
        </ol>
      </Slab>
      <Tile icon="Key" hue="green" title={set.ownLabel} solid>
        <ul>{set.own.map((o) => <li key={o}><Check size={18} strokeWidth={2.25} aria-hidden="true" />{o}</li>)}</ul>
      </Tile>
    </div>
  );
}

/** Same hours, before and after. */
export function DayTable({ rows }: { rows: { time: string; before: string; after: string }[] }) {
  return (
    <table className="bt-hours">
      <thead><tr><th scope="col">Time</th><th scope="col">Today</th><th scope="col">With your system</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.time}><th scope="row">{r.time}</th><td>{r.before}</td><td><Check size={17} strokeWidth={2.25} aria-hidden="true" />{r.after}</td></tr>)}</tbody>
    </table>
  );
}

/** The parts a system can include, with the ones this business starts with filled in. */
export function Parts({ on, label }: { on: BlockSlug[]; label: string }) {
  return (
    <ul className="bt-parts" aria-label={label}>
      {blocks.map((b) => {
        const is = on.includes(b.slug);
        return <li key={b.slug} className={is ? "is-on" : undefined}><Link href={`/systems/${b.slug}`}><Icon name={b.icon} size={20} />{b.short}{is ? <span className="sr-only"> (included)</span> : null}</Link></li>;
      })}
    </ul>
  );
}

export function TagGrid({ items }: { items: string[] }) {
  return <ul className="bt-tags">{items.map((i) => <li key={i}><Check size={17} strokeWidth={2.25} aria-hidden="true" />{i}</li>)}</ul>;
}

const num = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Our fee and the government's, to scale. Amounts come from lib/registrations.ts. */
export function FeeBars({ slugs = ["gst", "udyam", "iec"] }: { slugs?: string[] }) {
  const items = registrations.filter((r) => slugs.includes(r.slug));
  const max = Math.max(...items.map((r) => num(r.ourFee) + num(r.govFee)));
  return (
    <Slab icon="Receipt" hue="ochre" title={items.length > 1 ? "What each filing costs" : "What this filing costs"} note={null} className="bt-fees">
      <ul className="vz-key"><li><i className="c-blue" />Our fee</li><li><i className="c-ochre" />Government fee, paid in your name</li></ul>
      <table>
        <thead><tr><th scope="col">Filing</th><th scope="col"><span className="sr-only">To scale</span></th><th scope="col">Our fee</th><th scope="col">On a plan</th><th scope="col">Government</th></tr></thead>
        <tbody>
          {items.map((r) => (
            <tr key={r.slug}>
              <th scope="row">{r.name}</th>
              <td aria-hidden="true"><span><i className="c-blue" style={{ width: `${(num(r.ourFee) / max) * 100}%` }} />{num(r.govFee) ? <i className="c-ochre" style={{ width: `${(num(r.govFee) / max) * 100}%` }} /> : null}</span></td>
              <td>{r.ourFee}</td><td>{r.planFee ?? "Same"}</td><td>{r.govFee}</td>
            </tr>
          ))}
        </tbody>
        {items.length > 1 ? <tfoot><tr><th scope="row">All {items.length}</th><td /><td>{inr(items.reduce((t, r) => t + num(r.ourFee), 0))}</td><td>{inr(items.reduce((t, r) => t + num(r.planFee ?? r.ourFee), 0))}</td><td>{inr(items.reduce((t, r) => t + num(r.govFee), 0))}</td></tr></tfoot> : null}
      </table>
      <p className="v-note">Payment gateway fees are separate and billed by the provider.</p>
    </Slab>
  );
}

const ROUTES: [string, string, string, string][] = [
  ["Your needs are standard and the budget is tight", `${EXAMPLE.kirana.name}: billing and stock`, "Zoho or Odoo, set up properly", "budget"],
  ["You already run on Google or Microsoft", `${EXAMPLE.clinic.name}: on Google Workspace`, "Build around the tools you have", "your-tools"],
  ["You work in a way no app handles", `${EXAMPLE.traders.name}: a price list per dealer`, "A custom build", "scratch"],
  ["You're close to one of our prototypes", `${EXAMPLE.restaurant.name}: direct ordering`, "Adapt the prototype", "prototype"],
];

/** Build or buy, as four if-then lines. */
export function RouteTable() {
  return (
    <ul className="bt-routes">
      {ROUTES.map(([when, eg, then, slug]) => {
        const r = BUILD_ROUTES.find((x) => x.slug === slug)!;
        return (
          <li key={slug}>
            <div><strong>{when}</strong><span>{eg}</span></div>
            <ArrowRight size={22} strokeWidth={1.75} aria-hidden="true" />
            <Link href={r.href}><Icon name={r.icon} size={20} /><span><strong>{then}</strong>{r.cost.replace(" — ", ": ")}</span></Link>
          </li>
        );
      })}
    </ul>
  );
}
