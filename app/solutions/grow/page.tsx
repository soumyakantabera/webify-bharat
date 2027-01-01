import { iconHue } from "@/lib/section-icons";
import { Badge } from "@/components/site/glass";
import { Arw } from "@/components/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { TradeView } from "@/components/site/Trades";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PillarChips } from "@/components/clarity";
import { TabbedShowcase } from "@/components/slides/TabbedShowcase";
import { PageHero, SectionHead } from "@/components/tiles";
import { PulseView, ReportView } from "@/components/site/views";
import { PairTable } from "@/components/site/blocks";
import { CostChart } from "@/components/site/CostChart";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { getPath } from "@/lib/paths";
import { reachServices } from "@/lib/reach";
import { getTrade, SHOWCASE_TRADES } from "@/lib/trades";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("grow");

const MOVES = [
  { title: "Direct ordering", text: "Move regulars off aggregator commission — keep the apps for new customers.", icon: "ShoppingBag", href: "/systems/store" },
  { title: "Sell abroad", text: "Stripe, multi-currency checkout, UK VAT / EU IOSS through a registered agent.", icon: "GlobeHemisphereWest", href: "/systems/pay" },
  { title: "Dealer / B2B portal", text: "Each dealer sees their own prices.", icon: "Factory", href: "/systems/store" },
  { title: "Automation", text: "Reminders, follow-ups, payment links.", icon: "Lightning", href: "/systems/chat" },
  { title: "Owner dashboard", text: "The 3–5 numbers you actually ask about.", icon: "ChartLineUp", href: "/systems/pulse" },
  { title: "New city or branch", text: "Pages and listings for every location.", icon: "MapPin", href: "/marketing/local" },
  { title: "Integrations", text: "Tally, Zoho, Shiprocket and Google Sheets, connected.", icon: "PlugsConnected", href: "/systems/connect" },
];

const RENT_OWN = [
  { id: "food", front: "Food delivery apps", keep: "Keep them for new diners who find you there.", own: "Give regulars a direct-order menu and WhatsApp ordering." },
  { id: "market", front: "Marketplaces", keep: "Keep them for first orders from strangers.", own: "Bring repeat buyers to your own store with your own prices." },
  { id: "directory", front: "Directories & lead apps", keep: "Keep a listing where it still brings new enquiries.", own: "Let people who search your name land on your site and your WhatsApp." },
];

export default function Grow() {
  const path = getPath("grow")!;
  const business = getStage("business")!;
  return (
    <Layout cta={{ title: "Tell us what's working. We'll build what's next.", message: path.waMessage, label: path.cta, path: "grow" }}>
      <BreadcrumbLd seoKey={"grow"} />
      <PageHero
        photo="IMG-P03"
        icon="TrendUp"
        hue="green"
        tone="mehendi"
        title="Get more customers, and keep more of what they pay."
        sub="Direct ordering, dealer portals, international payments, automation and marketing — built on top of what already sells."
        cta={<WhatsAppCTA message={path.waMessage} context="hero" path="grow" label={path.cta} />}
        chips={<PillarChips pillars={["marketing", "systems", "strategy"]} />}
        visual={<TradeView slug="restaurant" />}
      />

      <section className="section" id="moves" aria-labelledby="moves-title">
        <div className="container">
          <div className="moves-head">
            <SectionHead id="moves-title" title="Where you could grow next" />
          </div>
          <div className="growth-bento">
            {MOVES.map((m) => (
              <Link key={m.title} href={m.href} className={`gb-cell tile is-link h-${iconHue(m.icon)}`}>
                <div className="gb-body">
                  <Badge icon={m.icon} />
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="burst burst-mehendi" id="rent-vs-own" aria-labelledby="rvo-title">
        <div className="container">
          <SectionHead id="rvo-title" title="Keep the apps for new customers. Own the channel for regulars." sub="Put in your own numbers to see what a year of commission on regulars costs." align="center" />
          <div className="nx-glass-card"><CostChart plan={business.name} monthly={business.monthlyAmount} setup={business.setup} /></div>
          <PairTable head={["Keep using it for", "Own this yourself"]} rows={RENT_OWN.map((r) => ({ a: <><strong>{r.front}</strong><br />{r.keep}</>, b: r.own }))} />
        </div>
      </section>

      <section className="section" id="dashboard" aria-labelledby="dash-title">
        <div className="container split">
          <div>
            <SectionHead id="dash-title" title="See the week on one screen." sub="Enquiries, collections and what's stuck — the numbers you'd ask your manager for." />
            <Link href="/systems/pulse" className="text-link">About Webify Pulse <Arw /></Link>
          </div>
          <PulseView />
        </div>
      </section>

      <section className="section surface-2" id="get-found" aria-labelledby="found-title">
        <div className="container">
          <SectionHead id="found-title" title="Be found on Google, maps, ads and AI assistants" sub="Search (SEO), ads (SEM), local maps, AI visibility and WhatsApp campaigns." />
          <div className="split">
            <ReportView />
            <div>
              
              <ul className="reach-chips">
                {reachServices.map((r) => (
                  <li key={r.slug} style={{ ["--accent" as string]: `var(${r.colour})` }}>
                    <Link href={`/marketing/${r.slug}`}>
                      <Icon name={r.icon} size={18} /> {r.short}
                    </Link>
                  </li>
                ))}
              </ul>
              <WhatsAppCTA message={WA_MSG.marketing} context="get-found" label="Help me get found" variant="ghost" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="by-type" aria-labelledby="bytype-title">
        <div className="container">
          <SectionHead id="bytype-title" title="What growing could look like in your trade" />
          <TabbedShowcase
            label="Business type"
            tabs={SHOWCASE_TRADES.map((slug) => {
              const t = getTrade(slug)!;
              return {
                id: slug,
                label: (
                  <>
                    <Icon name={t.icon} size={20} /> {t.name}
                  </>
                ),
                panel: (
                  <div className="showcase-panel is-text">
                    <div>
                      <h3>Possible next moves</h3>
                      <ul className="ticks">{t.grow.map((g) => <li key={g}>{g}</li>)}</ul>
                      <p className="caveat">Starting points. Yours will be different.</p>
                    </div>
                  </div>
                ),
              };
            })}
          />
        </div>
      </section>
    </Layout>
  );
}
