import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { BADGE, Plate, type BadgeSize } from "@/components/site/Plate";
import type { Hue } from "@/lib/section-icons";

/** Slabs hold a graphic, tiles hold a fact, badges hold a white icon. The rules are in DESIGN.md. */

/** A white line icon. On white ground it sits on one navy square; on glass it stands alone (app/slabs.css, section 4). Decorative: the heading beside it carries the meaning. */
export function Badge({ icon, hue, size = "md" }: { icon: string; hue?: Hue; size?: BadgeSize }) {
  return <Plate hue={hue} size={size}><Icon name={icon} size={BADGE[size].size} stroke={BADGE[size].strokeWidth} /></Plate>;
}

/** A wide sheet of coloured glass around one graphic, which sits in the light well. */
export function Slab({ icon, hue = "blue", title, text, note, foot, side, night, heading: H = "h3", className, children }: {
  icon?: string;
  hue?: Hue;
  title?: ReactNode;
  text?: ReactNode;
  /** Right of the title, for example "Sample data". */
  note?: string | null;
  foot?: ReactNode;
  /** Copy or controls on the coloured glass, left of the well. */
  side?: ReactNode;
  night?: boolean;
  heading?: "h2" | "h3" | "h4" | "p";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`slab h-${hue}${night ? " is-night" : ""}${side ? " is-split" : ""}${className ? ` ${className}` : ""}`}>
      {title ? (
        <div className="slab-head">
          {icon ? <Badge icon={icon} size="lg" /> : null}
          <div>
            <H className="slab-title">{title}</H>
            {text ? <p>{text}</p> : null}
          </div>
          {note ? <span className="slab-note">{note}</span> : null}
        </div>
      ) : null}
      {side ? <div className="slab-side">{side}</div> : null}
      <div className="slab-well">{children}</div>
      {foot ? <div className="slab-foot">{foot}</div> : null}
    </div>
  );
}

/** A small sheet of clear glass for one fact, step or link. */
export function Tile({ icon, hue = "blue", title, href, step, solid, row, heading: H = "h3", as: As = "div", children }: {
  icon?: string;
  hue?: Hue;
  title?: ReactNode;
  href?: string;
  /** Position, only when the tiles are a real sequence. */
  step?: number;
  solid?: boolean;
  row?: boolean;
  heading?: "h2" | "h3" | "h4" | "strong";
  as?: "div" | "li" | "article";
  children?: ReactNode;
}) {
  const cls = `tile h-${hue}${solid ? " is-solid" : ""}${row ? " is-row" : ""}${href ? " is-link" : ""}`;
  return (
    <As className={cls}>
      {icon ? <span className="tile-top"><Badge icon={icon} />{step ? <span className="tile-step">{step}</span> : null}</span> : null}
      <div className="tile-body">
        {title ? <H className="tile-title">{href ? <Link href={href}>{title}</Link> : title}</H> : null}
        {children}
      </div>
    </As>
  );
}
