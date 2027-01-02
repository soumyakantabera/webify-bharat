import { AppWindow, ArrowRight, CalendarPlus, Check, ClipboardCheck, Clock, FileText, Flag, Globe2, HardDrive, IndianRupee, LayoutDashboard, LifeBuoy, Link2, MapPin, Megaphone, MessageCircle, Package, ShoppingBag, Store, TrendingUp, Users, Wrench, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { glossify } from "@/components/clarity/glossify";
import Layout from "@/components/Layout";
import { RedirectStub, redirectMetadata } from "@/components/RedirectStub";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { PLAN_SAMPLES, SampleTabs } from "@/components/site/SampleTabs";
import { Tabs } from "@/components/site/Tabs";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { kinds } from "@/lib/kinds";
import { addons, featureRows, getStage, limitRows, OVER_LIMIT_RULE, stages, type FeatureGroup, type LimitKey, type LimitValue } from "@/lib/offers";
import { pageMetadata } from "@/lib/page-seo";
import { PLAN_PHOTO } from "@/lib/photos";
import { oldSlugs, redirectFor } from "@/lib/redirects";
import { gstNote } from "@/lib/site";
import { waTier } from "@/lib/wa";

export const dynamicParams = false;

export function generateStaticParams() {
  // Old slugs render static redirect stubs for the GitHub Pages export.
  return [...stages.map((s) => s.slug), ...oldSlugs("/pricing/")].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const moved = redirectFor(`/pricing/${slug}`);
  if (moved) return redirectMetadata(moved);
  return pageMetadata(`stage:${slug}`);
}

const ic = { size: 54, strokeWidth: 2.1, "aria-hidden": true } as const;
const START: [LucideIcon, string, string][] = [
  [MessageCircle, "Say hello", "Message us on WhatsApp. A real person replies within a few hours."],
  [AppWindow, "See a prototype", "A free first chat and a private walkthrough."],
  [ClipboardCheck, "Approve the scope", "A written scope and price on WhatsApp."],
  [Link2, "Lock your start date", "Pay the setup and first month by payment link."],
  [Flag, "Go live", "We design, build and launch. Monthly billing starts at launch."],
];
const GROUPS: { group: FeatureGroup; name: string; icon: LucideIcon }[] = [
  { group: "Website", name: "Your website", icon: Globe2 },
  { group: "Sell & pay", name: "Selling and getting paid", icon: IndianRupee },
  { group: "Run the business", name: "Running the business", icon: LayoutDashboard },
  { group: "Marketing", name: "Being found", icon: Megaphone },
  { group: "Support", name: "Support", icon: LifeBuoy },
];
const LIMIT_ICON: Record<LimitKey, LucideIcon> = { pages: FileText, users: Users, products: Package, orders: ShoppingBag, automations: MessageCircle, integrations: Link2, locations: MapPin, changeHours: Clock, storageGb: HardDrive };
const HUE: Record<string, string> = { starter: "teal", business: "blue", command: "indigo", custom: "slate" };
const show = (v: LimitValue) => (v === "agreed" ? "As agreed" : v === "unlimited" ? "No limit" : (v ?? 0).toLocaleString("en-IN"));
const tidy = (t: string) => t.replace(" · ", ", ").replace(" — ", ", ");

/** A working system that shows what this plan does. */
const TRY: Record<string, { href: string; name: string; text: string }> = {
  business: { href: "/prototypes#restaurant", name: "Try a Business-size system", text: "Order as the customer, then take the order as the owner." },
  command: { href: "/prototypes#dealer", name: "Try a Command-size system", text: "Dealers, stock, dispatch and invoices, all working." },
};

export default async function StagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const moved = redirectFor(`/pricing/${slug}`);
  if (moved) return <RedirectStub to={moved} />;
  const stage = getStage(slug);
  if (!stage) notFound();
  const gst = gstNote();
  const next = stages[stages.findIndex((s) => s.slug === stage.slug) + 1];
  const limits = limitRows.filter((r) => r.cells[stage.slug] !== null);
  const fits = kinds.filter((k) => k.plan === stage.slug);
  const extra = (kind: "monthly" | "one-time") => addons.filter((a) => a.kind === kind && (a.availableOn === "All" || a.availableOn.includes(stage.name)));
  const gains = next ? featureRows.filter((r) => r.cells[next.slug] !== false && r.cells[next.slug] !== r.cells[stage.slug] && r.label !== "Support").slice(0, 6) : [];
  const list = (kind: "monthly" | "one-time") => <ul className="pl-adds">{extra(kind).map((a) => <li key={a.slug}><span>{a.name}</span><b>{tidy(a.price)}{kind === "monthly" ? " a month" : ""}</b></li>)}</ul>;
  const tryIt = TRY[stage.slug];

  return (
    <Layout cta={{ title: `Interested in ${stage.name}? We'll scope it for you.`, message: waTier(stage.name), label: "Get my quote" }}>
      <BreadcrumbLd seoKey={`stage:${slug}`} />
      <PageHero
        photo={PLAN_PHOTO[stage.slug]}
        title={`${stage.name}: ${stage.tagline.charAt(0).toLowerCase()}${stage.tagline.slice(1)}`}
        sub={
          <span className="pl-price">
            <strong>{stage.monthly}<small> a month{gst ? ` ${gst}` : ""}</small></strong>
            <span>{stage.from ? `Setup ${stage.setup}, once.` : `${stage.setup} setup, once.`} {stage.slug === "custom" ? "Quoted after a strategy session." : `${stage.annual.replace("/yr", "")} if you pay yearly.`}</span>
          </span>
        }
        cta={<WhatsAppCTA message={waTier(stage.name)} context="hero" label="Get my quote" />}
      />

      <Section id="included" title={`What ${stage.name} includes`} lead={`Best for: ${stage.bestFor.charAt(0).toLowerCase()}${stage.bestFor.slice(1)}.${stage.slug === "custom" ? " Users, pages, products and every other limit are agreed with you in writing." : ""}`}>
        <div className="pl-inc">
          {GROUPS.map((g) => {
            const rows = featureRows.filter((r) => r.group === g.group && r.cells[stage.slug] !== false);
            return rows.length ? (
              <article key={g.group}>
                <g.icon size={46} strokeWidth={2.2} aria-hidden="true" />
                <h3>{g.name}</h3>
                <ul>{rows.map((r) => { const v = r.cells[stage.slug]; return <li key={r.label}><Check size={20} strokeWidth={2.8} aria-hidden="true" /><span>{glossify(r.label === "Support" ? "Help on WhatsApp" : tidy(r.label))}{typeof v === "string" && v !== "₹0" ? <b>{v}</b> : null}</span></li>; })}</ul>
              </article>
            ) : null;
          })}
        </div>
      </Section>

      <Section id="try" title={`Try what ${stage.name} does`} tone="navy" lead={stage.slug === "starter" ? "Working samples of what you get first. Everything inside is sample data." : "Working samples of the parts this plan brings. Everything inside is sample data."}>
        <SampleTabs label={`Parts of ${stage.name}`} items={PLAN_SAMPLES[stage.slug]} />
      </Section>

      {stage.slug !== "custom" ? (
      <Section id="limits" title="How much of it you get" tone="mist" lead={OVER_LIMIT_RULE}>
        <ul className={`pl-lim${limits.length % 4 ? " is-3" : ""}`}>{limits.map((r) => { const I = LIMIT_ICON[r.key]; return <li key={r.key}><I size={42} strokeWidth={2.2} aria-hidden="true" /><strong>{show(r.cells[stage.slug])}</strong><span>{r.label.replace(" (non-rollover)", "")}</span></li>; })}</ul>
      </Section>
      ) : null}

      <Section id="next" title={next ? "Who it suits, and when to move up" : "Built from zero, run for you"}>
        <div className="tl is-two">
          <article className={`hue-${HUE[stage.slug]}`}>
            <Store {...ic} />
            {fits.length ? (
              <><h3>Businesses that usually start here</h3><ul className="pl-fits">{fits.map((k) => <li key={k.name}><k.icon size={22} strokeWidth={2.2} aria-hidden="true" />{k.name}</li>)}</ul></>
            ) : stage.slug === "starter" ? (
              <><h3>Any business that needs to be found first</h3><p>A proper website, a Google profile and business email. Add bookings, payments or a small store when you need them.</p></>
            ) : (
              <><h3>Work that no ready plan fits</h3><p>Unique workflows, several units or a platform. We start with a strategy session, then quote it. The setup is paid 40% at the start, 40% at the preview and 20% before launch.</p></>
            )}
            {tryIt ? <p>{tryIt.text}</p> : null}
            <Link href={tryIt?.href ?? (stage.slug === "custom" ? "/strategy" : "/what-we-do#who")} className="hue-btn">{tryIt?.name ?? (stage.slug === "custom" ? "About the strategy session" : "Find your business")}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link>
          </article>
          {next ? (
            <article className={`hue-${HUE[next.slug]}`}>
              <TrendingUp {...ic} />
              <h3>Move up to {next.name} when you need</h3>
              <ul>{gains.map((r) => <li key={r.label}>{r.label.split(" (")[0].split(" — ")[0]}{typeof r.cells[next.slug] === "string" && r.cells[stage.slug] !== false ? `: ${String(r.cells[next.slug]).replace("Full Desk", "full")}` : ""}</li>)}</ul>
              <p>{next.monthly} a month. Once you need two or three extras, moving up is usually cheaper. We tell you when.</p>
              <Link href={`/pricing/${next.slug}`} className="hue-btn">See {next.name}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link>
            </article>
          ) : null}
        </div>
        <p className="nx-after"><Link href="/pricing#compare">Compare all four plans</Link></p>
      </Section>

      <Section id="start" title="How to start" tone="navy">
        <ol className="pl-go">{START.map(([I, name, text]) => <li key={name}><I size={46} strokeWidth={2.2} aria-hidden="true" /><h3>{name}</h3><p>{text}</p></li>)}</ol>
        <p className="nx-after">{tidy(stage.terms)}</p>
      </Section>

      {stage.slug !== "custom" ? (
        <Section id="addons" title={`Extras you can add to ${stage.name}`} tone="mist">
          <Tabs label="Kind of extra" items={[{ id: "extra-monthly", name: "Monthly", icon: <CalendarPlus size={28} strokeWidth={2.2} aria-hidden="true" />, body: list("monthly") }, { id: "extra-once", name: "One time", icon: <Wrench size={28} strokeWidth={2.2} aria-hidden="true" />, body: list("one-time") }]} />
        </Section>
      ) : null}
    </Layout>
  );
}
