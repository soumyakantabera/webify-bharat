import { TRADE_PHOTO } from "@/lib/photos";
import { Arw } from "@/components/Glyph";
import type { Metadata } from "next";
import { glossify } from "@/components/clarity/glossify";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { TradeView } from "@/components/site/Trades";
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
import { Climb, DayLine, PairTable, Parts } from "@/components/site/blocks";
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
  const accent = { ["--accent" as string]: `var(${ind.colour})` };

  return (
    <Layout cta={{ title: `Tell us how your ${ind.place} runs. We'll build around it.`, message, label: `Talk about my ${ind.place}` }}>
      <BreadcrumbLd seoKey={`industry:${slug}`} />
      <div className="industry-page" style={accent}>
        <PageHero
          kicker={ind.name}
          title={`Built around how ${ind.howNoun} actually works.`}
          sub={ind.sub}
          cta={<WhatsAppCTA message={message} context="hero" label={`Talk about my ${ind.place}`} />}
          photo={TRADE_PHOTO[ind.slug]}
          visual={ind.slug === "real-estate" ? undefined : <TradeView slug={ind.slug} />}
        />

        <section className="nx-sec tone-navy" id="prototype" aria-labelledby="proto-title">
          <div className="container">
            <SectionHead id="proto-title" title={`Run ${RUN[ind.slug]} for five minutes.`} sub="Be the customer on the phone, then the owner at the desk. Everything works. Names, prices and orders are samples, and no money moves." />
            <System id={SYSTEM[ind.slug]} />
            <div className="ind-ask"><WhatsAppCTA message={own[0] ? waPrototype(own[0].name) : message} context="industry-prototypes" label="Ask for one like this" /><Link href="/prototypes">Try another trade</Link></div>
          </div>
        </section>

        <section className="section" id="pain-fix" aria-labelledby="pf-title">
          <div className="container">
            <SectionHead id="pf-title" title="The usual headaches, and what we'd build" />
            <PairTable head={["What goes wrong", "What we'd build"]} rows={ind.pains.map((p) => ({ a: p.pain, b: p.fix, href: `/systems/${p.block}`, link: getBlock(p.block)?.name }))} />
          </div>
        </section>

        <section className="nx-sec tone-navy" id="day" aria-labelledby="day-title">
          <div className="container">
            <SectionHead id="day-title" title={`A day in your ${ind.place}.`} sub="Each moment names the block that quietly helps. An example; your day shapes your build." />
            <DayLine day={ind.day} />
          </div>
        </section>

        <section className="section surface-2" id="stack" aria-labelledby="stack-title">
          <div className="container ind-stack">
            <div>
              <SectionHead id="stack-title" title={`A typical starting stack for ${ind.howNoun}.`} sub="A starting point — we tailor from here." />
              <ul className="ind-stack-links">
                {ind.stack.map((b) => {
                  const block = getBlock(b)!;
                  return (
                    <li key={b}>
                      <Link href={`/systems/${b}`}>
                        <Icon name={block.icon} size={20} />
                        <span>
                          <strong>{block.name}</strong> {glossify(block.becomes)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Parts on={ind.stack} label={`Parts ${ind.howNoun} usually starts with`} />
          </div>
        </section>

        {channel ? (
          <section className="section ind-burst" id="rent-own" aria-labelledby="ro-title">
            <div className="container">
              <SectionHead id="ro-title" title="Keep the apps for new customers. Own the channel for regulars." />
              <div className="ro-logos" aria-label="Apps we work alongside">
                <span>Works alongside</span>
                {ind.marketplaces.map((m) => {
                  const logo = getLogo(m);
                  return logo ? <LogoChip key={m} logo={logo} showNote={false} /> : null;
                })}
              </div>
              <Climb set={channel} />
            </div>
          </section>
        ) : null}

        <section className="section" id="local" aria-labelledby="local-title">
          <div className="container local-tile">
            <LocalView trade={ind.slug} />
            <div>
              <SectionHead id="local-title" title={`Be found for “${ind.nearMe}”.`} sub="Google Business Profile, maps, reviews and city pages — set up properly, then kept up to date." />
              <Link href="/marketing/local" className="text-link">
                How Reach Local works <Arw />
              </Link>
            </div>
          </div>
        </section>

        <section className="section surface-2" id="ai" aria-labelledby="ai-title">
          <div className="container local-tile is-flip">
            <div>
              <SectionHead id="ai-title" title="And be the answer when people ask an AI." sub="Assistants repeat facts they can find and check. We put yours on your own pages, in plain words they can read. Nobody can promise a mention." />
              <Link href="/marketing/ai-visibility" className="text-link">
                How AI visibility works <Arw />
              </Link>
            </div>
            <AiView trade={ind.slug} />
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="container narrow">
            <SectionHead id="faq-title" title={`${ind.name}: questions, answered.`} />
            <FaqList items={ind.faqs.map((f, i) => ({ key: `${ind.slug}-${i}`, q: f.q, a: f.a, category: "custom" as const }))} />
          </div>
        </section>
      </div>
    </Layout>
  );
}
