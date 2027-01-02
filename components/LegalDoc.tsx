import Link from "next/link";
import { glossify } from "@/components/clarity/glossify";
import { Icon } from "@/components/Icon";
import { Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { slugOf } from "@/lib/anchor";
import { legalUpdated, type LegalDocData } from "@/lib/legal";

const OTHER = [["/terms", "Terms"], ["/privacy", "Privacy"], ["/refund", "Cancellations and refunds"]];

/** Policy page: the four points that matter, then the whole text beside its contents. */
export function LegalDoc({ title, lede, doc, path }: { title: string; lede: string; doc: LegalDocData; path: string }) {
  return (
    <>
      <PageHero title={title} sub={lede} cta={<p className="hero-note">Last updated {legalUpdated}</p>} />
      <Section id="short" title="In short" tone="mist">
        <ul className="pn is-4">{doc.summary.map((s) => <li key={s.title}><Icon name={s.icon} size={46} /><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ul>
      </Section>
      <div className="nx-wrap ar">
        <nav className="ar-toc" aria-label="Contents"><p>Contents</p><ol>{doc.sections.map((s) => <li key={s.heading}><a href={`#${slugOf(s.heading)}`}>{s.heading}</a></li>)}</ol></nav>
        <article className="ar-body">
          {doc.sections.map((s) => <section key={s.heading} id={slugOf(s.heading)}><h2>{s.heading}</h2>{s.body.map((p) => <p key={p}>{glossify(p)}</p>)}</section>)}
          <nav className="ar-more" aria-label="Other policies">{OTHER.filter(([h]) => h !== path).map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</nav>
        </article>
      </div>
    </>
  );
}
