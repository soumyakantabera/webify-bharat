import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BusinessDetails } from "@/components/BusinessDetails";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Owns, Section } from "@/components/site/sections";
import { IndiaDotMap } from "@/components/svg/IndiaDotMap";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { cities } from "@/lib/cities";
import { pageMetadata } from "@/lib/page-seo";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("about");

const VALUES = [
  ["Custom", "Every build starts from how your business works."],
  ["Honest", "No invented numbers, guaranteed rankings or surprise fees. If we're not the right fit, we say so."],
  ["Owned", "Your domain, brand, data and accounts stay yours. Leave any day with a full data export."],
  ["Local", "Built for Indian businesses: UPI, GST, WhatsApp and the languages your customers speak."],
];

export default function AboutPage() {
  return (
    <Layout cta={{ title: "Tell us how your business works. We'll build around it.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey="about" />
      <PageHero
        title="We build and run software for small Indian businesses."
        sub="Your website, orders, payments and records in one system, with every customer in your own list. We work remotely over WhatsApp, from Kolkata."
        cta={<WhatsAppCTA message={WA_MSG.default} context="hero" label="Talk to us" />}
      />
      <Section id="story" title="Why we exist" side>
        <div className="nx-prose">
          <p>Many owners reach their own regulars through someone else&apos;s listing, app or inbox. Their tools don&apos;t talk to each other, so orders, payments and invoices get typed twice.</p>
          <p>Zoho, Odoo, Tally, Google and Razorpay are good products. Choosing them, setting them up and joining them for one business is the hard part. We do that, and build the pieces that don&apos;t exist yet.</p>
          <p>Then we keep it running for a flat monthly fee.</p>
        </div>
      </Section>
      <Section id="values" title="What we hold to" tone="mist" side>
        <ul className="nx-plain">{VALUES.map(([n, t]) => <li key={n}><strong>{n}.</strong> {t}</li>)}</ul>
      </Section>
      <Section id="ownership" title="What's yours and what we run" side>
        <Owns />
      </Section>
      <Section id="team" title="Who does the work" tone="mist" side>
        <div className="nx-prose">
          <p>A small founding team owns every project and works with specialist freelancers for design, development and marketing. You always know who&apos;s responsible for your work.</p>
        </div>
      </Section>
      <Section id="where" title="Based in Kolkata, working across India" side>
        <div className="nx-mock"><IndiaDotMap className="about-map" /></div>
        <p className="nx-after">We have pages for {cities.length} cities, and work with businesses anywhere in India. <Link href="/cities">Find your city</Link></p>
      </Section>
      <Section id="details" title="Who you're dealing with" tone="mist" side>
        <BusinessDetails />
      </Section>
    </Layout>
  );
}
