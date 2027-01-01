import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { Advise } from "@/components/site/Advise";
import { CostChart } from "@/components/site/CostChart";
import { HeroScreens } from "@/components/site/HeroScreens";
import { OrderPath } from "@/components/site/OrderPath";
import { ProtoSlides } from "@/components/site/ProtoSlides";
import { Faq, GapList, Owns, Plans, Section, Steps } from "@/components/site/sections";
import { ServiceSlides, ToolGrid } from "@/components/site/Scenes";
import { Trades } from "@/components/site/Trades";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pickFaqs } from "@/lib/faq-core";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { View } from "@/components/site/Flow";
import { OrderFlow, ScopeView } from "@/components/site/views";

export const metadata: Metadata = pageMetadata("home");

const TOOLS = ["tally", "zoho", "odoo", "google-workspace", "microsoft-365", "razorpay", "cashfree", "stripe"];

export default function Home() {
  const business = getStage("business")!;
  return (
    <Layout>
      <section className="nx-hero has-screen tone-navy" id="hero" aria-labelledby="hero-title">
        <div className="nx-wrap">
          <div className="nx-hero-row">
            <h1 id="hero-title">Stop renting your own customers.</h1>
            <div>
              <p>Consulting and implementation, customised to your business. We plan one system for your website, orders, payments and billing, build it, and move your team onto it smoothly.</p>
              <div className="nx-acts">
                <WhatsAppCTA context="hero" label="Chat on WhatsApp" />
                <Link href="/pricing" className="nx-btn-line">See pricing</Link>
              </div>
            </div>
          </div>
          <HeroScreens />
        </div>
      </section>
      <section className="nx-strip" aria-label="Tools we work with">
        <div className="nx-wrap"><span>Works with what you already use</span><ToolGrid ids={TOOLS} /></div>
      </section>
      <Section id="advise" title="One team to advise you, and to make it work." tone="mist" lead="We learn how your business runs, plan the change with you, then build it and move your staff across step by step.">
        <Advise />
      </Section>
      <Section id="gap" title="The tools are great. The gap is everything in between.">
        <GapList />
      </Section>
      <Section id="path" title="Every order ends up in your books" tone="mist">
        <OrderPath />
        <div className="nx-week"><View title="And a whole week of them, in rupees"><OrderFlow /></View></div>
      </Section>
      <Section id="services" title="Four services. Pick one to start.">
        <ServiceSlides />
        <p className="nx-after">Screens show sample data. Hosting, backups and WhatsApp support are in every plan; setup fees are on the <Link href="/pricing">pricing page</Link>.</p>
      </Section>
      <Section id="who" title="What you'd open every morning" tone="mist">
        <Trades />
      </Section>
      <Section id="try" title="Don't take our word for it. Use one." lead="Three working systems with sample data. Be the customer on the phone, then the owner at the desk.">
        <ProtoSlides />
      </Section>
      <Section id="how" title="You see the price in writing before you pay anything." tone="navy">
        <div className="nx-scope"><Steps /><ScopeView plan={business.name} setup={business.setup} monthly={business.monthly} /></div>
      </Section>
      <Section id="cost" title="What are your regulars costing you?" lead="Keep the apps for new customers. Work out what they take from the ones you already have.">
        <CostChart plan={business.name} monthly={business.monthlyAmount} setup={business.setup} />
      </Section>
      <Section id="pricing" title="A flat monthly fee. Never a cut of your orders." tone="mist" lead="No lock-in. Gateway, WhatsApp, licence and ad costs are shown separately.">
        <Plans />
        <p className="nx-after"><Link href="/pricing">Compare every plan</Link></p>
      </Section>
      <Section id="ownership" title="If you ever leave, your customers leave with you." side>
        <Owns />
      </Section>
      <Section id="faq" title="Before you message us" tone="mist" side>
        <Faq items={pickFaqs(["clients", "templates", "lock-in", "tools", "remote"])} />
      </Section>
    </Layout>
  );
}
