import { CreditCard, Flag, Globe, Mail, MessageCircle, MessagesSquare, Palette, Search, Stamp, UsersRound, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { FeeBars } from "@/components/site/blocks";
import { Section } from "@/components/site/sections";
import { FilingView } from "@/components/site/views";
import { PageHero } from "@/components/tiles";
import { StartList } from "@/components/try/StartList";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-seo";
import { getPath } from "@/lib/paths";
import { LAUNCH_STEPS } from "@/lib/process";

export const metadata: Metadata = pageMetadata("launch");

const SIX = [
  { icon: Palette, name: "A designer", job: "Logo, colours, pages" },
  { icon: Wrench, name: "A developer", job: "The website or store" },
  { icon: CreditCard, name: "A payment agent", job: "Gateway and KYC" },
  { icon: MessageCircle, name: "A WhatsApp vendor", job: "Number and messages" },
  { icon: Search, name: "An SEO person", job: "Google and maps" },
  { icon: Mail, name: "An IT person", job: "Domain and email" },
];

const STEP = [
  { icon: MessagesSquare, text: "You tell us the idea. We write down what it needs and what it costs." },
  { icon: Stamp, text: "GST and Udyam go in first. IEC too, if you export." },
  { icon: Palette, text: "Name, logo and colours, approved by you." },
  { icon: Globe, text: "A private preview. Nothing is public yet." },
  { icon: CreditCard, text: "A test payment reaches your own bank account." },
  { icon: Flag, text: "We switch it on and stay with you." },
];

export default function Launch() {
  const path = getPath("launch")!;
  return (
    <Layout cta={{ title: "Tell us your idea.", message: path.waMessage, label: path.cta, path: "launch" }}>
      <BreadcrumbLd seoKey={"launch"} />
      <PageHero
        photo="IMG-R04"
        title="From idea to open for business. We set up all of it."
        sub="Registrations, brand, website, payments, WhatsApp and books, ready on launch day. Every customer is yours from the first sale."
        cta={<WhatsAppCTA message={path.waMessage} context="hero" path="launch" label={path.cta} />}
      />

      <Section id="checklist" title="What a new business needs to open" lead="For first-time founders, home businesses going formal, new exporters and new branches. Tick what you have. We set up the rest.">
        <StartList />
      </Section>

      <Section id="countdown" title="From first chat to launch day" tone="navy" lead="How long it takes depends on government approvals and your documents. Your written scope says so honestly.">
        <ol className="nx-steps is-6">{LAUNCH_STEPS.map((s, i) => { const S = STEP[i]; return <li key={s}><S.icon size={42} strokeWidth={2.2} aria-hidden="true" /><h3>{s}</h3><p>{S.text}</p></li>; })}</ol>
      </Section>

      <Section id="filing" title="Know where every filing stands" side lead={<>What is sent, what is waiting, and what we still need from you. <Link href="/registrations">What we file, and the fees</Link>.</>}>
        <FilingView />
      </Section>

      <Section id="one-team" title="One team instead of six vendors" tone="mist" lead="We work alongside your CA. We don't replace them.">
        <div className="ot">
          <ul>{SIX.map((s) => <li key={s.name}><s.icon size={42} strokeWidth={2.2} aria-hidden="true" /><p><strong>{s.name}</strong>{s.job}</p></li>)}</ul>
          <article className="hue-indigo">
            <UsersRound size={64} strokeWidth={2} aria-hidden="true" />
            <h3>Webify Bharat does all six</h3>
            <p>One WhatsApp chat, one written scope, one team that answers for all of it.</p>
            <WhatsAppCTA message={path.waMessage} context="one-team" path="launch" label={path.cta} />
          </article>
        </div>
      </Section>

      <Section id="fees" title="Our fee and the government's, on separate lines" lead="Government fees are paid in your name.">
        <FeeBars />
      </Section>
    </Layout>
  );
}
