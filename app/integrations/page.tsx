import { Check, ReceiptText, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { LogoChip } from "@/components/LogoChip";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { BuildRoutes } from "@/components/site/blocks";
import { OrderPath } from "@/components/site/OrderPath";
import { Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { AccessView, BrandView, ConnectView } from "@/components/site/views";
import { getLogo, type Logo } from "@/lib/logos";
import { pageMetadata } from "@/lib/page-seo";
import { WA_MSG, waTool } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("integrations");

const ASK = waTool("Zoho / Tally / Odoo / Google / Microsoft");

const BY_JOB: { job: string; what: string; icon: string; ids: string[]; extra?: string }[] = [
  { job: "Accounting", what: "Bills and payments land in your books", icon: "Receipt", ids: ["tally", "zoho", "odoo"] },
  { job: "CRM and ERP", what: "Customers, orders and stock in step", icon: "Kanban", ids: ["zoho", "odoo", "erpnext"], extra: "Microsoft Dynamics on request" },
  { job: "Office", what: "Mail, files and sheets you already use", icon: "Briefcase", ids: ["google-workspace", "microsoft-365"] },
  { job: "Payments", what: "Each payment matched to its order", icon: "CreditCard", ids: ["razorpay", "cashfree", "stripe"] },
  { job: "Chat", what: "Orders and reminders on your number", icon: "ChatCircleDots", ids: ["whatsapp"] },
  { job: "Shipping", what: "Labels made, parcels tracked", icon: "Boat", ids: ["shiprocket"] },
];

const DATA = ["Each person sees only what their role allows", "Automatic backups of every business database", "Take your data out any time, and all of it if you leave", "Domain, payment account and WhatsApp number in your name"];

export default function Integrations() {
  return (
    <Layout tools={false} cta={{ title: "Tell us what you use today.", message: ASK, label: "Ask about my tools" }}>
      <BreadcrumbLd seoKey={"integrations"} />
      <PageHero
        title="Keep Tally, Zoho or Google. We join them into one system."
        sub="No starting over. We connect what you already use, or build only for you."
        cta={<WhatsAppCTA message={ASK} context="hero" label="Ask about my tools" />}
        visual={<ConnectView />}
      />

      <Section id="path" title="One order, from WhatsApp to your Tally">
        <OrderPath />
      </Section>

      <Section id="five-ways" title="Five ways to build it, one system at the end" tone="mist" lead="The route changes where we start and what setup costs. The system at the end is yours in every case.">
        <BuildRoutes />
      </Section>

      <Section id="by-job" title="The tools we connect, by job" lead="Logos show what works together. We're not an official partner unless we say so.">
        <ul className="jb">
          {BY_JOB.map((j) => (
            <li key={j.job}>
              <Icon name={j.icon} size={46} />
              <div><h3>{j.job}</h3><p>{j.what}</p></div>
              <div className="jb-logos">{j.ids.map((id) => getLogo(id)).filter((l): l is Logo => Boolean(l)).map((l) => <LogoChip key={l.id} logo={l} showNote={false} />)}{j.extra ? <span>{j.extra}</span> : null}</div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="budget-route" title="Ready apps, set up for you" tone="mist" lead="Standard needs and a tight budget? We set up Zoho or Odoo properly instead of building from zero.">
        <div className="ow">
          <article className="hue-indigo">
            <Wrench size={54} strokeWidth={2.1} aria-hidden="true" />
            <h3>What we do</h3>
            <ul>{["Choose the right apps and set them up", "Bring in your data from Excel or Tally", "Add the fields and screens you need", "Train your staff and stay on for support"].map((l) => <li key={l}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{l}</li>)}</ul>
          </article>
          <article className="hue-steel">
            <ReceiptText size={54} strokeWidth={2.1} aria-hidden="true" />
            <h3>What the app company bills</h3>
            <ul>{["Licences at their own price", "Paid to Zoho, Odoo, Google or Microsoft directly", "Shown as a separate line in your written scope"].map((l) => <li key={l}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{l}</li>)}</ul>
          </article>
        </div>
        <div className="sec-ask"><WhatsAppCTA message={WA_MSG.budget} context="budget-route" label="Ask about ready apps" /></div>
      </Section>

      <Section id="white-label" title="Your logo on everything we build" side lead="Free on every plan. Type your name, choose a colour and see it.">
        <BrandView />
      </Section>

      <Section id="data" title="Only the right people see your data" tone="mist">
        <div className="tv is-light">
          <div><ul>{DATA.map((d) => <li key={d}><Check size={22} strokeWidth={2.6} aria-hidden="true" />{d}</li>)}</ul></div>
          <AccessView />
        </div>
      </Section>
    </Layout>
  );
}
