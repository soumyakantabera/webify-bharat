import { AccessView, ChatView, ConnectView, FilingView, InvoiceView, MailView, PayFlow, PipelineView, PulseView, SearchView, StoreView } from "@/components/site/views";
import { addons } from "@/lib/offers";
import type { Block, BlockSlug } from "@/lib/blocks";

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

