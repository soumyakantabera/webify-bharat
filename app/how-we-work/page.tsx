import { iconHue } from "@/lib/section-icons";
import { Tile } from "@/components/site/glass";
import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { OrderPath } from "@/components/site/OrderPath";
import { Owns, Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";
import { NEEDS_FROM_YOU, PROCESS_STOPS } from "@/lib/process";

export const metadata: Metadata = pageMetadata("how-we-work");

/** In the order of NEEDS_FROM_YOU. */
const NEED_ICON = ["PaintBrush", "AppWindow", "ClipboardList", "FileText", "Bank"];

export default function HowWeWork() {
  return (
    <Layout cta={{ title: "It starts with one WhatsApp message." }}>
      <BreadcrumbLd seoKey="how-we-work" />
      <PageHero
        photo="IMG-R03"
        card={["CheckCircle", "You see it first", "Nothing goes live without your OK"]}
        icon="Route"
        hue="blue"
        title="You always know what happens next, and what it costs."
        sub="We listen first and put the price in writing. Then we build, launch and keep it running."
        cta={<WhatsAppCTA context="hero" label="Say hello" />}
      />
      <Section id="stops" title="From hello to running every month" side>
        <ol className="nx-steps tiles">
          {PROCESS_STOPS.map((s, i) => (
            <Tile key={s.name} as="li" row icon={s.icon} hue={iconHue(s.icon)} title={s.name} step={i + 1}><p>{s.what}</p><p><strong>You get:</strong> {s.get}</p></Tile>
          ))}
        </ol>
      </Section>
      <Section id="needs" title="What we need from you" tone="mist" side>
        <ul className="tiles is-2">{NEEDS_FROM_YOU.map((n, i) => <Tile key={n} as="li" row icon={NEED_ICON[i]} hue={iconHue(NEED_ICON[i])} title={n} heading="strong" />)}</ul>
        <p className="nx-after">Missing something? We help you get it ready.</p>
      </Section>
      <Section id="path" title="What it does once it's live">
        <OrderPath />
      </Section>
      <Section id="ownership" title="What's yours and what we run" tone="mist" side>
        <Owns />
      </Section>
    </Layout>
  );
}
