/** The logo mark: a W hanging from a top bar. Source of truth: scripts/brand/build_logos.py. */
export function Mark({ height = 26, title }: { height?: number; title?: string }) {
  return (
    <svg className="nx-mark" width={Math.round((height * 56) / 44)} height={height} viewBox="0 0 56 44" fill="none" {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <path d="M0 4H44" stroke="currentColor" strokeWidth="8" />
      <path d="M48 0H56V8H48Z" fill="#E2B04A" />
      <path d="M8 4V28A12 12 0 0 0 28 37.5A12 12 0 0 0 48 28V16" stroke="currentColor" strokeWidth="8" />
      <path d="M28 4V40" stroke="currentColor" strokeWidth="8" />
    </svg>
  );
}
