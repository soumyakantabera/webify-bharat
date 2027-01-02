import { CreditCard, Globe2, Handshake, KeyRound, Landmark, Languages, Megaphone, MessageCircle, Package, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { ChargesView } from "@/components/try/ChargesView";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { pageMetadata } from "@/lib/page-seo";

export const metadata: Metadata = pageMetadata("registrations-charges");

const ASK = "Hi! Can you list every charge for my registration?";
type Row = [LucideIcon, string, string, string];
const FILING: Row[] = [
  [Landmark, "Government fees", "Paid on the portal, with the receipt in your name. Never marked up.", "The department, such as DGFT"],
  [KeyRound, "Digital signature (DSC)", "Only if a portal asks your kind of company for one.", "A certifying authority"],
  [Handshake, "Overseas agent or intermediary", "For UK VAT or EU IOSS. Quoted before you pay.", "A registered UK or EU firm"],
  [Languages, "Translation or attestation", "Only if a foreign authority asks for it. Quoted first.", "A translator or notary"],
];
const RUNNING: Row[] = [
  [CreditCard, "Payment gateway fees", "Their published rate, charged on each payment.", "Razorpay, Cashfree or Stripe"],
  [MessageCircle, "WhatsApp message charges", "For template messages such as reminders and offers, on the WhatsApp Business Platform.", "Meta or its partners"],
  [Package, "Software licences", "Billed in your own account.", "Zoho, Odoo, Google or Microsoft"],
  [Globe2, "Domain renewal", "Renewed in your name, so the domain stays yours.", "Your domain registrar"],
  [Megaphone, "Ad spend", "Paid directly, from your own account.", "Google or Meta"],
];

const List = ({ rows }: { rows: Row[] }) => <ul className="br ch">{rows.map(([I, name, how, who]) => <li key={name}><I size={46} strokeWidth={2.2} aria-hidden="true" /><div><h3>{name}</h3></div><p>{how}</p><b><span>Billed by</span> {who}</b></li>)}</ul>;

export default function ChargesPage() {
  return (
    <Layout cta={{ title: "Want a full list for your case? Ask us.", message: ASK }}>
      <BreadcrumbLd seoKey="registrations-charges" />
      <PageHero
        photo="IMG-B06"
        title="Charges outside our fee."
        sub="Someone else bills these. We list them before you pay, so you can see the whole cost."
        cta={<WhatsAppCTA message={ASK} context="charges" label="Ask about my case" />}
      />
      <Section id="filing" title="When we file something" lead={<>Our own fees are on <Link href="/registrations#fees">the filings page</Link>.</>}>
        <List rows={FILING} />
      </Section>
      <Section id="running" title="When your system is running" tone="mist" lead={<>Our own prices are on <Link href="/pricing">the pricing page</Link>.</>}>
        <List rows={RUNNING} />
      </Section>
      <Section id="month" title="Add up one month" lead="Change the numbers to yours. Every rate comes from the company that bills it.">
        <ChargesView />
      </Section>
    </Layout>
  );
}
