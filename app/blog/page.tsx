import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { BlogCard } from "@/components/blog";
import { BlogSearch } from "@/components/blog/BlogSearch";
import { POST_SAMPLE } from "@/components/blog/PostSample";
import { EmptyState } from "@/components/EmptyState";
import { Icon } from "@/components/Icon";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { Tabs } from "@/components/site/Tabs";
import { PageHero } from "@/components/tiles";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { blogCategories, getCategory } from "@/lib/blog-categories";
import { pageMetadata } from "@/lib/page-seo";
import { publishedPosts } from "@/lib/posts";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = pageMetadata("blog");

/** Which guide's sample stands for a whole subject, when it is not the first guide's. */
const SERIES_SAMPLE: Record<string, string> = { "get-found": "google-business-profile-india", "rent-own": "payment-trends", "costs-gst": "gst-compliance" };

export default function BlogPage() {
  const featured = publishedPosts.filter((p) => p.featured).slice(0, 4);
  const topics = blogCategories.map((c) => ({ slug: c.slug, name: c.name, icon: <Icon name={c.icons[0]} size={30} />, count: publishedPosts.filter((p) => p.category === c.slug).length })).filter((c) => c.count > 0);
  const series = [...new Set(publishedPosts.map((p) => p.series).filter(Boolean))] as string[];

  return (
    <Layout cta={{ title: "Got a question a guide didn't answer? Ask us.", message: WA_MSG.default }}>
      <BreadcrumbLd seoKey={"blog"} />
      <PageHero
        photo="blog"
        title="Practical guides for Indian business owners."
        sub="Getting found, getting paid, WhatsApp, GST and running it all on one system. Plain words, no invented numbers."
        cta={<WhatsAppCTA message={WA_MSG.default} context="hero" label="Ask us a question" />}
      />

      <Section id="featured" title="Start with one of these">
        <ul className="gtile-list">{featured.map((p) => <li key={p.slug}><BlogCard post={p} tile /></li>)}</ul>
      </Section>

      <Section id="series" title="Read, then try it" tone="navy" lead="Pick a subject. Read its guides in order, and use the sample beside them.">
        <div className="vt-tabs is-5">
          <Tabs label="Subjects" items={series.map((s) => {
            const list = publishedPosts.filter((p) => p.series === s);
            const [line, view] = POST_SAMPLE[SERIES_SAMPLE[list[0].category] ?? list[0].slug];
            return {
              id: `series-${s.toLowerCase().replace(/[^a-z]+/g, "-")}`, name: s, icon: <Icon name={getCategory(list[0].category).icons[0]} size={30} />,
              body: <div className="tv"><div><h3>{line}</h3><ol className="gr">{list.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>)}</ol></div><div>{view}</div></div>,
            };
          })} />
        </div>
      </Section>

      <Section id="all-guides" title={`All ${publishedPosts.length} guides`} tone="mist">
        <BlogSearch
          categories={topics}
          empty={<EmptyState context="blog-empty" />}
          items={publishedPosts.map((p) => ({
            slug: p.slug,
            category: p.category,
            text: [p.title, p.excerpt, ...p.tldr, ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ").toLowerCase(),
            node: <BlogCard post={p} />,
          }))}
        />
      </Section>
    </Layout>
  );
}
