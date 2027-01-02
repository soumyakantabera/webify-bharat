import type { Metadata } from "next";
import { FileText, Mail, MapPin, MessageCircle, MessagesSquare, Phone } from "lucide-react";
import QRCode from "qrcode";
import Layout from "@/components/Layout";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { FirstMessage } from "@/components/try/FirstMessage";
import { cities } from "@/lib/cities";
import { BreadcrumbLd } from "@/components/SeoLd";
import { Section } from "@/components/site/sections";
import { PageHero } from "@/components/tiles";
import { pageMetadata } from "@/lib/page-seo";
import { BUSINESS, filled, SITE } from "@/lib/site";
import { WA_MSG } from "@/lib/wa";
import { waLink } from "@/lib/wa-link";

export const metadata: Metadata = pageMetadata("contact");

const MESSAGE = WA_MSG.default;

export default async function ContactPage() {
  const qr = await QRCode.toString(waLink(MESSAGE), { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0E1628", light: "#ffffff" } });
  const phone = filled(BUSINESS.phone) ? BUSINESS.phone : null;

  return (
    <Layout cta={{ title: "One message is all it takes.", message: MESSAGE }}>
      <BreadcrumbLd seoKey="contact" />
      <PageHero
        title="The fastest way to reach us is WhatsApp."
        sub="Tell us your business, your city and what you need. A real person replies within a few hours, 7 days a week."
        cta={<WhatsAppCTA message={MESSAGE} context="hero" label="Open WhatsApp" />}
        visual={<div className="qr"><div aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} /><p><strong>On a computer?</strong> Scan this with your phone. It opens our chat.</p></div>}
      />

      <Section id="send" title="Three things help us reply properly" lead="Pick yours and the message writes itself.">
        <FirstMessage cities={cities.map((c) => c.name)} />
      </Section>

      <Section id="reach" title="Or write to us" tone="mist" side>
        <ul className="rch">
          <li><Mail size={46} strokeWidth={2.2} aria-hidden="true" /><div><h3>Email</h3><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div></li>
          {phone ? <li><Phone size={46} strokeWidth={2.2} aria-hidden="true" /><div><h3>Phone</h3><p><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p></div></li> : null}
          <li><MapPin size={46} strokeWidth={2.2} aria-hidden="true" /><div><h3>Registered office</h3><p>{BUSINESS.address}. We work remotely across India.</p></div></li>
        </ul>
      </Section>

      <Section id="next" title="From hello to a written scope" tone="navy">
        <ol className="nx-steps is-3">
          <li><MessageCircle size={42} strokeWidth={2.2} aria-hidden="true" /><h3>You message us</h3><p>A real person replies within a few hours.</p></li>
          <li><MessagesSquare size={42} strokeWidth={2.2} aria-hidden="true" /><h3>A short chat</h3><p>We ask how your business works and what you need.</p></li>
          <li><FileText size={42} strokeWidth={2.2} aria-hidden="true" /><h3>Written scope and price</h3><p>On WhatsApp, before you pay anything.</p></li>
        </ol>
      </Section>
    </Layout>
  );
}
