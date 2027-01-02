import { Arw } from "@/components/Glyph";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { IndustryPage } from "@/lib/industries";

/** Neighbours differ when the tiles are in alphabetical order. */
const TRADE_HUE: Record<string, string> = { retail: "hue-teal", restaurant: "hue-indigo", healthcare: "hue-steel", education: "hue-blue", manufacturing: "hue-indigo", exporters: "hue-teal", "real-estate": "hue-steel" };

/** Industry hub tile (§9.8): photo card with the industry colour band. */
export function IndustryTile({ ind, headingLevel = "h3" }: { ind: IndustryPage; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link href={`/industries/${ind.slug}`} className={`industry-tile ${TRADE_HUE[ind.slug] ?? "hue-slate"}`}>
      <span className="industry-tile-band" aria-hidden="true" />
      <span className="industry-tile-body">
        <span className="industry-tile-icon">
          <Icon name={ind.icon} size={22} />
        </span>
        <H className="industry-tile-name">{ind.name}</H>
        <span className="industry-tile-line">{ind.oneLine}</span>
        <span className="industry-tile-more">See how we'd build it <Arw /></span>
      </span>
    </Link>
  );
}
