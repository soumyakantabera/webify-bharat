import Link from "next/link";
import { Badge } from "@/components/site/glass";
import { Photo } from "@/components/site/Photo";
import { Mark } from "@/components/site/Mark";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { TRADEMARK_DISCLAIMER } from "@/lib/logos";
import { FOOTER_COLUMNS } from "@/lib/nav";
import { BUSINESS, filled, SITE } from "@/lib/site";
import { WA_MSG } from "@/lib/wa";

/** A page's closing call to action. Replaces the default copy so pages never stack two bands. */
export type CtaBand = { title: string; message?: string; label?: string; path?: string };

/** Global footer: closing WhatsApp band, link columns, business details. */
export default function Footer({ cta }: { cta?: CtaBand }) {
  const registered = [
    { label: "GSTIN", value: BUSINESS.gstin },
    { label: "Udyam", value: BUSINESS.udyam },
    { label: "Phone", value: BUSINESS.phone },
  ].filter((d) => filled(d.value));

  return (
    <>
      <section className="nx-close tone-navy" data-wa-zone="pre-footer" aria-labelledby="cta-band-title">
        <div className="nx-wrap"><div className="nx-close-row slab h-blue no-well">
          <div className="close-photo" aria-hidden="true"><Photo id="IMG-BL05" alt="" sizes="(min-width: 900px) 620px, 100vw" /></div>
          <Badge icon="ChatCircleDots" size="xl" />
          <h2 id="cta-band-title">{cta?.title ?? "Tell us how your business runs today."}</h2>
          <div className="nx-close-act">
            <WhatsAppCTA context="pre-footer" message={cta?.message ?? WA_MSG.default} label={cta?.label ?? "Chat on WhatsApp"} path={cta?.path} />
            <span>Free first chat. Replies in a few hours.</span>
          </div>
        </div></div>
      </section>
      <footer className="nx-footer">
        <div className="nx-wrap">
          <div className="nx-footer-grid">
            <address>
              <Link href="/" aria-label="Webify Bharat home">
                <Mark height={30} onDark />
              </Link>
              {BUSINESS.legalName}
              <br />
              {BUSINESS.address}
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {registered.map((d) => (
                <span key={d.label}>
                  {d.label}: {d.value}
                </span>
              ))}
            </address>
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2><Badge icon={col.icon} hue={col.hue} size="xs" />{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="nx-footer-note">
            © {new Date().getFullYear()} {BUSINESS.legalName}. {TRADEMARK_DISCLAIMER}
          </p>
        </div>
      </footer>
    </>
  );
}
