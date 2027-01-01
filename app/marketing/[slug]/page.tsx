import { Check, FileText, ChartLine, Search, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { FaqList } from "@/components/FaqList";
import { Section } from "@/components/site/sections";
import { LinkTiles } from "@/components/site/Tiles";
import { PageHero } from "@/components/tiles";
import { AdsView, AiView, CampaignView, LocalView, ReportView, SearchView } from "@/components/site/views";
import { getBlock } from "@/lib/blocks";
import { lower } from "@/lib/lower";
import { pageMetadata } from "@/lib/page-seo";
import { getReachService, REACH_HUE, REACH_LINE, reachServices, type ReachSlug } from "@/lib/reach";

export const dynamicParams = false;

export function generateStaticParams() {
  return reachServices.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`reach:${slug}`);
}


function Sample({ slug }: { slug: ReachSlug }) {
  if (slug === "seo") return <SearchView kind="kirana" />;
  if (slug === "ads") return <AdsView />;
  if (slug === "local") return <LocalView />;
  if (slug === "ai-visibility") return <AiView />;
  return <CampaignView />;
}

const STEPS = [
  { icon: Search, name: "Look", text: "Where you show up today, and what's in the way." },
  { icon: FileText, name: "Plan", text: "A short plan with priorities and a budget, in writing." },
  { icon: Wrench, name: "Do the work", text: "Month after month, by people you can message." },
  { icon: ChartLine, name: "Report", text: "What changed, what it brought in, what's next." },
];

export default async function ReachPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getReachService(slug);
  if (!r) notFound();
  return (
    <Layout cta={{ title: r.promise, message: r.waMessage }}>
      <BreadcrumbLd seoKey={`reach:${slug}`} />
      <PageHero
        title={r.headline}
        sub={`${r.kicker}. Honest work, reported every month.`}
        cta={<WhatsAppCTA message={r.waMessage} context="hero" label={`Talk about ${r.short}`} />}
        visual={<Sample slug={r.slug} />}
      />

      <Section id="why" title="Why it's worth doing, and what we do">
        <div className="wy">
          <ul>{r.why.map((w) => <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p></li>)}</ul>
          <article className={`hue-${REACH_HUE[r.slug]}`} id="what">
            <Icon name={r.icon} size={64} />
            <h3>What we do for you</h3>
            <ul>{r.whatWeDo.map((w) => <li key={w}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{w}</li>)}</ul>
            <p>{r.pricingNote.replace(/^[^:]+: /, "").replace(/^./, (c) => c.toUpperCase())}</p>
            <Link href="/pricing#reach">All marketing prices</Link>
          </article>
        </div>
      </Section>

      <Section id="how" title="How each month goes" tone="navy" lead={r.caveat}>
        <ol className="nx-steps is-4">{STEPS.map((s) => <li key={s.name}><s.icon size={42} strokeWidth={2.2} aria-hidden="true" /><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol>
      </Section>

      <Section id="report" title="The report you get" side lead="Tap a week, then a source. Yours carries your own numbers.">
        <ReportView />
      </Section>

      <Section id="related" title="Works better together with" tone="mist" lead={<>It also leans on {r.related.map((b, i) => <span key={b}>{i ? " and " : ""}<Link href={`/systems/${b}`}>{lower(getBlock(b)!.becomes).replace(/^A /, "a ")}</Link></span>)}.</>}>
        <LinkTiles items={reachServices.filter((o) => o.slug !== r.slug).map((o) => ({ href: `/marketing/${o.slug}`, icon: o.icon, name: o.short, text: o.promise, hue: REACH_HUE[o.slug], price: REACH_LINE[o.slug] }))} />
      </Section>

      <Section id="faq" title="Questions owners ask" side>
        <FaqList items={r.faqs.map((f, i) => ({ key: `${r.slug}-${i}`, q: f.q, a: f.a, category: "process" as const }))} />
      </Section>
    </Layout>
  );
}
