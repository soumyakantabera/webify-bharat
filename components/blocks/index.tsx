import { Arw } from "@/components/Glyph";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { AccessView, ChatView, ConnectView, FilingView, InvoiceView, MailView, PayFlow, PipelineView, PulseView, SearchView, StoreView } from "@/components/site/views";
import { addons } from "@/lib/offers";
import type { Block, BlockSlug } from "@/lib/blocks";
import { glossify } from "@/components/clarity/glossify";

export { BlockFilterGrid } from "./BlockFilterGrid";

/** BlockTile (content-plan §6.6): icon, name, "Built for you to…", two tailoring chips. */
export function BlockTile({ block, headingLevel = "h3" }: { block: Block; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link href={`/systems/${block.slug}`} className="block-tile" style={{ ["--accent" as string]: `var(${block.colour})` }}>
      <span className="block-tile-icon">
        <Icon name={block.icon} size={28} />
      </span>
      <H className="block-tile-name">{block.name}</H>
      <span className="block-tile-line">{glossify(block.oneLiner)}</span>
      <span className="block-tile-chips">
        {block.capabilities.slice(0, 2).map((c) => (
          <span key={c}>{c}</span>
        ))}
      </span>
      <span className="block-tile-more" aria-hidden="true">
        Explore <Arw />
      </span>
    </Link>
  );
}

/** The sample screen for each part's page. */
export function BlockSignature({ slug }: { slug: BlockSlug }) {
  switch (slug) {
    case "site":
      return <SearchView kind="clinic" />;
    case "store":
      return <StoreView />;
    case "pay":
      return <PayFlow />;
    case "chat":
      return <ChatView />;
    case "pulse":
      return <PulseView />;
    case "ledger":
      return <InvoiceView />;
    case "file":
      return <FilingView />;
    case "desk":
      return <PipelineView />;
    case "team":
      return <AccessView />;
    case "workspace":
      return <MailView />;
    case "connect":
      return <ConnectView />;
  }
}

/** Pricing note for a block, with add-on amounts read from lib/offers.ts (§9.7 #6). */
export function blockPricingNote(block: Block) {
  const addon = block.pricing.addon ? addons.find((a) => a.slug === block.pricing.addon!.slug) : undefined;
  return {
    included: block.pricing.included,
    addon: addon ? `On ${block.pricing.addon!.on}: ${addon.name} add-on, ${addon.price}${addon.kind === "monthly" && !/\//.test(addon.price) ? " a month" : ""}.` : null,
  };
}

