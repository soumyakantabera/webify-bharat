import { Landmark, Megaphone, MessageCircle, MapPin, Sparkles, Wallet, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { FaqList } from "@/components/FaqList";
import { Section } from "@/components/site/sections";
import { Tabs } from "@/components/site/Tabs";
import { LinkTiles } from "@/components/site/Tiles";
import { PageHero } from "@/components/tiles";
import { AdsView, AiView, CampaignView, EnquiryFlow, LocalView, ReportView, SearchView } from "@/components/site/views";
import { pageMetadata } from "@/lib/page-seo";
import { REACH_HUB_FAQS, REACH_HUE, REACH_LINE, REACH_WHY, reachServices } from "@/lib/reach";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("marketing");

const ic = { size: 30, strokeWidth: 2.2, "aria-hidden": true } as const;
const SIDE = [
  { id: "on-the-map", name: "On the map", icon: <MapPin {...ic} />, title: "“Near me” opens the map first", lines: ["Your profile filled in, with photos and hours", "The same name and address on every listing", "An honest way to ask happy customers for a review"], href: "/marketing/local", more: "More on maps", view: <LocalView trade="restaurant" /> },
  { id: "ai-visibility", name: "In AI answers", icon: <Sparkles {...ic} />, title: "Assistants repeat what they can check", lines: ["They look for businesses they can describe with confidence", "They trust the same details everywhere, clearly written", "We make your pages clear and answer-ready, then check every month. Nobody can promise a mention"], href: "/marketing/ai-visibility", more: "More on AI answers", view: <AiView /> },
  { id: "in-ads", name: "In ads", icon: <Megaphone {...ic} />, title: "Every rupee traced to an enquiry", lines: ["Ads by city, area and what people type", "They land on your page or your WhatsApp", "Money moves from weak ads to strong ones"], href: "/marketing/ads", more: "More on ads", view: <AdsView /> },
  { id: "on-whatsapp", name: "On WhatsApp", icon: <MessageCircle {...ic} />, title: "Bring back people who already like you", lines: ["Only to customers who agreed to hear from you", "Festival and season offers, planned ahead", "One word stops the messages"], href: "/marketing/campaigns", more: "More on campaigns", view: <CampaignView /> },
];

export default function MarketingHub() {
  return (
    <Layout cta={{ title: "Tell us where you want to be found.", message: WA_MSG.marketing, label: "Help me get found" }}>
      <BreadcrumbLd seoKey={"marketing"} />
      <PageHero
        title="Get found on Google, maps, ads and AI."
        sub="Get found, then keep them: every enquiry lands on your WhatsApp and in your own customer list."
        cta={<WhatsAppCTA message={WA_MSG.marketing} context="hero" label="Help me get found" />}
        visual={<SearchView kind="kirana" />}
      />

      <Section id="services" title="Five ways customers find you" lead={`${REACH_WHY} Take one, or combine them.`}>
        <LinkTiles items={reachServices.map((r) => ({ href: `/marketing/${r.slug}`, icon: r.icon, name: r.short, text: r.promise, hue: REACH_HUE[r.slug], price: REACH_LINE[r.slug] }))} />
      </Section>

      <Section id="maps" title="See it from your customer's side" tone="navy" lead="Four samples you can use. Choose one and tap around.">
        <div className="vt-tabs">
          <Tabs label="Where customers see you" items={SIDE.map((s) => ({
            id: s.id, name: s.name, icon: s.icon,
            body: (
              <div className="tv">
                <div><h3>{s.title}</h3><ul>{s.lines.map((l) => <li key={l}><Check size={22} strokeWidth={2.6} aria-hidden="true" />{l}</li>)}</ul><Link href={s.href}>{s.more}</Link></div>
                {s.view}
              </div>
            ),
          }))} />
        </div>
      </Section>

      <Section id="connects" title="Every enquiry, from first search to order" lead="They find you, message you on WhatsApp, and land in your customer list. You see which place brought them.">
        <EnquiryFlow />
      </Section>

      <Section id="report" title="A short report you'll actually read" tone="mist" side lead="Once a month: where enquiries came from, what people typed, and what we do next.">
        <ReportView />
      </Section>

      <Section id="pay-for" title="What you pay us, and what you pay them" lead={<>Two separate bills, so you always know which is which. <Link href="/pricing#reach">All marketing prices</Link>.</>}>
        <div className="ow">
          <article className="hue-teal">
            <Wallet size={54} strokeWidth={2.1} aria-hidden="true" />
            <h3>Our fee, from ₹8,000 a month</h3>
            <ul>{["Planning, running and reporting", "Business plans include Google profile posts", "Command plans include AI basics", "Stop any time with 30 days' notice"].map((l) => <li key={l}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{l}</li>)}</ul>
          </article>
          <article className="hue-slate">
            <Landmark size={54} strokeWidth={2.1} aria-hidden="true" />
            <h3>Ad and message charges, straight to them</h3>
            <ul>{["Ads are paid to Google or Meta from your account", "WhatsApp messages are billed by Meta or its partner", "We never add anything on top", "You can see every rupee in your own login"].map((l) => <li key={l}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{l}</li>)}</ul>
          </article>
        </div>
      </Section>

      <Section id="faq" title="Questions owners ask" tone="mist" side lead="No one can guarantee a Google rank or an AI mention, and we won't.">
        <FaqList items={REACH_HUB_FAQS.map((f) => ({ ...f, category: "process" as const }))} />
      </Section>
    </Layout>
  );
}
