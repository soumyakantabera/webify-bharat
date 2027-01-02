import { Globe, LayoutDashboard, MapPin, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { GapList, Owns, Section } from "@/components/site/sections";
import { KindFinder } from "@/components/site/KindFinder";
import { SampleTabs } from "@/components/site/SampleTabs";
import { BrandView, InvoiceView, LocalView, StoreView } from "@/components/site/views";
import { PageHero } from "@/components/tiles";
import { ServiceScenes } from "@/components/site/Scenes";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";

export const metadata: Metadata = pageMetadata("what-we-do");

const ic = { size: 30, strokeWidth: 2.2, "aria-hidden": true } as const;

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
      <Section id="try" title="Use one of each" tone="navy" lead="Four working samples, one for each service. Everything inside is sample data.">
        <SampleTabs label="Services" items={[
          { id: "website", name: "Website", icon: <Globe {...ic} />, title: "Your name on a page of its own", text: "Type your business name. Colours, address and page follow.", view: <BrandView /> },
          { id: "orders", name: "Orders and payments", icon: <ShoppingBag {...ic} />, title: "A reorder that ends in one payment button", text: "Be the customer: change last month's list and pay.", view: <StoreView /> },
          { id: "system", name: "Business system", icon: <LayoutDashboard {...ic} />, title: "A GST invoice that works itself out", text: "Change a quantity, or send the goods to another state.", view: <InvoiceView /> },
          { id: "marketing", name: "Marketing", icon: <MapPin {...ic} />, title: "The same shop, with its profile filled in and left empty", text: "Search nearby as a customer would.", view: <LocalView trade="retail" /> },
        ]} />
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
