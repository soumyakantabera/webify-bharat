import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { FaqList } from "@/components/FaqList";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { AdviceTable } from "@/components/pricing/AdviceTable";
import { Section } from "@/components/site/sections";
import { Tabs } from "@/components/site/Tabs";
import { PageHero } from "@/components/tiles";
import { AdviceFinder } from "@/components/try/AdviceFinder";
import { RoadmapView } from "@/components/try/RoadmapView";
import { CalendarPlus, CircleDot, Repeat } from "lucide-react";
import { ADVISORY_RULES, ADVISORY_START, advisoryAddons, advisoryOneOffs, COMPASS_CREDIT, compassOffers } from "@/lib/compass";
import { pageMetadata } from "@/lib/page-seo";
import { gstNote } from "@/lib/site";
import { WA_MSG, waCompass } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("strategy");

const ic = { size: 30, strokeWidth: 2.2, "aria-hidden": true } as const;

const FAQS = [
  { q: "What is free and what is paid?", a: `The first WhatsApp chat is free: tell us what's not working and we say where to start. Written audits, roadmaps and monthly advice are paid, because they are written for your business alone.${COMPASS_CREDIT.compassCreditable ? " A session, audit or roadmap is credited in full against your setup if you sign within 60 days." : ""}` },
  { q: "Will you tell me if I don't need custom software?", a: "Yes. If Zoho, Odoo, Google or Microsoft does the job, the roadmap says so, with the licence cost." },
  { q: "What do you work from?", a: ADVISORY_RULES[0] },
  { q: "Do you replace my CA?", a: ADVISORY_RULES[1] },
  { q: "When can monthly advice start?", a: `${ADVISORY_START[1].text} Or start fresh: ${ADVISORY_START[0].text.charAt(0).toLowerCase()}${ADVISORY_START[0].text.slice(1)}` },
  { q: "How do the weekly meetings work?", a: ADVISORY_RULES[2] },
  { q: "Am I locked in?", a: ADVISORY_RULES[3] },
  { q: "Can you promise a profit?", a: "No. We promise clear numbers, a plan, and follow-through every week." },
];

export default function Strategy() {
  const gst = gstNote();
  const once = [...compassOffers, ...advisoryOneOffs];
  return (
    <Layout cta={{ title: "One session. A clear plan.", message: WA_MSG.strategy, label: "Book a strategy session" }}>
      <BreadcrumbLd seoKey={"strategy"} />
      <PageHero
        photo="IMG-R03"
        title="Know what to build before you spend a rupee on it."
        sub="A practical plan for your website, payments, software and marketing. If you want it, ongoing help with your numbers and profit."
        cta={<WhatsAppCTA message={WA_MSG.strategy} context="hero" label="Book a strategy session" />}
      />

      <Section id="who" title="What sounds like you?" lead="Choose one. You see the piece of work that answers it, and what it costs.">
        <AdviceFinder />
      </Section>

      <Section id="sample-roadmap" title="What a roadmap looks like" tone="mist" side lead="Not a thick report. What to do in which month, in what order, and why.">
        <RoadmapView />
      </Section>

      <Section id="offers" title="Every session and plan, with its price" lead={`Once, or every month.${gst ? ` Prices ${gst}.` : ""} ${COMPASS_CREDIT.compassCreditable ? "A session, audit or roadmap comes off your setup fee if you sign within 60 days." : ""}`}>
        <Tabs label="Kind of advice" items={[
          { id: "pay-as-you-go", name: "One time", icon: <CircleDot {...ic} />, body: (
            <ul className="of">{once.map((o) => <li key={o.slug}><div><h4>{o.name}</h4><p>{o.what}.</p></div><span>{o.deliverable}</span><b>{o.price}</b><WhatsAppCTA message={waCompass(o.name)} context={`once-${o.slug}`} variant="ghost">Ask<span className="sr-only"> about the {o.name}</span></WhatsAppCTA></li>)}</ul>
          ) },
          { id: "advisory", name: "Every month", icon: <Repeat {...ic} />, body: <AdviceTable /> },
          { id: "advisory-addons", name: "Extras", icon: <CalendarPlus {...ic} />, body: (
            <ul className="of is-3">{advisoryAddons.map((a) => <li key={a.name}><div><h4>{a.name}</h4></div><span>{a.note}</span><b>{a.price}</b></li>)}</ul>
          ) },
        ]} />
      </Section>

      <Section id="faq" title="Questions owners ask" tone="mist" side>
        <FaqList items={FAQS.map((f, i) => ({ key: `strategy-${i}`, q: f.q, a: f.a, category: "process" as const }))} />
      </Section>
    </Layout>
  );
}
