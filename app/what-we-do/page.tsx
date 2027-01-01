import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { GapList, Owns, Section, TradeCards } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { ServiceScenes } from "@/components/site/Scenes";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";

export const metadata: Metadata = pageMetadata("what-we-do");

export default function WhatWeDo() {
  return (
    <Layout>
      <BreadcrumbLd seoKey="what-we-do" />
      <PageHero
        photo="IMG-BL05"
        card={["Lifebuoy", "Hosting, backups, support", "In every plan"]}
        icon="SquaresFour"
        hue="blue"
        title="Four services. One monthly plan."
        sub="Start with a website, or go straight to orders, payments and a full business system. Move up when you need to."
        cta={<WhatsAppCTA context="hero" label="Ask which one fits" />}
      />
      <Section id="services" title="What we do">
        <ServiceScenes />
        <p className="nx-after">Screens show sample data. Hosting, backups and WhatsApp support are in every plan; setup fees are on the <Link href="/pricing">pricing page</Link>.</p>
      </Section>
      <Section id="who" title="Built around how your trade works">
        <TradeCards />
      </Section>
      <Section id="gap" title="Where we fit with the tools you have" tone="mist">
        <GapList />
      </Section>
      <Section id="ownership" title="What's yours and what we look after">
        <Owns />
        <p className="nx-after">
          Want the technical detail? See <Link href="/systems">every system we can build</Link> and <Link href="/integrations">the tools we connect</Link>.
        </p>
      </Section>
    </Layout>
  );
}
