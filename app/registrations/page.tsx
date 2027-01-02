import { FileCheck, Globe2, PackageCheck, Ship, Store } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { Arw } from "@/components/Glyph";
import { BreadcrumbLd } from "@/components/SeoLd";
import { FeeBars } from "@/components/site/blocks";
import { Section } from "@/components/site/sections";
import { FilingView } from "@/components/site/views";
import { FilingFinder } from "@/components/try/FilingFinder";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { registrations, type Registration } from "@/lib/registrations";

export const metadata: Metadata = pageMetadata("registrations");

const ASK = "Hi! I want help with a registration. Which one do I need?";
const LOOK = { gst: [FileCheck, "teal"], udyam: [Store, "indigo"], iec: [Ship, "steel"], "uk-vat": [Globe2, "slate"], "eu-vat": [PackageCheck, "blue"] } as const;

function Filing({ item }: { item: Registration }) {
  const [I, hue] = LOOK[item.slug as keyof typeof LOOK];
  return (
    <article className={`hue-${hue}`}>
      <I size={64} strokeWidth={2.1} aria-hidden="true" />
      <h3>{item.name}</h3>
      <p>{item.forWhom}</p>
      <dl className="fe">
        <div><dt>Our fee</dt><dd>{item.ourFee}</dd></div>
        <div><dt>Government fee</dt><dd>{item.govFee}</dd></div>
      </dl>
      <p>{item.includedIn.length ? `Our fee is included in ${item.includedIn.map((s) => getStage(s)!.name).join(" and ")}.${item.planFee ? ` ${item.planFee} on Starter.` : ""}` : "Filed with a registered agent abroad, who bills you directly."}</p>
      <Link href={`/registrations/${item.slug}`} className="hue-btn">Papers and steps <Arw /></Link>
    </article>
  );
}

export default function RegistrationsPage() {
  return (
    <Layout cta={{ title: "Not sure which filing you need? Ask us.", message: ASK, label: "Ask which filing I need" }}>
      <BreadcrumbLd seoKey="registrations" />
      <PageHero
        photo="IMG-B07"
        title="GST, Udyam and IEC, filed for you."
        sub="Our fee and the government fee shown separately. Government fees are paid in your name."
        cta={<WhatsAppCTA message={ASK} context="hero" label="Ask which filing I need" />}
      />

      <Section id="which" title="Which ones do you need?" lead="Tick what your business does. You see the filings and the cost.">
        <FilingFinder />
      </Section>

      <Section id="filings" title="What we file" tone="mist" lead={<>We prepare and submit with the papers and one-time passwords you share. The department decides. Starting from zero? <Link href="/solutions/launch">See everything a new business needs</Link>.</>}>
        <div className="tl">{registrations.slice(0, 3).map((r) => <Filing key={r.slug} item={r} />)}</div>
        <div className="tl is-two" id="abroad">{registrations.slice(3).map((r) => <Filing key={r.slug} item={r} />)}</div>
      </Section>

      <Section id="track" title="Follow each filing without asking" tone="navy" side lead="Tap a step to see who does what at each point.">
        <FilingView />
      </Section>

      <Section id="fees" title="Our fee, and the government's" side lead={<>Some costs are billed by others. <Link href="/registrations/charges">See every charge outside our fee</Link>.</>}>
        <FeeBars />
      </Section>
    </Layout>
  );
}
