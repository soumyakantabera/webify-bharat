import { ArrowRight, BookOpen, Building2, Check, Factory, GraduationCap, House, Rocket, Scissors, Ship, ShoppingBasket, Soup, Stethoscope, Store, TrendingUp, Truck, Users, Utensils, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { BlockSignature, blockPricingNote } from "@/components/blocks";
import { FaqList } from "@/components/FaqList";
import { System, type SystemId } from "@/components/proto";
import { Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { KeepEnquiry, KeepOrder, KeepTime, type TimeJob } from "@/components/try/KeepMore";
import { blocks, getBlock, type BlockSlug } from "@/lib/blocks";
import { getChannelSet } from "@/lib/channels";
import { pageMetadata } from "@/lib/page-seo";

const BASE = SITE_URL;

export const dynamicParams = false;

export function generateStaticParams() {
  return blocks.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`block:${slug}`);
}

/** The whole sample system where this part does most of the work. */
const WHOLE: Partial<Record<BlockSlug, { id: SystemId; title: string; sub: string }>> = {
  site: { id: "homes", title: "A website that does the selling", sub: "Visitors choose a flat and book a visit. Your office sees it at once." },
  store: { id: "kirana", title: "Run a whole store for five minutes", sub: "Order as the customer, then pack and deliver as the owner." },
  pay: { id: "exporter", title: "Get paid in dollars, pounds or euros", sub: "Quote a buyer abroad, take the advance, ship, and collect the rest." },
  chat: { id: "clinic", title: "Bookings and reminders, working together", sub: "Book as the patient. Then run the day at the front desk." },
  pulse: { id: "restaurant", title: "Watch the numbers move", sub: "Place an order on the phone, then look at the owner's screen." },
  ledger: { id: "dealer", title: "From order to tax invoice", sub: "Order as the dealer. The invoice, the tax and the dues follow." },
  desk: { id: "coaching", title: "From first enquiry to paid fees", sub: "Book a demo as a parent, then follow it up at the office." },
  connect: { id: "dealer", title: "One order, used everywhere", sub: "Order as the dealer and see stock, dispatch and invoice all change." },
};

const TIME_JOB: Record<string, TimeJob | undefined> = { pay: "pay", chat: "chat", pulse: "pulse", ledger: "ledger" };
const SHAPE_HUE = ["steel", "indigo", "teal", "slate"];

/** Icon and sample system for each kind of business named on these pages. */
const WHO: [RegExp, LucideIcon, string?][] = [
  [/clinic/i, Stethoscope, "healthcare"], [/kirana/i, ShoppingBasket, "retail"], [/boutique/i, Scissors, "retail"], [/kitchen/i, Soup, "restaurant"], [/restaurant/i, Utensils, "restaurant"],
  [/coaching/i, GraduationCap, "education"], [/exporter/i, Ship, "exporters"], [/real estate/i, House, "real-estate"], [/distributor|trader/i, Truck, "manufacturing"], [/manufacturer|factory/i, Factory, "manufacturing"],
  [/retail|outlet/i, Store, "retail"], [/founder|new business/i, Rocket], [/home business/i, BookOpen], [/growing/i, TrendingUp], [/team/i, Users],
];

export default async function BlockPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const block = getBlock(slug);
  if (!block) notFound();
  const whole = WHOLE[block.slug];
  const channel = block.channelSlug ? getChannelSet(block.channelSlug) : undefined;
  const price = blockPricingNote(block);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: block.name,
    description: `${block.becomes}. ${block.oneLiner}`,
    url: `${BASE}/systems/${block.slug}`,
    provider: { "@type": "Organization", name: "Webify Bharat", url: BASE },
    areaServed: { "@type": "Country", name: "India" },
  };

  return (
    <Layout cta={{ title: `Tell us how you work. We'll shape ${block.name} around it.`, message: block.waMessage }}>
      <BreadcrumbLd seoKey={`block:${slug}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        title={block.headline}
        sub={`${block.name}. ${block.becomes}. ${block.oneLiner}`}
        cta={<WhatsAppCTA message={block.waMessage} context="hero" label={`Talk about ${block.name}`} />}
        visual={<BlockSignature slug={block.slug} />}
      />

      <Section id="tailored" title="Built differently for every business">
        <div className="tl is-4">
          {block.tailoredFor.map((t, i) => {
            const [, I, page] = WHO.find(([r]) => r.test(t.business)) ?? [null, Building2];
            return (
              <article key={t.business} className={`hue-${SHAPE_HUE[i % 4]}`}>
                <I size={54} strokeWidth={2.1} aria-hidden="true" />
                <h3>{t.business}</h3>
                <p>{t.how}</p>
                {page ? <Link href={`/industries/${page}#prototype`} className="hue-btn">Try this system<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link> : null}
              </article>
            );
          })}
        </div>
      </Section>

      {whole ? (
        <Section id="try" title={whole.title} tone="navy" lead={`${whole.sub} Names, prices and orders are samples, and no money moves.`}>
          <System id={whole.id} />
        </Section>
      ) : null}

      <Section id="capabilities" title="Only what your business needs" side lead={`${block.example} ${price.included}.`}>
        <ul className="cp">{block.capabilities.map((c) => <li key={c}><Check size={24} strokeWidth={2.8} aria-hidden="true" />{c}</li>)}</ul>
        <p className="nx-after">{price.addon ? `${price.addon} ` : ""}Gateway, WhatsApp and licence charges are billed by the company that provides them. <Link href="/pricing">See all prices</Link></p>
      </Section>

      {channel ? (
        <Section id="rent-own" title={TIME_JOB[block.slug] ? "What it costs you in hours today" : block.slug === "site" ? "Pay for new people. Not for people who know you." : "Keep the apps for new customers. Keep more from regulars."} tone="mist" lead={TIME_JOB[block.slug] ? "Put in your own numbers. The sample shows what comes back when the system does the routine part." : channel.keep}>
          {TIME_JOB[block.slug] ? <KeepTime job={TIME_JOB[block.slug]!} by={channel.rentLabel} own={channel.ownLabel} /> : block.slug === "site" ? <KeepEnquiry app={channel.rentLabel} own={channel.ownLabel} /> : <KeepOrder app={channel.rentLabel} own={channel.ownLabel} />}
          <ul className="km-own">{channel.own.map((o) => <li key={o}><Check size={22} strokeWidth={2.8} aria-hidden="true" />{o}</li>)}</ul>
        </Section>
      ) : null}

      <Section id="related" title="Works well with" tone={channel ? "white" : "mist"}>
        <ul className={`st is-${block.related.length}`}>
          {block.related.map((r) => { const b = getBlock(r)!; return <li key={r}><Link href={`/systems/${r}`}><Icon name={b.icon} size={46} /><strong>{b.name}</strong><span>{b.becomes}</span></Link></li>; })}
        </ul>
      </Section>

      <Section id="faq" title="Questions owners ask" tone={channel ? "mist" : "white"} side>
        <FaqList items={block.faqs.map((f, i) => ({ key: `${block.slug}-${i}`, q: f.q, a: f.a, category: "custom" as const }))} />
      </Section>
    </Layout>
  );
}
