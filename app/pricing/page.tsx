import { Badge, Tile } from "@/components/site/glass";
import { getStage } from "@/lib/offers";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { ScopeEstimator } from "@/components/pricing";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Faq, Fold, Plans, PlanTable, Section } from "@/components/site/sections";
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
        photo="IMG-H01"
        card={["Tag", `Business, ${getStage("business")!.monthly} a month`, `${getStage("business")!.setup} setup, paid once`]}
        icon="Tag"
        hue="ochre"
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
      <Section id="compare" title="Compare the plans">
        <PlanTable />
      </Section>
      <Section id="terms" title="What costs extra, said upfront" tone="mist">
        <div className="tiles is-3">
          <Tile icon="PlugsConnected" hue="navy" title="Third-party charges"><p>Billed separately by the provider: {THIRD_PARTY_COSTS.map((c, i) => (i ? c.charAt(0).toLowerCase() + c.slice(1) : c)).join(", ").replace("whatsApp", "WhatsApp")}.</p></Tile>
          <Tile icon="Gauge" hue="ochre" title="Going over a limit"><p>{OVER_LIMIT_RULE}</p></Tile>
          <div id="care" className="tile h-green"><Badge icon="Lifebuoy" /><h3>Hosting and support</h3><p>{CARE_LINE} It&apos;s in every plan and never sold separately.</p></div>
        </div>
      </Section>
      <Section id="more-prices" title="Everything else we charge for" side>
        <Fold title="Monthly add-ons" id="addons"><AddonTable kind="monthly" /></Fold>
        <Fold title="One-time work"><AddonTable kind="one-time" /></Fold>
        <Fold title="Marketing plans" id="reach">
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
        </Fold>
        <Fold title="Strategy sessions and advisory">
          <p>{compassOffers.map((o) => `${o.name.replace("Compass ", "")} ${o.price}`).join(", ")}. {COMPASS_CREDIT.compassCreditable ? COMPASS_CREDIT.line : ""}</p>
          <p>Ongoing advisory: {advisoryPlans.map((p) => `${p.name.replace("Compass ", "")} ${p.monthly} a month`).join(", ")}. <Link href="/strategy">About strategy</Link></p>
        </Fold>
        <Fold title="How and when you pay"><ul className="nx-plain">{PAYMENT_TERMS.map((t) => <li key={t}>{t}</li>)}</ul></Fold>
      </Section>
      <Section id="tools" title="Work out your own numbers" tone="mist">
        <Fold title="Estimate your monthly price" id="estimator">
          <ScopeEstimator paths={paths.map((p) => ({ slug: p.slug, name: p.name, suggestedTier: p.suggestedTier }))} gstNote={gst} />
        </Fold>
        <Fold title="What do apps cost you on regulars?" id="rent-vs-own">
          <RentVsOwnChart stages={PLAN_STAGES.map((s) => ({ slug: s.slug, name: s.name, setup: s.setupAmount, monthly: s.monthlyAmount }))} gstNote={gst} />
        </Fold>
      </Section>
      <Section id="faq" title="Pricing questions" side>
        <Faq items={pickFaqs(["how-pay", "setup-cost", "limits", "downgrade", "lock-in", "source"])} />
      </Section>
    </Layout>
  );
}
