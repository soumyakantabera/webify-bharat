import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { GapList, Owns, Section } from "@/components/site/sections";
import { KindFinder } from "@/components/site/KindFinder";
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
        photo="IMG-H01"
        title="Four services. One monthly plan."
        sub="Start with a website, or go straight to orders, payments and a full business system. Move up when you need to."
        cta={<WhatsAppCTA context="hero" label="Ask which one fits" />}
      />
      <Section id="services" title="What we do">
        <ServiceScenes />
        <p className="nx-after">Screens show sample data. Hosting, backups and WhatsApp support are in every plan; setup fees are on the <Link href="/pricing">pricing page</Link>.</p>
      </Section>
      <Section id="who" title="Whatever you run, we build around it" tone="mist" lead="Pick your business, or type it. You see what we would build first, and a working system close to it.">
        <KindFinder />
      </Section>
      <Section id="gap" title="Where we fit with the tools you have">
        <GapList />
      </Section>
      <Section id="ownership" title="What's yours and what we look after" tone="mist">
        <Owns />
        <p className="nx-after">
          Want the technical detail? See <Link href="/systems">every system we can build</Link> and <Link href="/integrations">the tools we connect</Link>.
        </p>
      </Section>
    </Layout>
  );
}
