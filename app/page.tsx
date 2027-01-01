import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { CostChart } from "@/components/site/CostChart";
import { Dashboard } from "@/components/site/Dashboard";
import { Photo } from "@/components/site/Photo";
import { OrderPath } from "@/components/site/OrderPath";
import { Faq, GapList, Owns, Plans, Section, Steps } from "@/components/site/sections";
import { ServiceScenes, ToolGrid } from "@/components/site/Scenes";
import { Trades } from "@/components/site/Trades";
import { Badge } from "@/components/site/glass";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pickFaqs } from "@/lib/faq-core";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { View } from "@/components/site/Flow";
import { OrderFlow, ScopeView } from "@/components/site/views";

export const metadata: Metadata = pageMetadata("home");

const TOOLS = ["tally", "zoho", "odoo", "google-workspace", "microsoft-365", "razorpay", "cashfree", "stripe"];

const DOCK = [["Website", "Globe", "blue"], ["Orders and payments", "ShoppingBag", "green"], ["Business system", "LayoutDashboard", "navy"], ["Marketing", "Megaphone", "ochre"]] as const;

export default function Home() {
  const business = getStage("business")!;
  return (
    <Layout>
      <section className="nx-hero has-screen tone-navy lit-blue" id="hero" aria-labelledby="hero-title">
        <div className="hero-photo" aria-hidden="true"><Photo id="IMG-H01" alt="" eager /></div>
        <div className="nx-wrap">
          <div className="nx-hero-row">
            <h1 id="hero-title">Stop renting your own customers.</h1>
            <div>
              <p>One system for your website, orders, payments, WhatsApp and billing. Built for your business, and run for you every month.</p>
              <div className="nx-acts">
                <WhatsAppCTA context="hero" label="Chat on WhatsApp" />
                <Link href="/pricing" className="nx-btn-line">See pricing</Link>
              </div>
            </div>
          </div>
          <ul className="nx-dock">
            {DOCK.map(([name, icon, hue]) => <li key={name} className={`h-${hue}`}><a href="#services"><Badge icon={icon} size="sm" />{name}</a></li>)}
          </ul>
          <Dashboard />
        </div>
      </section>
      <section className="nx-strip" aria-label="Tools we work with">
        <div className="nx-wrap"><span>Works with what you already use</span><ToolGrid ids={TOOLS} /></div>
      </section>
      <Section id="gap" title="The tools are great. The gap is everything in between.">
        <GapList />
      </Section>
      <Section id="path" title="Every order ends up in your books" tone="mist">
        <OrderPath />
        <div className="nx-week"><View icon="Workflow" hue="green" title="A whole week of orders, in rupees"><OrderFlow /></View></div>
      </Section>
      <Section id="services" title="Four services. Pick one to start.">
        <ServiceScenes />
        <p className="nx-after">Screens show sample data. Hosting, backups and WhatsApp support are in every plan; setup fees are on the <Link href="/pricing">pricing page</Link>.</p>
      </Section>
      <Section id="who" title="What you'd open every morning" tone="mist">
        <Trades />
        <p className="nx-after"><Link href="/prototypes">Try a working sample</Link></p>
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
