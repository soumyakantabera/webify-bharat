import type { ReactNode } from "react";
import type { Hue } from "@/lib/section-icons";

/** Icon and stroke size for each badge size (DESIGN.md, section 8). */
export const BADGE = { xs: { size: 17, strokeWidth: 2 }, sm: { size: 22, strokeWidth: 2 }, md: { size: 28, strokeWidth: 1.9 }, lg: { size: 32, strokeWidth: 1.8 }, xl: { size: 40, strokeWidth: 1.75 } } as const;
export type BadgeSize = keyof typeof BADGE;

/** Holder for a white icon. Safe in client components, where the icon is passed in. */
export function Plate({ hue, size = "md", children }: { hue?: Hue; size?: BadgeSize; children: ReactNode }) {
  return <span className={`badge-g is-${size}${hue ? ` h-${hue}` : ""}`} aria-hidden="true">{children}</span>;
}
