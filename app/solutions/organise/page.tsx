import { Cable, Eye, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { CostChart } from "@/components/site/CostChart";
import { DayTable } from "@/components/site/blocks";
import { PartSamples } from "@/components/site/PartSamples";
import { Section } from "@/components/site/sections";
import { TradeMoves } from "@/components/site/TradeMoves";
import { TradeView } from "@/components/site/Trades";
import { PageHero } from "@/components/tiles";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { getPath } from "@/lib/paths";

export const metadata: Metadata = pageMetadata("organise");

const PAINS = [
  { icon: "custom:upi-arrow", title: "Payments on a personal QR", text: "Shop money and pocket money share one history." },
  { icon: "ChatCircleDots", title: "Orders lost in WhatsApp", text: "The tenth message buries the first order." },
  { icon: "custom:rupee-slash", title: "Paying for people who know you", text: "Directories bill you for people who searched your name." },
  { icon: "FileText", title: "Excel nobody updates", text: "The sheet is right until Tuesday." },
  { icon: "custom:gst-stamp", title: "GST week panic", text: "Invoices rebuilt from screenshots every month." },
  { icon: "Key", title: "Five logins, no answers", text: "Every tool has a number. None has the answer." },
];

const DAY = [
  { time: "9:00 am", before: "Scroll WhatsApp for last night's orders", after: "Orders waiting in one list" },
  { time: "11:30 am", before: "Ask staff who has paid", after: "Payments already matched to orders" },
  { time: "2:00 pm", before: "Type a GST invoice from a screenshot", after: "Invoice made with the payment" },
  { time: "6:00 pm", before: "Forget to follow up a quote", after: "Reminder goes out on WhatsApp" },
  { time: "9:00 pm", before: "Guess how the week went", after: "Your numbers on one screen" },
];

const TAILOR = [
  { icon: Eye, title: "We sit with your team", text: "We watch how you sell, collect and follow up, at your counter and on your phones, before we design anything." },
  { icon: Smartphone, title: "We design for your counter, not a demo", text: "Screens your staff can use between customers, on the phones they already have." },
  { icon: Cable, title: "We connect what you already use", text: "Tally, Zoho, Google Sheets and your WhatsApp number are kept, and made to talk to each other." },
];

export default function Organise() {
  const path = getPath("organise")!;
  const business = getStage("business")!;
  return (
    <Layout cta={{ title: "Show us how you work. We'll show you what we'd build.", message: path.waMessage, label: path.cta, path: "organise" }}>
      <BreadcrumbLd seoKey={"organise"} />
      <PageHero
        title="Your business already works. Let's make your tools work the same way."
        sub="We map how you sell, collect and follow up. Then we bring it into one simple system your staff can use from day one."
        cta={<WhatsAppCTA message={path.waMessage} context="hero" path="organise" label={path.cta} />}
        visual={<TradeView slug="retail" />}
      />

      <Section id="pains" title="Six places a small business loses time and money">
        <ul className="pn">{PAINS.map((p) => <li key={p.title}><Icon name={p.icon} size={46} /><div><h3>{p.title}</h3><p>{p.text}</p></div></li>)}</ul>
      </Section>

      <Section id="before-after" title="The same day, before and after" tone="mist" lead="An example: how each hour goes today, and how it goes with the system.">
        <DayTable rows={DAY} />
      </Section>

      <Section id="try" title="Try the parts that fix it" tone="navy" lead="Sample data, working buttons. Each one is a small piece of a real system.">
        <PartSamples parts={["store", "pay", "ledger", "desk", "chat", "team"]} />
      </Section>

      <Section id="combinations" title="What we'd build for your business" lead="Starting points. Yours will be different.">
        <TradeMoves show="organise" />
      </Section>

      <Section id="tailor" title="Built around how you work" tone="mist">
        <ol className="tl">{TAILOR.map((t, i) => <li key={t.title}><article className={`hue-${["steel", "indigo", "teal"][i]}`}><t.icon size={64} strokeWidth={2} aria-hidden="true" /><h3>{t.title}</h3><p>{t.text}</p></article></li>)}</ol>
      </Section>

      <Section id="rent-vs-own" title="What the apps cost you on regulars" lead="Keep the apps for new customers. Put in your own numbers to see what your regulars cost there.">
        <CostChart plan={business.name} monthly={business.monthlyAmount} setup={business.setup} />
      </Section>
    </Layout>
  );
}
