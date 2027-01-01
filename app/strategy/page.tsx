import { iconHue, type Hue } from "@/lib/section-icons";
import { Badge } from "@/components/site/glass";
import type { Metadata } from "next";
import { glossify } from "@/components/clarity/glossify";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PageHero, SectionHead, StickerCard } from "@/components/tiles";
import { RouteTable } from "@/components/site/blocks";
import { BillingToggle, InfoCard } from "@/components/pricing";
import { ADVISORY_RULES, ADVISORY_START, advisoryAddons, advisoryCompare, advisoryOneOffs, advisoryPlans, COMPASS_CREDIT, COMPASS_FREE_RULE, compassOffers, type AdvisoryPlan } from "@/lib/compass";
import { pageMetadata } from "@/lib/page-seo";
import { gstNote } from "@/lib/site";
import { WA_MSG, waAdvisory, waCompass } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("strategy");

const WHO = [
  { icon: "RocketLaunch", title: "Starting a business and unsure where to begin" },
  { icon: "PlugsConnected", title: "Using five apps that don't talk to each other" },
  { icon: "Kanban", title: "Thinking about a CRM or ERP" },
  { icon: "Target", title: "Spending on ads with no clear results" },
];


const SAMPLE_PHASES = [
  { name: "Foundations", items: ["Registrations and accounts in your name", "Website and payments", "Google Business Profile"] },
  { name: "Systems", items: ["CRM or order desk", "WhatsApp workflows", "Invoicing and dashboard"] },
  { name: "Growth", items: ["Search and local marketing", "Integrations", "New locations or markets"] },
];

const PHASE: [string, Hue][] = [["Stack", "navy"], ["SquaresFour", "blue"], ["TrendUp", "green"]];
const OFFER: Record<string, [string, Hue]> = { session: ["ChatCircleDots", "green"], audit: ["ScanSearch", "blue"], roadmap: ["Map", "navy"] };

function AdvisoryCard({ plan, gst }: { plan: AdvisoryPlan; gst: string }) {
  return (
    <article className={`stage-card tile h-${iconHue(plan.icon)}${plan.popular ? " is-popular" : ""}`} id={`advisory-${plan.slug}`}>
      {plan.popular ? <span className="ribbon-badge">Suggested start</span> : null}
      <Badge icon={plan.icon} />
      <div className="tier-body">
        <h3>{plan.name}</h3>
        <p className="tier-tagline">{plan.tagline}</p>
        <p className="tier-price price-monthly">
          <span className="mono">{plan.monthly}</span>
          <small>/month{gst ? ` ${gst}` : ""}</small>
        </p>
        <p className="tier-price price-annual">
          <span className="mono">{plan.annual}</span>
          <small>pay 10 months, get 12{gst ? ` · ${gst}` : ""}</small>
        </p>
        <p className="tier-setup">
          {plan.deliverable} · {plan.bestFor}
        </p>
        <ul className="ticks">
          {plan.features.map((f) => (
            <li key={f}>{glossify(f)}</li>
          ))}
        </ul>
        <WhatsAppCTA message={waAdvisory(plan.name)} context={`advisory-${plan.slug}`} label={`Start ${plan.name.replace("Compass ", "")}`} />
      </div>
    </article>
  );
}

function CompareCell({ v }: { v: boolean | string }) {
  if (v === true) return <span className="cell-yes" role="img" aria-label="Included"><Icon name="CheckCircle" size={20} /></span>;
  if (v === false) return <span className="cell-no" role="img" aria-label="Not included"><Icon name="Minus" size={18} /></span>;
  return <span className="cell-text">{v}</span>;
}

export default function Strategy() {
  const gst = gstNote();
  return (
    <Layout cta={{ title: "One session. A clear plan.", message: WA_MSG.strategy, label: "Book a strategy session" }}>
      <BreadcrumbLd seoKey={"strategy"} />
      <PageHero
        photo="IMG-N01"
        card={["Scales", "Zoho, Odoo or custom?", "The plan says which one fits you"]}
        icon="Compass"
        hue="navy"
        title="Know what to build before you spend a rupee on it."
        sub="A practical plan for your website, payments, software and marketing — including whether Zoho, Odoo, Google, Microsoft or a custom build fits you best. Then, if you want it, ongoing help with your numbers, profit and marketing."
        cta={<WhatsAppCTA message={WA_MSG.strategy} context="hero" label="Book a strategy session" />}
      />

      <section className="section" id="who" aria-labelledby="who-title">
        <div className="container">
          <SectionHead id="who-title" title="Webify Compass is for you if…" />
          <div className="sticker-grid is-four">
            {WHO.map((w) => (
              <StickerCard key={w.title} icon={w.icon} title={w.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-2" id="offers" aria-labelledby="offers-title">
        <div className="container">
          <SectionHead id="offers-title" title="Session, audit or roadmap." sub={COMPASS_FREE_RULE} />
          <div className="ticket-row is-three">
            {compassOffers.map((o, i) => (
              <article key={o.slug} className={`tier-ticket tile h-${OFFER[o.slug]?.[1] ?? "ochre"}`}>
                <Badge icon={OFFER[o.slug]?.[0] ?? "FileText"} />
                <div className="tier-body">
                  <h3>{o.name}</h3>
                  <p className="tier-tagline">{glossify(o.what)}</p>
                  <p className="tier-price">
                    <span className="mono">{o.price}</span>
                    {gst ? <small>{gst}</small> : null}
                  </p>
                  <ul className="mini-chips">
                    <li>{o.deliverable}</li>
                    {COMPASS_CREDIT.compassCreditable ? <li>Credited against your build</li> : null}
                  </ul>
                  <WhatsAppCTA message={waCompass(o.name)} context={`compass-${o.slug}`} label={`Book the ${o.slug}`} />
                </div>
              </article>
            ))}
          </div>
          {COMPASS_CREDIT.compassCreditable ? <p className="center-note">{COMPASS_CREDIT.line}</p> : null}
        </div>
      </section>

      <section className="section" id="advisory" aria-labelledby="advisory-title">
        <div className="container">
          <SectionHead
            id="advisory-title"
            title="Selling well, but not making money? Let's fix that together."
            sub="Every plan includes a free weekly live meeting online to go through your situation. What the price changes is the depth of the strategy work: year-end statements, reports, profit review, marketing strategy and turnaround plans. Monthly, yearly or pay as you go."
          />
          <BillingToggle>
            <div className="stage-row is-three">
              {advisoryPlans.map((p) => (
                <AdvisoryCard key={p.slug} plan={p} gst={gst} />
              ))}
            </div>
          </BillingToggle>

          <h3 className="advisory-sub" id="advisory-compare-title">Compare advisory plans</h3>
          <div className="compare-wrap" tabIndex={0} role="region" aria-labelledby="advisory-compare-title">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  {advisoryPlans.map((p) => (
                    <th key={p.slug} scope="col">{p.name.replace("Compass ", "")}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {advisoryCompare.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={i}><CompareCell v={c} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section surface-2" id="pay-as-you-go" aria-labelledby="payg-title">
        <div className="container">
          <SectionHead id="payg-title" title="Need it once? Pay once." sub="No plan needed. Order a single piece of work, any time of year." />
          <div className="ticket-row is-three">
            {advisoryOneOffs.map((o) => (
              <article key={o.slug} className={`tier-ticket tile h-${OFFER[o.slug]?.[1] ?? "ochre"}`}>
                <Badge icon={OFFER[o.slug]?.[0] ?? "FileText"} />
                <div className="tier-body">
                  <h3>{o.name}</h3>
                  <p className="tier-tagline">{glossify(o.what)}</p>
                  <p className="tier-price">
                    <span className="mono">{o.price}</span>
                    {gst ? <small>{gst}</small> : null}
                  </p>
                  <ul className="mini-chips">
                    <li>{o.deliverable}</li>
                  </ul>
                  <WhatsAppCTA message={waCompass(o.name)} context={`advisory-${o.slug}`} label={`Order the ${o.name}`} />
                </div>
              </article>
            ))}
          </div>
          <div className="two-cards advisory-start">
            {ADVISORY_START.map((s) => (
              <div key={s.title} className={`tile h-${iconHue(s.icon)}`}>
              <Badge icon={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="advisory-addons" aria-labelledby="adv-addons-title">
        <div className="container">
          <SectionHead id="adv-addons-title" title="Add what your business needs." />
          <table className="addon-table">
            <thead>
              <tr>
                <th scope="col">Add-on</th>
                <th scope="col">Price</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {advisoryAddons.map((a) => (
                <tr key={a.name}>
                  <th scope="row">{a.name}</th>
                  <td className="mono">{a.price}</td>
                  <td>{a.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="info-grid advisory-rules">
            <InfoCard icon="Scales" title="Straight answers">
              <ul className="ticks">{ADVISORY_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
            </InfoCard>
          </div>
        </div>
      </section>

      <section className="burst burst-dusk" id="build-vs-buy" aria-labelledby="bvb-title">
        <div className="container">
          <SectionHead id="bvb-title" title="Build, buy, or build around what you have?" sub="This is the question Compass answers for your business — honestly, including when a ready app is the better choice." align="center" />
          <RouteTable />
        </div>
      </section>

      <section className="section" id="sample-roadmap" aria-labelledby="roadmap-title">
        <div className="container">
          <SectionHead id="roadmap-title" title="What a Compass Roadmap looks like." sub="Illustrative only — your roadmap is written for your business, with budget ranges for each phase." />
          <ol className="sample-roadmap">
            {SAMPLE_PHASES.map((p, i) => (
              <li key={p.name} className={`tile h-${PHASE[i][1]}`}>
                <span className="tile-top"><Badge icon={PHASE[i][0]} /><span className="tile-step">{i + 1}</span></span>
                <h3>{p.name}</h3>
                <p>Sample phase</p>
                <ul className="ticks">{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section surface-2" id="free-vs-paid" aria-labelledby="fvp-title">
        <div className="container">
          <SectionHead id="fvp-title" title="What's free, and what Compass adds." />
          <div className="two-cards">
            <div className={`tile h-${iconHue("ChatCircleDots")}`}>
              <Badge icon="ChatCircleDots" />
              <h3>Free: the WhatsApp discovery chat</h3>
              <p>Tell us your business and what&apos;s not working. We&apos;ll tell you honestly where to start — no charge, no obligation.</p>
            </div>
            <div className={`tile h-${iconHue("Compass")}`}>
              <Badge icon="Compass" />
              <h3>Paid: Webify Compass</h3>
              <p>
                Deeper work — an audit of your setup, a written roadmap with tool choices and budget ranges, or ongoing advisory on your numbers, profit and marketing.
                {COMPASS_CREDIT.compassCreditable ? ` ${COMPASS_CREDIT.line}` : ""}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
