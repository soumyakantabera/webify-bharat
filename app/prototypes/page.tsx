import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Badge } from "@/components/site/glass";
import { Photo } from "@/components/site/Photo";
import { Prototypes } from "@/components/site/Prototypes";
import { Section, Steps } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";
import { publishedPrototypes } from "@/lib/prototypes";
import type { PhotoId } from "@/lib/photos";
import { hueFor } from "@/lib/section-icons";
import { WA_MSG, waPrototype } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("prototypes");

const LOOK: Record<string, [string, PhotoId]> = {
  "restaurant-ordering": ["ForkKnife", "IMG-H02"], "clinic-booking": ["CalendarCheck", "IMG-H03"], "coaching-admissions": ["GraduationCap", "IMG-I-EDU-1"], "retail-store": ["Storefront", "IMG-B03"],
  "dealer-portal": ["Factory", "IMG-I-MFG-1"], "crm-erp": ["Kanban", "IMG-B05"], "employee-portal": ["UsersThree", "IMG-B11"], "exporter-site": ["Boat", "IMG-I-EXP-2"],
};

export default function PrototypesPage() {
  return (
    <Layout cta={{ title: "Tell us your trade. We'll show you the closest one.", message: WA_MSG.prototypes }}>
      <BreadcrumbLd seoKey="prototypes" />
      <PageHero
        photo="IMG-B04"
        card={["AppWindow", "Three to try below", "Order, book or restock as the customer"]}
        icon="AppWindow"
        hue="blue"
        title="Use it before you ask for it."
        sub="Three sample systems you can try right here. We rebuild the closest one around your business, in your brand."
        cta={<WhatsAppCTA message={WA_MSG.prototypes} context="hero" label="Ask for a walkthrough" />}
      />
      <Prototypes />
      <Section id="more" title="Or ask for one closer to your trade">
        <ul className="tiles is-4 nx-asks">
          {publishedPrototypes.map((p) => {
            const [icon, photo] = LOOK[p.slug];
            return (
              <li key={p.slug} className={`tile has-photo h-${hueFor(p.industry)}`}>
                <span className="tile-photo"><Photo id={photo} alt="" sizes="(min-width: 900px) 320px, 100vw" /><Badge icon={icon} /></span>
                <div className="tile-body">
                  <h3 className="tile-title">{p.name}</h3>
                  <p>{p.shows.join(", ")}</p>
                  <WhatsAppCTA message={waPrototype(p.name)} context={`prototype-${p.slug}`} label="Ask about this" className="is-small" />
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section id="how" title="What happens after you message us" tone="navy" side>
        <Steps />
      </Section>
    </Layout>
  );
}
