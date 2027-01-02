import type { ReactNode } from "react";

/** The shared panel for every sample screen and chart. */
export function View({ title, note = "Sample data", children, className }: { title: ReactNode; note?: string | null; children: ReactNode; className?: string }) {
  return (
    <figure className={`vw${className ? ` ${className}` : ""}`}>
      <figcaption><strong>{title}</strong>{note ? <span>{note}</span> : null}</figcaption>
      {children}
    </figure>
  );
}
