import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { IndiaDotMap } from "@/components/svg/IndiaDotMap";
import { BreadcrumbLd, LdScript, SITE_URL } from "@/components/SeoLd";
import { LogoChip } from "@/components/LogoChip";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/site/Photo";
import { Section } from "@/components/site/sections";
import { KeepOrder } from "@/components/try/KeepMore";
import { CITY_PHOTO } from "@/lib/photos";
import { FaqList } from "@/components/FaqList";
import { PageHero, PathCard } from "@/components/tiles";
import { getChannelSet } from "@/lib/channels";
import { cities, cityGreeting, getCity, nearbyCities } from "@/lib/cities";
import { getLogo } from "@/lib/logos";
import { addons, getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { paths } from "@/lib/paths";
import { waCity } from "@/lib/wa";
import { AiView, ChatView, LocalView } from "@/components/site/views";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`city:${slug}`);
}

const HUES = ["blue", "teal", "indigo", "steel", "slate"];

/** Icon, page and sample for a local trade, by the words in its name. */
const LOCAL: [RegExp, string, string, string][] = [
  [/touris|hospitality|homestay/i, "House", "/industries#kinds", "hotel"],
  [/food|f&b|restaurant|kitchen|biryani/i, "ForkKnife", "/industries/restaurant", "restaurant"],
  [/health|clinic|medical|pharma/i, "FirstAidKit", "/industries/healthcare", "healthcare"],
  [/educat|coaching|school/i, "GraduationCap", "/industries/education", "education"],
  [/handicraft|handloom|export/i, "Boat", "/industries/exporters", "exporters"],
  [/real estate|construction/i, "Buildings", "/industries/real-estate", "real-estate"],
  [/manufactur|textile|mining/i, "Factory", "/industries/manufacturing", "manufacturing"],
  [/retail|trad|wholesale/i, "Storefront", "/industries/retail", "retail"],
];
const local = (name: string) => LOCAL.find(([re]) => re.test(name));

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const greet = cityGreeting(city);
  const message = waCity(city.name);
  const store = getChannelSet("store")!;
  const trades = city.industries.map((name) => ({ name, at: local(name) }));
  const hasFood = trades.some((t) => t.at?.[3] === "restaurant" || t.at?.[3] === "hotel");
  const trade = trades.find((t) => t.at)?.at?.[3] ?? "retail";
  const starter = getStage("starter")!;
  const language = addons.find((a) => a.slug === "language");
  const faqs = [
    { q: `Do you have an office in ${city.name}?`, a: `No. We work over WhatsApp, with screen-share walkthroughs. ${city.name} businesses get the same team, process and prices as everywhere else.` },
    { q: `Can my site be in the local language?`, a: `Yes. Sites are built in English by default; a regional-language version is an add-on${language?.price ? ` (${language.price} a month)` : ""}, quoted before you pay.` },
    { q: `What does it cost to start?`, a: `The Starter stage is ${starter.monthly} a month with ${starter.setup} setup. Bigger needs move to Business or Command. See the pricing page, or ask us to scope it.` },
    { q: `Should I stop using marketplaces or directories?`, a: `No. Keep them for reaching new customers if they work for you. We build your own channel for the regulars who already know you.` },
  ];

  return (
    <Layout cta={{ title: greet ? `${city.greeting}! Let's talk about your business.` : `Let's talk about your ${city.name} business.`, message, label: `I'm in ${city.name}` }}>
      <BreadcrumbLd seoKey={`city:${slug}`} />
      <LdScript
        data={{
          "@context": "https://schema.org",
          "@type": ["LocalBusiness", "ProfessionalService"],
          "@id": `${SITE_URL}/cities/${city.slug}#business`,
          name: `Webify Bharat — ${city.name}`,
          url: `${SITE_URL}/cities/${city.slug}`,
          description: `Custom websites, stores, payments, WhatsApp systems and CRM/ERP for ${city.name} businesses, delivered fully remote over WhatsApp.`,
          areaServed: { "@type": "City", name: city.name, containedInPlace: { "@type": "State", name: city.state } },
          address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressRegion: "West Bengal", addressCountry: "IN" },
          parentOrganization: { "@id": `${SITE_URL}/#org` },
        }}
      />
      <div className="city-page">
      <PageHero
        title={`Websites and business systems for ${city.name} businesses.`}
        sub={`Online orders, payments, WhatsApp and one system for the whole business, built around how you work in ${city.name}. We do it all over WhatsApp.`}
        cta={<WhatsAppCTA message={message} context="hero" label={`I'm in ${city.name}`} />}
        chips={greet ? <p className="greet-caption">{city.greeting}! That is hello in {city.greetingLang}.</p> : null}
        visual={
          <div className="nx-mock"><IndiaDotMap active={city.slug} linkDots={false} /></div>
        }
        tone="indigo"
      />
      </div>

      <Section id="industries" title={`What people run in ${city.name}`} lead={<>Some common trades. We build for <Link href="/industries#kinds">every kind of business</Link>.</>}>
        <div className="ct">
          <figure><Photo id={CITY_PHOTO(city.slug)} />{city.slug === "kolkata" ? <figcaption>A Kolkata street, where our team is.</figcaption> : null}</figure>
          <ul>{trades.map(({ name, at }, i) => <li key={name} className={`hue-${HUES[i % HUES.length]}`}><Link href={at?.[2] ?? "/industries#kinds"}><Icon name={at?.[1] ?? "Briefcase"} size={44} /><strong>{name.replace("F&B", "Food and drink").replace("&", "and")}</strong><ArrowRight size={22} strokeWidth={2.2} aria-hidden="true" /></Link></li>)}</ul>
        </div>
      </Section>

      <Section id="rent-own" title="Keep the apps for new buyers. Keep more from regulars." tone="mist" lead={store.keep}>
        <div className="ro-logos" aria-label="Apps we work alongside">
          <span>Works alongside</span>
          {["amazon", "flipkart"].map((m) => {
            const logo = getLogo(m);
            return logo ? <LogoChip key={m} logo={logo} showNote={false} /> : null;
          })}
        </div>
        <KeepOrder app={store.rentLabel} own={store.ownLabel} />
        <ul className="km-own">{store.own.map((o) => <li key={o}><Check size={22} strokeWidth={2.8} aria-hidden="true" />{o}</li>)}</ul>
      </Section>

      <Section id="found" title={`Be found when ${city.name} searches`} tone="navy" lead={<>On the map and in AI answers. The businesses are samples. <Link href="/marketing">How we do it</Link></>}>
        <div className="city-try">
          <LocalView trade={trade} />
          <AiView trade={trade} city={city.name} />
        </div>
      </Section>

      {hasFood ? (
        <Section id="food" title={`Direct orders from ${city.name}'s regulars`} lead={<>A menu they order from, with payment and updates on WhatsApp. <Link href="/industries/restaurant">How we build for restaurants</Link></>}>
          <ChatView messages={[{ from: "them", text: "Same order as last Friday?" }, { from: "you", text: "2 veg thali and 1 paneer masala, ₹640. Pay here and we start cooking." }, { from: "them", text: "Paid" }, { from: "you", text: "Thank you. Ready in 25 minutes." }]} ran={["Found last Friday's order", "Sent a UPI link", "Told the kitchen", "Sent the invoice"]} />
        </Section>
      ) : null}

      <Section id="paths" title={`Starting, organising or growing in ${city.name}?`} tone="mist">
        <div className="path-grid">{paths.map((p) => <PathCard key={p.slug} path={p} />)}</div>
      </Section>

      <Section id="faq" title={`Questions from ${city.name}`} side>
        <FaqList items={faqs.map((f, i) => ({ key: `${city.slug}-${i}`, q: f.q, a: f.a, category: "custom" as const }))} />
      </Section>

      <Section id="nearby" title="Cities nearby" tone="mist">
        <ul className="cn">{nearbyCities(city).map((c) => <li key={c.slug}><Link href={`/cities/${c.slug}`}><strong>{c.name}</strong><span>{c.state.split(" (")[0]}</span><ArrowRight size={24} strokeWidth={2.2} aria-hidden="true" /></Link></li>)}</ul>
        <p className="nx-after"><Link href="/cities">All {cities.length} cities</Link></p>
      </Section>
    </Layout>
  );
}
