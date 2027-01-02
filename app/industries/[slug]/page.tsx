import { TRADE_PHOTO } from "@/lib/photos";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { Section } from "@/components/site/sections";
import { TradePanel } from "@/components/site/Trades";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { LogoChip } from "@/components/LogoChip";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { FaqList } from "@/components/FaqList";
import { PageHero, SectionHead } from "@/components/tiles";
import { getBlock } from "@/lib/blocks";
import { getChannelSet } from "@/lib/channels";
import { getIndustryPage, industryPages } from "@/lib/industries";
import { getLogo } from "@/lib/logos";
import { pageMetadata } from "@/lib/page-seo";
import { publishedPrototypes } from "@/lib/prototypes";
import { waIndustry, waPrototype } from "@/lib/wa";
import { DayLine } from "@/components/site/blocks";
import { KeepEnquiry, KeepOrder } from "@/components/try/KeepMore";
import { kinds } from "@/lib/kinds";
import { getStage } from "@/lib/offers";
import { System, type SystemId } from "@/components/proto";
import { AiView, LocalView } from "@/components/site/views";

const SYSTEM: Record<string, SystemId> = { retail: "kirana", restaurant: "restaurant", healthcare: "clinic", education: "coaching", manufacturing: "dealer", exporters: "exporter", "real-estate": "homes" };

const RUN: Record<string, string> = { retail: "a kirana store", restaurant: "a restaurant", healthcare: "a clinic", education: "a coaching centre", manufacturing: "a dealer network", exporters: "an export desk", "real-estate": "a sales office" };

export const dynamicParams = false;

export function generateStaticParams() {
  return industryPages.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`industry:${slug}`);
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustryPage(slug);
  if (!ind) notFound();
  const message = waIndustry(ind.waLabel);
  const channel = getChannelSet(ind.channel);
  const own = publishedPrototypes.filter((p) => p.industry === ind.prototype);
  const perOrder = ind.channel === "store" || ind.channel === "export";
  const plan = getStage(kinds.find((k) => k.page === `/industries/${ind.slug}`)?.plan ?? "");
  const accent = { ["--accent" as string]: `var(${ind.colour})` };

  return (
    <Layout cta={{ title: `Tell us how your ${ind.place} runs. We'll build around it.`, message, label: `Talk about my ${ind.place}` }}>
      <BreadcrumbLd seoKey={`industry:${slug}`} />
      <div className="industry-page" style={accent}>
        <PageHero
          title={`Built around how ${ind.howNoun} actually works.`}
          sub={ind.sub}
          cta={<WhatsAppCTA message={message} context="hero" label={`Talk about my ${ind.place}`} />}
          photo={TRADE_PHOTO[ind.slug]}
        />

        <Section id="morning" title={`What you'd open every morning in your ${ind.place}`}>
          <TradePanel slug={ind.slug} />
        </Section>

        <section className="nx-sec tone-navy" id="prototype" aria-labelledby="proto-title">
          <div className="container">
            <SectionHead id="proto-title" title={`Run ${RUN[ind.slug]} for five minutes.`} sub="Be the customer on the phone, then the owner at the desk. Everything works. Names, prices and orders are samples, and no money moves." />
            <System id={SYSTEM[ind.slug]} />
            <div className="ind-ask"><WhatsAppCTA message={own[0] ? waPrototype(own[0].name) : message} context="industry-prototypes" label="Ask for one like this" /><Link href="/prototypes">Try another trade</Link></div>
          </div>
        </section>

        <Section id="pain-fix" title="The usual headaches, and what we'd build">
          <ul className="hd">
            {ind.pains.map((p) => {
              const block = getBlock(p.block)!;
              return <li key={p.pain}><Icon name={block.icon} size={42} /><p>{p.pain}</p><div><strong>{p.fix}</strong><Link href={`/systems/${p.block}`}>{block.name}</Link></div></li>;
            })}
          </ul>
        </Section>

        <section className="nx-sec tone-navy" id="day" aria-labelledby="day-title">
          <div className="container">
            <SectionHead id="day-title" title={`A day in your ${ind.place}.`} sub="An example. Under each moment is the part that does the work." />
            <DayLine day={ind.day} />
          </div>
        </section>

        <Section id="stack" title={`What ${ind.howNoun} usually starts with`} tone="mist" lead={plan ? <>Usually the <Link href={`/pricing/${plan.slug}`}>{plan.name} plan</Link>, {plan.monthly} a month. We change the parts to fit you.</> : "We change the parts to fit you."}>
          <ul className={`st is-${ind.stack.length}`}>
            {ind.stack.map((b) => {
              const block = getBlock(b)!;
              return <li key={b}><Link href={`/systems/${b}`}><Icon name={block.icon} size={46} /><strong>{block.name}</strong><span>{block.becomes}</span></Link></li>;
            })}
          </ul>
        </Section>

        {channel ? (
          <Section id="rent-own" title={ind.channel === "export" ? "Keep the marketplace for retail. Keep more from direct buyers." : perOrder ? "Keep the apps for new customers. Keep more from regulars." : "Pay for new people. Not for people who know you."} lead={channel.keep}>
            <div className="ro-logos" aria-label="Apps we work alongside">
              <span>Works alongside</span>
              {ind.marketplaces.map((m) => {
                const logo = getLogo(m);
                return logo ? <LogoChip key={m} logo={logo} showNote={false} /> : null;
              })}
            </div>
            {perOrder ? <KeepOrder abroad={ind.channel === "export"} app={channel.rentLabel} own={channel.ownLabel} /> : <KeepEnquiry app={channel.rentLabel} own={channel.ownLabel} />}
            <ul className="km-own">{channel.own.map((o) => <li key={o}><Check size={22} strokeWidth={2.8} aria-hidden="true" />{o}</li>)}</ul>
          </Section>
        ) : null}

        <Section id="local" title={`Be found for “${ind.nearMe}”`} tone="mist" lead={<>On the map and in AI answers. Nobody can promise a mention. <Link href="/marketing/local">How the map works</Link> and <Link href="/marketing/ai-visibility">how AI answers work</Link>.</>}>
          <div className="city-try" id="ai">
            <LocalView trade={ind.slug} />
            <AiView trade={ind.slug} />
          </div>
        </Section>

        <Section id="faq" title="Questions owners ask" side>
          <FaqList items={ind.faqs.map((f, i) => ({ key: `${ind.slug}-${i}`, q: f.q, a: f.a, category: "custom" as const }))} />
        </Section>
      </div>
    </Layout>
  );
}
