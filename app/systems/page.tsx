import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PartSamples } from "@/components/site/PartSamples";
import { Section } from "@/components/site/sections";
import { ToolBand } from "@/components/site/ToolBand";
import { TradeMoves } from "@/components/site/TradeMoves";
import { PageHero } from "@/components/tiles";
import { getBlock, type BlockSlug } from "@/lib/blocks";
import { pageMetadata } from "@/lib/page-seo";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("systems");

const GROUPS: { name: string; hue: string; parts: BlockSlug[]; tools?: boolean }[] = [
  { name: "Sell", hue: "blue", parts: ["site", "store", "chat"] },
  { name: "Get paid and stay legal", hue: "teal", parts: ["pay", "ledger", "file"] },
  { name: "Run the work", hue: "indigo", parts: ["desk", "team", "workspace"] },
  { name: "See it all together", hue: "steel", parts: ["pulse", "connect"], tools: true },
];

export default function SystemsHub() {
  return (
    <Layout tools={false} cta={{ title: "Not sure which parts you need? We'll tell you.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey={"systems"} />
      <PageHero
        photo="IMG-B05"
        title="Start with the parts you need. Add the rest later."
        sub="Website, orders, payments, WhatsApp, invoices, staff and reports. Eleven parts, all reading from the same customer list."
        cta={<WhatsAppCTA context="hero" />}
      />

      <Section id="blocks" title="Every part we can build" lead="Open any of them. Each page has a working sample.">
        <div className="sg">
          {GROUPS.map((g) => (
            <article key={g.name} className={`hue-${g.hue}`}>
              <h3>{g.name}</h3>
              <ul>
                {g.parts.map((p) => { const b = getBlock(p)!; return <li key={p}><Link href={`/systems/${p}`}><Icon name={b.icon} size={44} /><span><strong>{b.name}</strong>{b.becomes}</span></Link></li>; })}
                {g.tools ? <li><Link href="/integrations"><Icon name="PuzzlePiece" size={44} /><span><strong>Your own tools</strong>Tally, Zoho, Google and others, kept and connected</span></Link></li> : null}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="try" title="Try the parts" tone="navy" lead="Sample data, working buttons. Change something and see what happens.">
        <PartSamples parts={["store", "chat", "pay", "ledger", "desk", "pulse"]} />
      </Section>

      <Section id="combine" title="Which parts your business starts with" tone="mist" lead="A starting point for each kind of business. Yours will be different.">
        <TradeMoves show="parts" />
      </Section>

      <div id="integrations"><ToolBand /></div>
    </Layout>
  );
}
