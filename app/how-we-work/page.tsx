import type { Metadata } from "next";
import { Check, LifeBuoy, MessagesSquare, Rocket } from "lucide-react";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { OrderPath } from "@/components/site/OrderPath";
import { Owns, Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { ReadyList } from "@/components/try/ReadyList";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";
import { PROCESS_PARTS, PROCESS_STOPS } from "@/lib/process";

export const metadata: Metadata = pageMetadata("how-we-work");

const ICONS = [MessagesSquare, Rocket, LifeBuoy];

export default function HowWeWork() {
  return (
    <Layout cta={{ title: "It starts with one WhatsApp message." }}>
      <BreadcrumbLd seoKey="how-we-work" />
      <PageHero
        photo="IMG-B11"
        title="You always know what happens next, and what it costs."
        sub="We listen first and put the price in writing. Then we build, launch and keep it running."
        cta={<WhatsAppCTA context="hero" label="Say hello" />}
      />
      <Section id="stops" title="From hello to running every month" lead="Eleven small steps in three parts. At each one you know what you get.">
        <div className="hw">
          {PROCESS_PARTS.map((p, n) => {
            const I = ICONS[n];
            return (
              <article key={p.name} className={`hue-${p.hue}`}>
                <header><I size={64} strokeWidth={2} aria-hidden="true" /><h3>{p.name}</h3><p>{p.line}</p></header>
                <ol start={p.from + 1}>
                  {PROCESS_STOPS.slice(p.from, p.to).map((s, i) => (
                    <li key={s.name}><b aria-hidden="true">{p.from + i + 1}</b><div><h4>{s.name}</h4><p>{s.what}</p></div><p><Check size={20} strokeWidth={2.6} aria-hidden="true" /><span><span className="sr-only">You get: </span>{s.get}</span></p></li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </Section>
      <Section id="needs" title="What we need from you" tone="mist" lead="Tick what you already have. We help with the rest.">
        <ReadyList />
      </Section>
      <Section id="path" title="What it does once it's live">
        <OrderPath />
      </Section>
      <Section id="ownership" title="What's yours and what we run" tone="mist">
        <Owns />
      </Section>
    </Layout>
  );
}
