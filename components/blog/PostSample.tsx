import type { ReactNode } from "react";
import { AiView, CampaignView, ChatView, ConnectView, InvoiceView, LocalView, PayFlow, PulseView, ScopeView, SearchView, StoreView } from "@/components/site/views";
import { TradeView } from "@/components/site/Trades";
import { KeepEnquiry, KeepOrder } from "@/components/try/KeepMore";
import { getStage } from "@/lib/offers";

const starter = getStage("starter")!;

/** The working sample that shows what each guide talks about: a line to lead in, and the sample. */
export const POST_SAMPLE: Record<string, [string, ReactNode]> = {
  "website-growth": ["What a searcher sees when your page says it plainly", <SearchView key="s" kind="kirana" />],
  "google-business-profile-india": ["The same shop, with its profile filled in and left empty", <LocalView key="s" trade="retail" />],
  "local-seo-near-me-india": ["A search near you, on the map", <LocalView key="s" />],
  "hindi-hinglish-business-website": ["A clinic's search result, in plain words", <SearchView key="s" kind="clinic" />],
  "upi-payment-gateway-msme": ["Where a week of payments goes with a gateway", <PayFlow key="s" />],
  "razorpay-vs-cashfree-vs-payu": ["Two gateways, one bank account", <PayFlow key="s" />],
  "payment-trends": ["A reorder that ends in one payment button", <StoreView key="s" />],
  "whatsapp-business-api-india": ["A booking the system handles by itself", <ChatView key="s" />],
  "whatsapp-automation": ["One message, only to people who agreed to it", <CampaignView key="s" />],
  "clinic-whatsapp-appointments-india": ["A clinic's day, with open slots showing", <TradeView key="s" slug="healthcare" />],
  "justdial-vs-own-website": ["Your own numbers: paid leads and your own page", <KeepEnquiry key="s" app="A directory lead" own="Your own website" />],
  "zomato-commission-vs-own-ordering": ["Your own numbers: one order, two ways", <KeepOrder key="s" app="A delivery app" own="Your own ordering" />],
  "website-cost-india-2026": ["What a written scope looks like", <ScopeView key="s" plan={starter.name} setup={starter.setup} monthly={starter.monthly} />],
  "gst-website-quote-india": ["An invoice with the tax split done for you", <InvoiceView key="s" />],
  "gst-compliance": ["A sale that makes its own invoice", <InvoiceView key="s" />],
  "analytics-guide": ["A week on one screen", <PulseView key="s" />],
  "business-growth": ["One record, every tool", <ConnectView key="s" />],
  "bing-places-copilot-india": ["How an assistant answers when your details are clear", <AiView key="s" trade="retail" />],
};
