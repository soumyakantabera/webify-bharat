import { Badge } from "@/components/site/glass";
import { Arw } from "@/components/Glyph";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { LogoChip } from "@/components/LogoChip";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { GlossaryChip } from "@/components/clarity";
import { BlockFilterGrid, BlockTile } from "@/components/blocks";
import { TabbedShowcase } from "@/components/slides/TabbedShowcase";
import { PageHero, SectionHead } from "@/components/tiles";
import { Parts } from "@/components/site/blocks";
import { BLOCK_FILTERS, BLOCK_REPEAT_LINE, blocks, getBlock } from "@/lib/blocks";
import { getLogo } from "@/lib/logos";
import { pageMetadata } from "@/lib/page-seo";
import { getTrade, SHOWCASE_TRADES } from "@/lib/trades";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("systems");

const HONEY = ["razorpay", "cashfree", "stripe", "whatsapp", "google-workspace", "microsoft-365", "zoho", "odoo", "tally", "shiprocket", "google-sheets"];

export default function SystemsHub() {
  return (
    <Layout cta={{ title: "Not sure which parts you need? We'll tell you.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey={"systems"} />
      <PageHero
        photo="IMG-H04"
        card={["Boxes", "Start with one part", "Add the rest when you need it"]}
        icon="Boxes"
        hue="navy"
        tone="rani"
        title="Start with the parts you need. Add the rest later."
        sub={
          <>
            Your website, store, payments, WhatsApp, a <GlossaryChip term="CRM" /> or <GlossaryChip term="ERP" />, staff portals and more — start with what you need today, add the rest later, all in one system. {BLOCK_REPEAT_LINE}
          </>
        }
        cta={<WhatsAppCTA context="hero" />}
      />

      <section className="section" id="blocks" aria-labelledby="blocks-title">
        <div className="container">
          <SectionHead id="blocks-title" title="Every part we can build" />
          <BlockFilterGrid
            label="Filter parts"
            filters={BLOCK_FILTERS}
            items={[
              ...blocks.map((b) => ({ id: b.slug, filter: b.filter, node: <BlockTile block={b} /> })),
              {
                id: "integrations",
                filter: "always",
                node: (
                  <Link href="/integrations" className="block-tile tile is-link h-navy">
                    <Badge icon="PlugsConnected" />
                    <span className="block-tile-name">Integrations</span>
                    <span className="block-tile-line">Use our stack, or keep yours — Zoho, Odoo, Tally, Google, Microsoft.</span>
                    <span className="block-tile-more" aria-hidden="true">Explore <Arw /></span>
                  </Link>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="burst burst-dusk" id="combine" aria-labelledby="combine-title">
        <div className="container">
          <SectionHead id="combine-title" title="Pick a business to see its parts" sub="Every combination is a starting point. Yours will be different." align="center" />
          <div className="on-light">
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
                        <h3>{t.blocks.map((b) => getBlock(b)!.short).join(" + ")}</h3>
                        <ul className="ticks">{t.organise.map((o) => <li key={o}>{o}</li>)}</ul>
                      </div>
                    </div>
                  ),
                };
              })}
            />
          </div>
        </div>
      </section>

      <section className="section" id="integrations" aria-labelledby="int-title">
        <div className="container">
          <SectionHead id="int-title" title="Built around the tools you already use." sub="Shown only to indicate compatibility." />
          <ul className="logo-honeycomb">
            {HONEY.map((id) => getLogo(id)).filter(Boolean).map((l) => (
              <li key={l!.id}><LogoChip logo={l!} showNote={false} /></li>
            ))}
          </ul>
          <p className="center-note"><Link href="/integrations" className="text-link">How we work with your tools <Arw /></Link></p>
        </div>
      </section>
    </Layout>
  );
}
