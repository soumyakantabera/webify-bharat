import { CalendarPlus, Compass, Gauge, LifeBuoy, Megaphone, ReceiptText, Wallet, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { ScopeEstimator } from "@/components/pricing";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Faq, Plans, Section } from "@/components/site/sections";
import { PlanTable } from "@/components/site/PlanTable";
import { Tabs } from "@/components/site/Tabs";
import { PageHero } from "@/components/tiles";
import { RentVsOwnChart } from "@/components/viz/RentVsOwnChart";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { advisoryPlans, COMPASS_CREDIT, compassOffers } from "@/lib/compass";
import { pickFaqs } from "@/lib/faq-core";
import { addons, ANNUAL_RULE, COMMITMENT_RULE, OVER_LIMIT_RULE, PARTNER_SETUP, PAYMENT_TERMS, PLAN_STAGES, THIRD_PARTY_COSTS } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { paths } from "@/lib/paths";
import { CARE_LINE } from "@/lib/pillars";
import { reachPlans } from "@/lib/reach";
import { gstNote } from "@/lib/site";

export const metadata: Metadata = pageMetadata("pricing");

const ic = { size: 30, strokeWidth: 2.2, "aria-hidden": true } as const;

function AddonTable({ kind }: { kind: "monthly" | "one-time" }) {
  return (
    <table className="addon-table">
      <thead>
        <tr>
          <th scope="col">Add-on</th>
          {kind === "monthly" ? <th scope="col">Available on</th> : null}
          <th scope="col">{kind === "monthly" ? "Monthly" : "Price"}</th>
        </tr>
      </thead>
      <tbody>
        {addons
          .filter((a) => a.kind === kind)
          .map((a) => (
            <tr key={a.slug}>
              <th scope="row">{a.name}</th>
              {kind === "monthly" ? <td>{a.availableOn}</td> : null}
              <td className="mono">{a.price}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}

export default function Pricing() {
  const gst = gstNote();
  return (
    <Layout cta={{ title: "Tell us roughly what you need. We'll send an exact quote." }}>
      <BreadcrumbLd seoKey="pricing" />
      <PageHero
        photo="IMG-BL06"
        tone="navy"
        title="One flat monthly fee. Not a cut of every order."
        sub={`A small setup fee to start, then one plan that runs everything. ${COMMITMENT_RULE}${gst ? ` Prices ${gst}.` : ""}`}
        cta={<WhatsAppCTA context="hero" label="Get my quote" />}
      />
      <section className="nx-sec is-tight tone-mist" id="plans" aria-label="Plans">
        <div className="nx-wrap">
          <Plans yearly heading="h2" />
          <p className="nx-after">{ANNUAL_RULE}{PARTNER_SETUP.published ? ` ${PARTNER_SETUP.line}` : ""}</p>
        </div>
      </section>
      <Section id="estimator" title="Work out your own price" lead="Four short steps. The price changes as you answer.">
        <ScopeEstimator paths={paths.map((p) => ({ slug: p.slug, name: p.name, suggestedTier: p.suggestedTier }))} gstNote={gst} />
      </Section>
      <Section id="compare" title="Compare the plans" tone="mist">
        <PlanTable />
      </Section>
      <Section id="terms" title="What costs extra, said upfront">
        <div className="tl">
          <article className="hue-steel"><ReceiptText size={54} strokeWidth={2.1} aria-hidden="true" /><h3>Third-party charges</h3><p>Billed separately by the provider, not by us:</p><ul>{THIRD_PARTY_COSTS.map((c) => <li key={c}>{c}</li>)}</ul></article>
          <article className="hue-indigo"><Gauge size={54} strokeWidth={2.1} aria-hidden="true" /><h3>Going over a limit</h3><p>{OVER_LIMIT_RULE}</p></article>
          <article className="hue-teal" id="care"><LifeBuoy size={54} strokeWidth={2.1} aria-hidden="true" /><h3>Hosting and support</h3><p>{CARE_LINE} It&apos;s in every plan and never sold separately.</p></article>
        </div>
      </Section>
      <Section id="more-prices" title="Everything else we charge for" tone="mist">
        <Tabs side label="Price lists" items={[
          { id: "addons", name: "Monthly add-ons", icon: <CalendarPlus {...ic} />, body: <AddonTable kind="monthly" /> },
          { id: "one-time", name: "One-time work", icon: <Wrench {...ic} />, body: <AddonTable kind="one-time" /> },
          { id: "reach", name: "Marketing plans", icon: <Megaphone {...ic} />, body: (
<table className="addon-table">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Setup</th>
                <th scope="col">Monthly</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {reachPlans.map((p) => (
                <tr key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td className="mono">{p.setup}</td>
                  <td className="mono">{p.monthly}</td>
                  <td>{p.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          ) },
          { id: "strategy", name: "Strategy and advice", icon: <Compass {...ic} />, body: <><table className="addon-table">
            <thead><tr><th scope="col">What</th><th scope="col">Price</th></tr></thead>
            <tbody>
              {compassOffers.map((o) => <tr key={o.name}><th scope="row">{o.name.replace("Compass ", "Strategy ")}</th><td>{o.price}</td></tr>)}
              {advisoryPlans.map((p) => <tr key={p.name}><th scope="row">{p.name.replace("Compass ", "Ongoing advice, ")}</th><td>{p.monthly} a month</td></tr>)}
            </tbody>
          </table><p className="nx-after">{COMPASS_CREDIT.compassCreditable ? `${COMPASS_CREDIT.line} ` : ""}<Link href="/strategy">About strategy</Link></p></> },
          { id: "how-pay", name: "How you pay", icon: <Wallet {...ic} />, body: <ul className="nx-plain">{PAYMENT_TERMS.map((t) => <li key={t}>{t}</li>)}</ul> },
        ]} />
      </Section>
      <Section id="rent-vs-own" title="What do apps cost you on regulars?" lead="Put in your own numbers and compare a year of commission with a year of your own channel.">
        <RentVsOwnChart stages={PLAN_STAGES.map((s) => ({ slug: s.slug, name: s.name, setup: s.setupAmount, monthly: s.monthlyAmount }))} gstNote={gst} />
      </Section>
      <Section id="faq" title="Pricing questions" tone="mist" side>
        <Faq items={pickFaqs(["how-pay", "setup-cost", "limits", "downgrade", "lock-in", "source"])} />
      </Section>
    </Layout>
  );
}
