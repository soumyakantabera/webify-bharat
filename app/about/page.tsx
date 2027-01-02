import type { Metadata } from "next";
import { KeyRound, MapPin, MessageCircle, Ruler, Scale, UserCheck, Users } from "lucide-react";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BusinessDetails } from "@/components/BusinessDetails";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Owns, Section } from "@/components/site/sections";
import { ConnectView } from "@/components/site/views";
import { IndiaDotMap } from "@/components/svg/IndiaDotMap";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { cities } from "@/lib/cities";
import { pageMetadata } from "@/lib/page-seo";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("about");

const VALUES = [
  { icon: Ruler, name: "Custom", text: "Every build starts from how your business works." },
  { icon: Scale, name: "Honest", text: "No invented numbers, guaranteed rankings or surprise fees. If we're not the right fit, we say so." },
  { icon: KeyRound, name: "Yours", text: "Your domain, brand, data and accounts stay yours. Leave any day with a full data export." },
  { icon: MapPin, name: "Local", text: "Built for Indian businesses: UPI, GST, WhatsApp and the languages your customers speak." },
];

const WHO = [
  { icon: UserCheck, name: "A founding team", text: "Owns every project, start to finish." },
  { icon: Users, name: "Specialist freelancers", text: "Design, development and marketing, when a project needs them." },
  { icon: MessageCircle, name: "One WhatsApp chat", text: "You always know who is responsible for your work." },
];

export default function AboutPage() {
  return (
    <Layout cta={{ title: "Tell us how your business works. We'll build around it.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey="about" />
      <PageHero
        photo="IMG-B08"
        title="We build and run software for small Indian businesses."
        sub="Your website, orders, payments and records in one system, with every customer in your own list. We work remotely over WhatsApp, from Kolkata."
        cta={<WhatsAppCTA message={WA_MSG.default} context="hero" label="Talk to us" />}
      />
      <Section id="story" title="Why we exist">
        <div className="tv">
          <div className="nx-prose">
            <p>Many owners reach their own regulars through someone else&apos;s listing, app or inbox. Their tools don&apos;t talk to each other, so orders, payments and invoices get typed twice.</p>
            <p>Zoho, Odoo, Tally, Google and Razorpay are good products. Choosing them, setting them up and joining them for one business is the hard part. We do that, and build the pieces that don&apos;t exist yet.</p>
            <p>Then we keep it running for a flat monthly fee.</p>
          </div>
          <ConnectView />
        </div>
      </Section>
      <Section id="values" title="What we hold to" tone="mist">
        <ul className="pn is-4">{VALUES.map((v) => <li key={v.name}><v.icon size={46} strokeWidth={2.2} aria-hidden="true" /><div><h3>{v.name}</h3><p>{v.text}</p></div></li>)}</ul>
      </Section>
      <Section id="ownership" title="What's yours and what we run" side>
        <Owns />
      </Section>
      <Section id="where" title="Based in Kolkata, working across India" tone="navy" side lead={<>We have pages for {cities.length} cities, and work with businesses anywhere in India. <Link href="/cities">Find your city</Link>.</>}>
        <div className="im-navy"><IndiaDotMap /></div>
      </Section>
      <Section id="team" title="Who does the work">
        <ul className="pn">{WHO.map((v) => <li key={v.name}><v.icon size={46} strokeWidth={2.2} aria-hidden="true" /><div><h3>{v.name}</h3><p>{v.text}</p></div></li>)}</ul>
      </Section>
      <Section id="details" title="Who you're dealing with" tone="mist" side>
        <BusinessDetails />
      </Section>
    </Layout>
  );
}
