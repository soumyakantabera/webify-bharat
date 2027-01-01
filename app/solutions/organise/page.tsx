import { iconHue } from "@/lib/section-icons";
import { Tile } from "@/components/site/glass";
import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { TradeView } from "@/components/site/Trades";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PillarChips } from "@/components/clarity";
import { TabbedShowcase } from "@/components/slides/TabbedShowcase";
import { PageHero, SectionHead, StickerCard } from "@/components/tiles";
import { DayTable, Parts } from "@/components/site/blocks";
import { CostChart } from "@/components/site/CostChart";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { getPath } from "@/lib/paths";
import { getTrade, SHOWCASE_TRADES } from "@/lib/trades";

export const metadata: Metadata = pageMetadata("organise");

const PAINS = [
  { icon: "custom:upi-arrow", title: "Payments on a personal QR", text: "Shop money and pocket money share one history." },
  { icon: "ChatCircleDots", title: "Orders lost in WhatsApp", text: "The tenth message buries the first order." },
  { icon: "custom:rupee-slash", title: "Paying for leads who already know you", text: "Directories bill you for people who searched your name." },
  { icon: "FileText", title: "Excel nobody updates", text: "The sheet is right until Tuesday." },
  { icon: "custom:gst-stamp", title: "GST week panic", text: "Invoices rebuilt from screenshots every month." },
  { icon: "Key", title: "Five logins, no answers", text: "Every tool has a number; none has the answer." },
];

const DAY = [
  { time: "9:00", before: "Scroll WhatsApp for last night's orders", after: "Orders waiting in one list" },
  { time: "11:30", before: "Ask staff who has paid", after: "Payments matched to orders automatically" },
  { time: "2:00", before: "Re-type a GST invoice from a screenshot", after: "Invoice created with the payment" },
  { time: "6:00", before: "Forget to follow up a quote", after: "Reminder goes out on WhatsApp" },
  { time: "9:00 pm", before: "Guess how the week went", after: "Your numbers on one screen" },
];

const TAILOR = [
  { title: "We sit with your team", text: "We watch how you sell, collect and follow up — at your counter, on your phones — before we design anything." },
  { title: "We design for your counter, not a demo", text: "Screens your staff can use between customers, on the phones they already have." },
  { title: "We connect what you already use", text: "Tally, Zoho, Google Sheets, your WhatsApp number — kept, and made to talk to each other." },
];

const TAILOR_ICON = ["UsersThree", "Storefront", "PlugsConnected"];

export default function Organise() {
  const path = getPath("organise")!;
  const business = getStage("business")!;
  return (
    <Layout cta={{ title: "Show us how you work. We'll show you what we'd build.", message: path.waMessage, label: path.cta, path: "organise" }}>
      <BreadcrumbLd seoKey={"organise"} />
      <PageHero
        photo="market-counter"
        icon="SquaresFour"
        hue="navy"
        title="Your business already works. Let's make your tools work the same way."
        sub="We map how you sell, collect and follow up — then bring it into one simple system your staff can use from day one."
        cta={<WhatsAppCTA message={path.waMessage} context="hero" path="organise" label={path.cta} />}
        chips={<PillarChips pillars={["strategy", "systems", "care"]} optional={["strategy"]} />}
        visual={<TradeView slug="retail" />}
      />

      <section className="section" id="pains" aria-labelledby="pains-title">
        <div className="container">
          <SectionHead id="pains-title" title="Six places a small business loses time and money" />
          <div className="sticker-grid">
            {PAINS.map((p) => (
              <StickerCard key={p.title} icon={p.icon} title={p.title}>
                {p.text}
              </StickerCard>
            ))}
          </div>
        </div>
      </section>

      <section className="burst burst-dusk" id="before-after" aria-labelledby="ba-title">
        <div className="container">
          <SectionHead id="ba-title" title="The same day, before and after" align="center" />
          <DayTable rows={DAY} />
        </div>
      </section>

      <section className="section" id="tailor" aria-labelledby="tailor-title">
        <div className="container">
          <SectionHead id="tailor-title" title="Built around how you work" />
          <ol className="tiles is-3">
            {TAILOR.map((t, i) => (
              <Tile key={t.title} as="li" icon={TAILOR_ICON[i]} hue={iconHue(TAILOR_ICON[i])} step={i + 1} title={t.title}><p>{t.text}</p></Tile>
            ))}
          </ol>
        </div>
      </section>

      <section className="section surface-2" id="combinations" aria-labelledby="combo-title">
        <div className="container">
          <SectionHead id="combo-title" title="What we'd build for your trade" />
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
                  <div className="showcase-panel">
                    <Parts on={t.blocks} label={`Parts for ${t.name}`} />
                    <div>
                      <h3>For this business we&apos;d…</h3>
                      <ul className="ticks">{t.organise.map((o) => <li key={o}>{o}</li>)}</ul>
                      <p className="caveat">Starting points. Yours will be different.</p>
                    </div>
                  </div>
                ),
              };
            })}
          />
        </div>
      </section>

      <section className="section" id="rent-vs-own" aria-labelledby="rvo-title">
        <div className="container">
          <SectionHead id="rvo-title" title="What do the apps cost you on customers who already know you?" sub="Keep marketplaces and directories for new customers. Compare what your regulars cost there with a channel of your own." />
          <CostChart plan={business.name} monthly={business.monthlyAmount} setup={business.setup} />
        </div>
      </section>
    </Layout>
  );
}
