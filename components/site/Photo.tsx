import { asset } from "@/lib/asset";
import { PHOTOS, type PhotoId } from "@/lib/photos";

/** A photo in two sizes. Pass alt="" where it is only a backdrop. */
export function Photo({ id, alt = PHOTOS[id], sizes = "(min-width: 900px) 50vw, 100vw", eager }: { id: PhotoId; alt?: string; sizes?: string; eager?: boolean }) {
  const at = (w: number) => asset(`/images/p/${id}-${w}.webp`);
  return <img src={at(1200)} srcSet={`${at(640)} 640w, ${at(1200)} 1200w`} sizes={sizes} width={1200} height={900} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />;
}
