import { Bike, BookUser, ShoppingCart } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { CostChart } from "@/components/site/CostChart";
import { Section } from "@/components/site/sections";
import { LinkTiles } from "@/components/site/Tiles";
import { TradeMoves } from "@/components/site/TradeMoves";
import { TradeView } from "@/components/site/Trades";
import { AiView, LocalView, PulseView } from "@/components/site/views";
import { PageHero } from "@/components/tiles";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { getPath } from "@/lib/paths";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("grow");

const MOVES = [
  { name: "Direct orders", text: "Regulars order from you. Keep the apps for new customers.", icon: "ShoppingBag", href: "/systems/store", hue: "blue" },
  { name: "Sell abroad", text: "Card payments in the buyer's currency. VAT through a registered agent.", icon: "GlobeHemisphereWest", href: "/systems/pay", hue: "teal" },
  { name: "Dealer portal", text: "Each dealer sees their own prices and dues.", icon: "Factory", href: "/industries/manufacturing", hue: "indigo" },
  { name: "Less typing", text: "Reminders, follow-ups and payment links go out by themselves.", icon: "Lightning", href: "/systems/chat", hue: "steel" },
  { name: "One screen for you", text: "The three to five numbers you actually ask about.", icon: "ChartLineUp", href: "/systems/pulse", hue: "slate" },
  { name: "A new city or branch", text: "Pages and map listings for every address.", icon: "MapPin", href: "/marketing/local", hue: "steel" },
  { name: "Tools that talk", text: "Tally, Zoho, Shiprocket and Google Sheets, connected.", icon: "PlugsConnected", href: "/systems/connect", hue: "indigo" },
];

const RENT_OWN = [
  { icon: Bike, name: "Food delivery apps", keep: "Keep them for new diners who find you there.", own: "Give regulars a direct menu and WhatsApp orders." },
  { icon: ShoppingCart, name: "Marketplaces", keep: "Keep them for first orders from strangers.", own: "Bring repeat buyers to your own store, at your own prices." },
  { icon: BookUser, name: "Directories and lead apps", keep: "Keep a listing where it still brings new enquiries.", own: "People who search your name land on your site and your WhatsApp." },
];

export default function Grow() {
  const path = getPath("grow")!;
  const business = getStage("business")!;
  return (
    <Layout cta={{ title: "Tell us what's working. We'll build what's next.", message: path.waMessage, label: path.cta, path: "grow" }}>
      <BreadcrumbLd seoKey={"grow"} />
      <PageHero
        title="Get more customers, and keep more of what they pay."
        sub="Direct orders, dealer portals, payments from abroad and marketing, built on top of what already sells."
        cta={<WhatsAppCTA message={path.waMessage} context="hero" path="grow" label={path.cta} />}
        visual={<TradeView slug="restaurant" />}
      />

      <Section id="moves" title="Where you could grow next">
        <LinkTiles items={MOVES} />
      </Section>

      <Section id="rent-vs-own" title="Keep the apps for new customers, not for regulars" tone="mist" lead="Put in your own numbers to see what the commission on regulars costs.">
        <CostChart plan={business.name} monthly={business.monthlyAmount} setup={business.setup} />
        <ul className="hd is-after">{RENT_OWN.map((r) => <li key={r.name}><r.icon size={42} strokeWidth={2.2} aria-hidden="true" /><p><strong>{r.name}</strong>{r.keep}</p><div><strong>{r.own}</strong></div></li>)}</ul>
      </Section>

      <Section id="dashboard" title="See the week on one screen" side lead={<>Enquiries, collections and what&apos;s stuck: what you&apos;d ask your manager for. <Link href="/systems/pulse">About the owner&apos;s screen</Link>.</>}>
        <PulseView />
      </Section>

      <Section id="get-found" title="Be found on the map and in AI answers" tone="mist" lead={<>Two of the five ways customers find you. <Link href="/marketing">See all five</Link>.</>}>
        <div className="city-try"><LocalView trade="retail" /><AiView trade="education" /></div>
        <div className="sec-ask"><WhatsAppCTA message={WA_MSG.marketing} context="get-found" label="Help me get found" /></div>
      </Section>

      <Section id="by-type" title="What growing could look like for you" lead="Starting points. Yours will be different.">
        <TradeMoves show="grow" />
      </Section>
    </Layout>
  );
}
