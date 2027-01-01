import type { ReactNode } from "react";
import { Badge } from "@/components/site/glass";
import { asset } from "@/lib/asset";
import { PHOTOS, type PhotoId } from "@/lib/photos";
import type { Hue } from "@/lib/section-icons";

/** A photo in two sizes. Pass alt="" where it is only a backdrop. */
export function Photo({ id, alt = PHOTOS[id], sizes = "(min-width: 900px) 50vw, 100vw", eager }: { id: PhotoId; alt?: string; sizes?: string; eager?: boolean }) {
  const at = (w: number) => asset(`/images/p/${id}-${w}.webp`);
  return <img src={at(1200)} srcSet={`${at(640)} 640w, ${at(1200)} 1200w`} sizes={sizes} width={1200} height={900} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />;
}

/** A photo with one fact on a frosted card that overlaps it. */
export function PhotoGlass({ id, icon, hue = "blue", title, children, eager }: { id: PhotoId; icon: string; hue?: Hue; title: ReactNode; children?: ReactNode; eager?: boolean }) {
  return (
    <figure className={`pg h-${hue}`}>
      <Photo id={id} eager={eager} />
      <figcaption className="pg-card">
        <Badge icon={icon} />
        <span><strong>{title}</strong>{children}</span>
      </figcaption>
    </figure>
  );
}
