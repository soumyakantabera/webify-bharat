import type { Metadata } from "next";
import { Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { BlogCard } from "@/components/blog";
import { POST_SAMPLE } from "@/components/blog/PostSample";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { FaqList } from "@/components/FaqList";
import { BreadcrumbLd, LdScript, SITE_URL } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { slugOf } from "@/lib/anchor";
import { getBlock } from "@/lib/blocks";
import { getCategory } from "@/lib/blog-categories";
import { pageMetadata } from "@/lib/page-seo";
import { getPost, postPhoto, publishedPosts, readMinutes, relatedPosts } from "@/lib/posts";
import { waPost } from "@/lib/wa";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`blog:${slug}`);
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const cat = getCategory(post.category);
  const block = getBlock(post.block)!;
  const sample = POST_SAMPLE[post.slug];
  const message = waPost(post.title);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    dateModified: post.updated,
    datePublished: post.updated,
    inLanguage: "en-IN",
    articleSection: cat.name,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
    author: { "@type": "Organization", name: "Webify Bharat", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Webify Bharat", url: SITE_URL },
  };

  return (
    <Layout cta={{ title: "Have a question about this? Ask us on WhatsApp.", message, label: "Ask about this" }}>
      <ReadingProgress />
      <LdScript data={article} />
      <BreadcrumbLd seoKey={`blog:${post.slug}`} />

      <PageHero
        photo={postPhoto(post)}
        title={post.title}
        sub={post.excerpt}
        cta={<WhatsAppCTA message={message} context="hero" label="Ask about this" />}
        chips={<p className="hero-note"><Link href={`/blog?topic=${cat.slug}#all-guides`}>{cat.name}</Link><span>{readMinutes(post)} min read</span><span>Updated {new Date(post.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></p>}
      />

      <div className="nx-wrap ar">
        <nav className="ar-toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            {post.sections.map((s) => <li key={s.heading}><a href={`#${slugOf(s.heading)}`}>{s.heading}</a></li>)}
            <li><a href="#try">Try it</a></li>
            {post.faqs?.length ? <li><a href="#post-faq">Questions</a></li> : null}
          </ol>
        </nav>

        <article className="ar-body">
          <div className={`ar-short hue-${cat.hue}`} role="note" aria-label="In short">
            <h2>In short</h2>
            <ul>{post.tldr.map((t) => <li key={t}><Check size={22} strokeWidth={2.6} aria-hidden="true" />{t}</li>)}</ul>
          </div>
          {post.sections.map((s) => (
            <section key={s.heading} id={slugOf(s.heading)}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {s.table ? (
                <table>
                  <thead><tr>{s.table.head.map((h, i) => <th key={i} scope="col">{h || <span className="sr-only">What</span>}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i} data-h={s.table!.head.length > 2 ? s.table!.head[i] : undefined}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
                </table>
              ) : null}
            </section>
          ))}
          <section id="try" className="ar-try">
            <h2>{sample[0]}</h2>
            {sample[1]}
            <p>This is part of <Link href={`/systems/${block.slug}`}>{block.name}</Link>, built around how you work.</p>
          </section>
          {post.faqs?.length ? (
            <section id="post-faq">
              <h2>Questions</h2>
              <FaqList items={post.faqs.map((f, i) => ({ key: `${post.slug}-${i}`, q: f.q, a: f.a, category: "custom" as const }))} />
            </section>
          ) : null}
        </article>
      </div>

      <Section id="related" title="Read next" tone="mist">
        <div className="gg">{relatedPosts(post).map((p) => <div key={p.slug}><BlogCard post={p} /></div>)}</div>
      </Section>
    </Layout>
  );
}
