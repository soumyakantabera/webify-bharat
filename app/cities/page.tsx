import { KeyRound, MessageCircle, MonitorSmartphone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CityExplorer } from "@/components/cities/CityExplorer";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { IndiaDotMap } from "@/components/svg/IndiaDotMap";
import { CitySearch } from "@/components/try/CitySearch";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { cities, CITY_ZONES } from "@/lib/cities";
import { pageMetadata } from "@/lib/page-seo";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("cities");
const ic = { size: 54, strokeWidth: 2.1, "aria-hidden": true } as const;

export default function CitiesPage() {
  const list = [...cities].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <Layout cta={{ title: "Wherever you are, we're one WhatsApp away.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey={"cities"} />
      <PageHero
        photo="IMG-BL04"
        title="From Leh to Port Blair, same team and same prices."
        sub="We work over WhatsApp, wherever you are. The steps and the prices are the same in every city."
        cta={<WhatsAppCTA message={WA_MSG.default} context="hero" label="Talk about my business" />}
      />

      <Section id="find-city" title="Find your city" tone="mist">
        <CityExplorer zones={CITY_ZONES.map(({ id, label }) => ({ id, label }))} map={<IndiaDotMap />} items={list.map(({ slug, zone, name, state, hub }) => ({ slug, zone, name, state: state.split(" (")[0], hub }))} />
      </Section>

      <Section id="near" title="“Near me” works the same in every city" side lead={<>People search by what they need, then pick from the map. See what a filled-in profile does for you. <Link href="/marketing/local">How we look after it</Link>.</>}>
        <CitySearch />
      </Section>

      <Section id="remote" title="No office visit needed" tone="mist">
        <div className="tl">
          <article className="hue-teal"><MessageCircle {...ic} /><h3>WhatsApp first</h3><p>Questions, updates and approvals happen in one chat with the team building your system.</p></article>
          <article className="hue-indigo"><MonitorSmartphone {...ic} /><h3>We show you on a call</h3><p>We show progress on a short call or video. You don&apos;t need a laptop to follow along.</p></article>
          <article className="hue-steel"><KeyRound {...ic} /><h3>Everything in your name</h3><p>The domain, accounts and data are yours, wherever you are.</p></article>
        </div>
      </Section>
    </Layout>
  );
}
