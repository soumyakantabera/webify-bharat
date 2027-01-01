import { Arw } from "@/components/Glyph";
import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { getPillar } from "@/lib/pillars";
import { Photo } from "@/components/site/Photo";
import type { Path } from "@/lib/paths";
import type { PhotoId } from "@/lib/photos";
import type { Stage } from "@/lib/offers";
import { gstNote } from "@/lib/site";
import { waTier } from "@/lib/wa";
import { glossify } from "@/components/clarity/glossify";


/** Section heading: kicker, H2, optional sub. */
export function SectionHead({
  title,
  sub,
  align = "left",
  id,
  children,
}: {
  title: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  id?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`sec-head${align === "center" ? " is-center" : ""}`}>
      <h2 id={id}>{glossify(title)}</h2>
      {sub ? <p className="sec-sub">{glossify(sub)}</p> : null}
      {children}
    </div>
  );
}

const PATH_HUE: Record<string, string> = { launch: "hue-steel", organise: "hue-indigo", grow: "hue-teal" };

/** PathCard: its own deep colour, icon, "for you if…", outcomes, pillar chips, CTA. */
export function PathCard({ path, headingLevel = "h3" }: { path: Path; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className={`path-card ${PATH_HUE[path.slug]}`}>
      <div className="path-card-body">
        <span className="path-card-icon">
          <Icon name={path.icon} size={26} />
        </span>
        <H>
          <Link href={path.href}>{path.name}</Link>
        </H>
        <p className="path-card-if">
          <strong>For you if:</strong> {path.forYouIf}
        </p>
        <ul className="ticks">
          {path.outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
        <ul className="mini-chips" aria-label="Pillars used">
          {path.pillars.map((p) => (
            <li key={p}>{getPillar(p)!.name}</li>
          ))}
        </ul>
        <div className="path-card-actions">
          <WhatsAppCTA message={path.waMessage} context={`path-${path.slug}`} path={path.slug} label={path.cta} />
          <Link href={path.href} className="text-link">
            How it works <Arw />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** StickerCard (§6.5 sticker grid): tint background, icon, title, text. */
export function StickerCard({ icon, title, children, tone = "rani" }: { icon?: string; title: ReactNode; children?: ReactNode; tone?: string }) {
  return (
    <div className={`sticker-card tone-${tone}`}>
      {icon ? (
        <span className="sticker-icon">
          <Icon name={icon} size={26} />
        </span>
      ) : null}
      <h3>{glossify(title)}</h3>
      {children ? <p>{glossify(children)}</p> : null}
    </div>
  );
}

/** TierTicket (§6.6): monthly price large, setup small, key limits, CTA. */
export function TierTicket({ stage }: { stage: Stage }) {
  const gst = gstNote();
  return (
    <article className={`tier-ticket${stage.popular ? " is-popular" : ""}`}>
      {stage.popular ? <span className="ribbon-badge">Suggested start</span> : null}
      <div className="tier-body">
        <h3>
          <Icon name={stage.icon} size={20} className="stage-ic" /> {stage.name}
        </h3>
        <p className="tier-tagline">{stage.tagline}</p>
        <p className="tier-price">
          {stage.from ? <small className="tier-from">from</small> : null}
          <span className="mono">{stage.monthly.replace(/^from\s+/, "")}</span>
          <small>/month{gst ? ` ${gst}` : ""}</small>
        </p>
        <p className="tier-setup">
          Setup {stage.from ? "from " : ""}<span className="mono">{stage.setup.replace(/^from\s+/, "")}</span>
        </p>
        <ul className="tier-limits">
          {stage.keyLimits.map((l) => (
            <li key={l}>{glossify(l)}</li>
          ))}
        </ul>
        <WhatsAppCTA message={waTier(stage.name)} context={`tier-${stage.slug}`} label="Get my quote" />
      </div>
    </article>
  );
}

/** PromiseOrb (§6.6): gradient ring, icon, short promise. */
export function PromiseOrb({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div className="promise-orb">
      <span className="orb-ring">
        <Icon name={icon} size={30} />
      </span>
      <p>{children}</p>
    </div>
  );
}

/** The four promises strip (§2.5). */
export const FOUR_PROMISES = [
  { icon: "custom:tailor-tape", title: "Made for you", text: "No templates, ever." },
  { icon: "Key", title: "Your business stays yours", text: "Your domain, brand, content, data, payment account and WhatsApp number. Leave any day with a full data export." },
  { icon: "custom:rupee-coin", title: "Start small, pay monthly", text: "Setup from ₹5,000, one monthly plan that runs everything, no lock-in, no commission on your own customers." },
  { icon: "ChatCircleDots", title: "Always reachable", text: "We reply within a few hours, 7 days a week." },
];

/**
 * Page header: what the page is for, one line, one WhatsApp button, and on the
 * right one photo or one working view, never both.
 */
export function PageHero({
  kicker,
  title,
  sub,
  cta,
  visual,
  photo,
  chips,
  tone = "rani",
}: {
  kicker?: string;
  title: ReactNode;
  sub: ReactNode;
  cta: ReactNode;
  visual?: ReactNode;
  /** An id from lib/photos.ts. Ignored when there is a visual. */
  photo?: PhotoId;
  chips?: ReactNode;
  tone?: string;
}) {
  return (
    <section className={`page-hero-v2 tone-${tone}`} id="hero" aria-labelledby="page-title">
      <div className={`container phv-grid${visual || photo ? "" : " is-solo"}`}>
        <div className="phv-copy">
          {kicker ? <p className="kicker">{kicker}</p> : null}
          <h1 id="page-title">{title}</h1>
          <p className="hero-sub">{glossify(sub)}</p>
          <div className="hero-actions">{cta}</div>
          {chips}
        </div>
        {visual ? <div className="phv-visual">{visual}</div> : photo ? <div className="phv-visual phv-photo"><Photo id={photo} eager sizes="(min-width: 960px) 540px, 100vw" /></div> : null}
      </div>
    </section>
  );
}
