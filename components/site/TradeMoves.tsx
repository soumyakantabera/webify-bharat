import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Parts } from "@/components/site/blocks";
import { Tabs } from "@/components/site/Tabs";
import { TradeView } from "@/components/site/Trades";
import { AccessView } from "@/components/site/views";
import { trades } from "@/lib/trades";

const HUE: Record<string, string> = { coaching: "blue", clinic: "steel", exporter: "teal", manufacturer: "slate", office: "indigo", "real-estate": "indigo", restaurant: "steel", kirana: "teal" };
const SORTED = [...trades].sort((a, b) => a.name.localeCompare(b.name));

/** Eight kinds of business in alphabetical order. `show` decides what the page is about: a better day, what comes next, or the parts. */
export function TradeMoves({ show }: { show: "organise" | "grow" | "parts" }) {
  return (
    <div className="tm">
      <Tabs side label="Kind of business" items={SORTED.map((t) => ({
        id: `for-${t.slug}`, name: t.name, icon: <Icon name={t.icon} size={28} />,
        body: (
          <div className={`mp hue-${HUE[t.slug]}`}>
            <div>
              <h3>{show === "grow" ? "Where it could go next" : t.pain}</h3>
              <ul>{(show === "grow" ? t.grow : t.organise).map((x) => <li key={x}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{x}</li>)}</ul>
              <Link href={t.industry ? `/industries/${t.industry}#prototype` : "/systems/team"} className="hue-btn">{t.industry ? "Try this system" : "See the staff portal"}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link>
            </div>
            {show === "parts" ? <figure className="nx-view"><figcaption><strong>Parts it starts with</strong><span>{t.blocks.length} of 11</span></figcaption><Parts on={t.blocks} label={`Parts for ${t.name}`} /></figure> : t.industry ? <TradeView slug={t.industry} /> : <AccessView />}
          </div>
        ),
      }))} />
    </div>
  );
}
