import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { WA_MSG } from "@/lib/wa";

export const metadata: Metadata = { title: "Page not found | Webify Bharat", robots: { index: false } };

export default function NotFound() {
  return (
    <Layout cta={{ title: "Tell us what you were looking for.", message: WA_MSG.notFound }}>
      <section className="nx-hero tone-navy" aria-labelledby="page-title">
        <div className="nx-wrap nx-hero-row">
          <h1 id="page-title">We can&apos;t find that page.</h1>
          <div>
            <p>The link may be old, or the address may have a typo.</p>
            <div className="nx-acts">
              <WhatsAppCTA message={WA_MSG.notFound} context="404" />
              <Link href="/" className="nx-btn-line">Go to the home page</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
