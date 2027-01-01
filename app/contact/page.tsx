import { Badge, Tile } from "@/components/site/glass";
import type { Metadata } from "next";
import QRCode from "qrcode";
import Layout from "@/components/Layout";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { BreadcrumbLd } from "@/components/SeoLd";
import { PageHero, PromiseOrb, SectionHead } from "@/components/tiles";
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
        photo="IMG-R05"
        card={["ClockCountdown", "A real person replies", "Within a few hours, 7 days a week"]}
        icon="ChatCircleDots"
        hue="green"
        title="The fastest way to reach us is WhatsApp."
        sub="Tell us your business, your city and what you need. A real person replies."
        cta={<WhatsAppCTA message={MESSAGE} context="hero" label="WhatsApp us" />}
      />

      <section className="section surface-2" id="reach" aria-labelledby="reach-title">
        <div className="container">
          <h2 id="reach-title" className="sr-only">Ways to reach us</h2>
          <div className="contact-grid">
            <div className="contact-main tile is-solid h-green">
              <Badge icon="ChatCircleDots" size="lg" />
              <h3>WhatsApp us</h3>
              <p>Tell us your business, city and what you need.</p>
              <WhatsAppCTA message={MESSAGE} context="contact-main" label="Open WhatsApp" />
              <div className="contact-qr">
                <div className="contact-qr-code" aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} />
                <span>On a computer? Scan with your phone.</span>
              </div>
            </div>
            <div className="contact-info">
              <a href={`mailto:${SITE.email}`} className="contact-tile tile is-row is-link h-blue">
                <Badge icon="EnvelopeSimple" />
                <span>
                  <strong>Email</strong>
                  {SITE.email}
                </span>
              </a>
              {phone ? (
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="contact-tile tile is-row is-link h-green">
                  <Badge icon="PhoneCall" />
                  <span>
                    <strong>Phone</strong>
                    {phone}
                  </span>
                </a>
              ) : null}
              <div className="contact-tile tile is-row h-navy">
                <Badge icon="MapPin" />
                <span>
                  <strong>Registered office, Kolkata</strong>
                  We work remotely across India.
                </span>
              </div>
            </div>
          </div>
          <PromiseOrb icon="ClockCountdown">
            <strong>{SITE.replyPromise}</strong>
          </PromiseOrb>
        </div>
      </section>

      <section className="section" id="send" aria-labelledby="send-title">
        <div className="container">
          <SectionHead id="send-title" title="Three things help us reply properly." align="center" />
          <ul className="send-chips">
            <li className="tile is-row h-blue">
              <Badge icon="Storefront" /> Your business type
            </li>
            <li className="tile is-row h-green">
              <Badge icon="MapPin" /> Your city
            </li>
            <li className="tile is-row h-ochre">
              <Badge icon="FileText" /> What you need help with
            </li>
          </ul>
        </div>
      </section>

      <section className="section surface-2" id="next" aria-labelledby="next-title">
        <div className="container narrow">
          <SectionHead id="next-title" title="From hello to a written scope." align="center" />
          <ol className="nx-steps tiles">
            <Tile as="li" row icon="ChatCircleDots" hue="green" title="You message us" step={1}><p>A real person replies within a few hours.</p></Tile>
            <Tile as="li" row icon="ChatsCircle" hue="blue" title="A short chat" step={2}><p>We ask how your business works and what you need.</p></Tile>
            <Tile as="li" row icon="ClipboardList" hue="ochre" title="Written scope and price" step={3}><p>On WhatsApp, before you pay anything.</p></Tile>
          </ol>
        </div>
      </section>
    </Layout>
  );
}
