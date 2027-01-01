import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Systems } from "@/components/proto";
import { Section, Steps } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";
import { publishedPrototypes } from "@/lib/prototypes";
import { WA_MSG, waPrototype } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("prototypes");

export default function PrototypesPage() {
  return (
    <Layout cta={{ title: "Tell us your trade. We'll show you the closest one.", message: WA_MSG.prototypes }}>
      <BreadcrumbLd seoKey="prototypes" />
      <PageHero
        title="Use it before you ask for it."
        sub="Seven sample systems you can try right here. We rebuild the closest one around your business, in your brand."
        cta={<WhatsAppCTA message={WA_MSG.prototypes} context="hero" label="Ask for a walkthrough" />}
      />
      <Section id="try" title="Be the customer. Then be the owner." tone="navy" lead="Everything here works. Names, prices and orders are samples, and no money moves.">
        <Systems />
      </Section>
      <Section id="more" title="Or ask for one closer to your trade">
        <ul className="nx-services nx-asks">
          {publishedPrototypes.map((p) => (
            <li key={p.slug}>
              <h3>{p.name}</h3>
              <p>{p.shows.join(", ")}</p>
              <WhatsAppCTA message={waPrototype(p.name)} context={`prototype-${p.slug}`} label="Ask about this" className="is-small" />
            </li>
          ))}
        </ul>
      </Section>
      <Section id="how" title="What happens after you message us" tone="navy" side>
        <Steps />
      </Section>
    </Layout>
  );
}
