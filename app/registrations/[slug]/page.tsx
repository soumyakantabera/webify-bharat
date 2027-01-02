import { Arw } from "@/components/Glyph";
import { BadgeCheck, FileCheck, FileUp, Globe2, Handshake, Landmark, MessageCircleQuestion, PackageCheck, Send, Ship, Store, Wallet, X, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { PaperList } from "@/components/try/PaperList";
import { PageHero } from "@/components/tiles";
import type { PhotoId } from "@/lib/photos";
import { getStage } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { getRegistration, registrationMessage, registrations } from "@/lib/registrations";

export const dynamicParams = false;

export function generateStaticParams() {
  return registrations.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`registration:${slug}`);
}

const LOOK: Record<string, LucideIcon> = { gst: FileCheck, udyam: Store, iec: Ship, "uk-vat": Globe2, "eu-vat": PackageCheck };
const PHOTO: Record<string, PhotoId> = { gst: "IMG-BL06", udyam: "IMG-I-MFG-1", iec: "IMG-I-EXP-2", "uk-vat": "IMG-H04", "eu-vat": "IMG-B02" };

const HOME = [
  [Send, "You send the papers", "On WhatsApp. Photos and PDFs are fine."],
  [FileUp, "We file it", "On the official portal. You share the one-time password."],
  [MessageCircleQuestion, "They may ask something", "We tell you what they want and draft the reply."],
  [BadgeCheck, "It comes in your name", "The department decides and issues it to you."],
] as const;
const ABROAD = [
  [Send, "You send the details", "Your shop link, what you sell and where it ships from."],
  [Handshake, "We find the right agent", "You see their fee and ours before you pay."],
  [FileUp, "They file it", "We collect the papers and answer their questions with you."],
  [BadgeCheck, "You get the answer", "The tax office decides. We add the number to your checkout."],
] as const;

export default async function RegistrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getRegistration(slug);
  if (!item) notFound();
  const message = registrationMessage(item);
  const label = `Start my ${item.short}`;
  const steps = item.includedIn.length ? HOME : ABROAD;

  return (
    <Layout cta={{ title: `Ready to file ${item.short}? Send us a message.`, message, label }}>
      <BreadcrumbLd seoKey={`registration:${item.slug}`} />
      <PageHero
        photo={PHOTO[item.slug]}
        title={`${item.name}, filed for you.`}
        sub={item.forWhom}
        cta={<WhatsAppCTA message={message} context="hero" label={label} />}
      />

      <Section id="fees" title="What it costs" lead="Two separate numbers. We never add one to the other.">
        <div className="ow fo">
          <article className="hue-blue">
            <Wallet size={54} strokeWidth={2.1} aria-hidden="true" />
            <h3>Our fee</h3>
            <p className="fo-n">{item.ourFee}</p>
            <p>{item.includedIn.length ? `Included in the ${item.includedIn.map((s) => getStage(s)!.name).join(" and ")} plan${item.includedIn.length > 1 ? "s" : ""}.${item.planFee ? ` ${item.planFee} if you are on Starter.` : ""}` : "Quoted after a short chat, before you pay anything."}</p>
          </article>
          <article className="hue-slate">
            <Landmark size={54} strokeWidth={2.1} aria-hidden="true" />
            <h3>Government fee</h3>
            <p className="fo-n">{item.govFee}</p>
            <p>{item.govNote}</p>
          </article>
        </div>
      </Section>

      <Section id="documents" title="The papers you need" tone="mist" lead="Tick what you have. We check the official list again before we file.">
        <PaperList filing={item.short} papers={item.documents} />
      </Section>

      <Section id="steps" title="How it goes" tone="navy">
        <ol className="nx-steps is-4">{steps.map(([I, n, t]) => <li key={n}><I size={42} strokeWidth={2.2} aria-hidden="true" /><h3>{n}</h3><p>{t}</p></li>)}</ol>
      </Section>

      <Section id="not-included" title="What's not included" side lead={item.refuse}>
        <ul className="no">{item.notIncluded.map((n) => <li key={n}><X size={26} strokeWidth={2.6} aria-hidden="true" />{n}</li>)}</ul>
        <p className="nx-after">Official site: <a href={item.portalUrl} target="_blank" rel="noopener noreferrer">{item.portal} <Arw dir="out" /></a>. <Link href="/registrations/charges">Other charges</Link></p>
      </Section>

      <Section id="others" title="Other filings" tone="mist">
        <ul className="st">{registrations.filter((r) => r.slug !== item.slug).map((r) => { const I = LOOK[r.slug]; return <li key={r.slug}><Link href={`/registrations/${r.slug}`}><I size={46} strokeWidth={2.2} aria-hidden="true" /><strong>{r.name}</strong><span>Our fee: {r.ourFee.toLowerCase()}</span></Link></li>; })}</ul>
      </Section>
    </Layout>
  );
}
