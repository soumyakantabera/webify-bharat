import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { IndustryTile } from "@/components/industries";
import { Systems } from "@/components/proto";
import { KindFinder } from "@/components/site/KindFinder";
import { Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { industryPages } from "@/lib/industries";
import { pageMetadata } from "@/lib/page-seo";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("industries");

export default function IndustriesPage() {
  return (
    <Layout cta={{ title: "Tell us about your trade. We'll show you how we'd build for it.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey={"industries"} />
      <PageHero
        photo="market-textile"
        title="Every trade works differently. So does every build."
        sub="A hotel, a clinic and a factory each need different things. Pick yours to see what we would build first."
        cta={<WhatsAppCTA message={WA_MSG.default} context="hero" label="Talk about my business" />}
      />

      <Section id="kinds" title="Find your business" lead="Every kind counts the same here. If yours isn't in the list, type it and send it to us.">
        <KindFinder />
      </Section>
      <Section id="try" title="Use a system like yours" tone="navy" lead="Seven working samples. Be the customer first, then the owner. Nothing you do here is saved.">
        <Systems />
      </Section>
      <Section id="industries" title="Seven trades in full detail" tone="mist" lead="A working system, the usual headaches and a typical day for each.">
        <div className="industry-grid-v2">
          {[...industryPages].sort((x, y) => x.name.localeCompare(y.name)).map((ind) => <IndustryTile key={ind.slug} ind={ind} />)}
          <div className="industry-tile is-other hue-slate">
            <span className="industry-tile-body">
              <span className="industry-tile-icon"><Icon name="Sparkle" size={22} /></span>
              <h3 className="industry-tile-name">Something else? We build for it too.</h3>
              <span className="industry-tile-line">Salons, gyms, travel, transport, services. Tell us how your day runs and we start from there.</span>
              <WhatsAppCTA message={WA_MSG.default} context="industries-other" label="Tell us about yours" />
            </span>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
