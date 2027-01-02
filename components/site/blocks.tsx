import { Check } from "lucide-react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { blocks, getBlock, type BlockSlug } from "@/lib/blocks";
import { BUILD_ROUTES } from "@/lib/build-routes";
import { EXAMPLE } from "@/lib/examples";
import type { DayMoment } from "@/lib/industries";
import { registrations } from "@/lib/registrations";

/** Tables and small diagrams shared by the inner pages. */

/** A day as a timeline: time, what happens, which part does it. */
export function DayLine({ day }: { day: DayMoment[] }) {
  return (
    <ol className="bt-day">
      {day.map((m) => {
        const b = getBlock(m.block);
        return <li key={m.time}><time>{m.time}</time><p>{m.scene}</p>{b ? <Link href={`/systems/${b.slug}`}><Icon name={b.icon} size={17} />{b.name}</Link> : null}</li>;
      })}
    </ol>
  );
}

/** The same hours twice: today on the plain side, with a system on the coloured side. */
export function DayTable({ rows }: { rows: { time: string; before: string; after: string }[] }) {
  return (
    <table className="dt">
      <thead><tr><th scope="col">Time</th><th scope="col">Today</th><th scope="col">With your system</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.time}><th scope="row">{r.time}</th><td>{r.before}</td><td><Check size={24} strokeWidth={2.8} aria-hidden="true" /><span className="sr-only">With your system: </span>{r.after}</td></tr>)}</tbody>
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

const num = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Our fee and the government's, to scale. Amounts come from lib/registrations.ts. */
export function FeeBars({ slugs = ["gst", "udyam", "iec"] }: { slugs?: string[] }) {
  const items = registrations.filter((r) => slugs.includes(r.slug));
  const max = Math.max(...items.map((r) => num(r.ourFee) + num(r.govFee)));
  return (
    <div className="bt-fees">
      <ul className="vz-key"><li><i className="c-blue" />Our fee</li><li><i className="c-ochre" />Government fee, paid in your name</li></ul>
      <table>
        <thead><tr><th scope="col">Filing</th><th scope="col"><span className="sr-only">To scale</span></th><th scope="col">Our fee</th><th scope="col">On Starter</th><th scope="col">Government</th></tr></thead>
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
    </div>
  );
}

const ROUTES: Record<string, string> = {
  prototype: `${EXAMPLE.restaurant.name} takes direct orders on a system close to our restaurant one`,
  scratch: `${EXAMPLE.traders.name} has a price list per dealer that no app handles`,
  "open-source": "A workshop wants ERPNext, with its own job card on top",
  budget: `${EXAMPLE.kirana.name} needs billing and stock, and nothing unusual`,
  "your-tools": `${EXAMPLE.clinic.name} already runs on Google Workspace`,
};

/** The five ways to build, as one open list: when it suits you, an example, and the cost. */
export function BuildRoutes() {
  return (
    <ul className="br">
      {BUILD_ROUTES.map((r) => (
        <li key={r.slug}>
          <Icon name={r.icon} size={46} />
          <div><h3>{r.name}</h3><p>{r.when}</p></div>
          <p>{ROUTES[r.slug]}</p>
          <b>{r.cost}</b>
        </li>
      ))}
    </ul>
  );
}
