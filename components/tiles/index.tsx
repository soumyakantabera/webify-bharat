import { Arw } from "@/components/Glyph";
import type { ReactNode } from "react";
import Link from "next/link";
import { Badge } from "@/components/site/glass";
import { Photo, PhotoGlass } from "@/components/site/Photo";
import type { PhotoId } from "@/lib/photos";
import { hueFor, iconHue, sectionIcon, type Hue } from "@/lib/section-icons";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { getPillar } from "@/lib/pillars";
import type { Path } from "@/lib/paths";
import type { Stage } from "@/lib/offers";
import { gstNote } from "@/lib/site";
import { waTier } from "@/lib/wa";
import { glossify } from "@/components/clarity/glossify";


/** Section heading: icon badge, H2, optional sub. The icon and hue come from lib/section-icons.ts unless given here. */
export function SectionHead({
  title,
  sub,
  align = "left",
  id,
  icon,
  hue,
  children,
}: {
  title: ReactNode;
  sub?: ReactNode;
  icon?: string;
  hue?: Hue;
  align?: "left" | "center";
  id?: string;
  children?: ReactNode;
}) {
  const [i, h] = sectionIcon(id);
  return (
    <div className={`sec-head${align === "center" ? " is-center" : ""}`}>
      <Badge icon={icon ?? i} hue={hue ?? h} size="xl" />
      <h2 id={id}>{glossify(title)}</h2>
      {sub ? <p className="sec-sub">{glossify(sub)}</p> : null}
      {children}
    </div>
  );
}

/** PathCard (§6.6): colour band, photo, icon, "for you if…", outcomes, pillar chips, CTA. */
export function PathCard({ path, headingLevel = "h3" }: { path: Path; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className={`path-card tile h-${hueFor(path.slug)}`}>
      <div className="path-card-body">
        <Badge icon={path.icon} />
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

/** A feature tile: badge, title, text. */
export function StickerCard({ icon, title, children, hue }: { icon?: string; title: ReactNode; children?: ReactNode; hue?: Hue }) {
  return (
    <div className={`sticker-card tile h-${hue ?? iconHue(icon ?? "")}`}>
      {icon ? (
        <Badge icon={icon} />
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
    <article className={`tier-ticket tile h-${hueFor(stage.slug)}${stage.popular ? " is-popular" : ""}`}>
      {stage.popular ? <span className="ribbon-badge">Suggested start</span> : null}
      <div className="tier-body">
        <Badge icon={stage.icon} />
        <h3>{stage.name}</h3>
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

/** One short promise beside its badge. */
export function PromiseOrb({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div className="promise-orb">
      <Badge icon={icon} hue={iconHue(icon)} />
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
 * Page hero that passes the five-second test (§2.0.6): page purpose in one
 * line, one visual, one WhatsApp CTA — nothing else competing above the fold.
 */
export function PageHero({
  kicker,
  title,
  sub,
  cta,
  visual,
  chips,
  icon,
  hue = "blue",
  photo,
  card,
  tone = "rani",
}: {
  /** The page's own icon, shown beside the headline. */
  icon: string;
  hue?: Hue;
  /** Behind the glass. With a visual it is a backdrop; without one it is the visual. */
  photo?: PhotoId;
  /** The fact on the photo's glass card: icon, title, text. Only used without a visual. */
  card?: [icon: string, title: ReactNode, text?: ReactNode];
  kicker?: string;
  title: ReactNode;
  sub: ReactNode;
  cta: ReactNode;
  visual?: ReactNode;
  chips?: ReactNode;
  tone?: string;
}) {
  const shown = visual ?? (photo && card ? <PhotoGlass id={photo} icon={card[0]} hue={iconHue(card[0])} title={card[1]} eager>{card[2]}</PhotoGlass> : null);
  return (
    <section className={`page-hero-v2 tone-${tone} lit-${hue}`} id="hero" aria-labelledby="page-title">
      {photo && visual ? <div className="hero-photo" aria-hidden="true"><Photo id={photo} alt="" eager /></div> : null}
      <div className={`container phv-grid${shown ? "" : " is-solo"}`}>
        <div className="phv-copy">
          <Badge icon={icon} hue={hue} size="xl" />
          {kicker ? <p className="kicker">{kicker}</p> : null}
          <h1 id="page-title">{title}</h1>
          <p className="hero-sub">{glossify(sub)}</p>
          <div className="hero-actions">{cta}</div>
          {chips}
        </div>
        {shown ? <div className="phv-visual">{shown}</div> : null}
      </div>
    </section>
  );
}
