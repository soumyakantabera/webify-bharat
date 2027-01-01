/** The logo mark: a folded W. Source of truth: scripts/brand/build_logos.py. `onDark` for navy, blue or green grounds. */
export function Mark({ height = 24, title, onDark }: { height?: number; title?: string; onDark?: boolean }) {
  const [back, mid, last] = onDark ? ["#9DB4FF", "#FFFFFF", "#F0B94A"] : ["#1F45C9", "#0F1C3F", "#E2A42E"];
  return (
    <svg className="nx-mark" width={(height * 66) / 48} height={height} viewBox="0 0 66 48" {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <path fill={back} d="M0 0H14L27 48H13ZM26 0H40L53 48H39Z" />
      <path fill={mid} d="M13 48H27L40 0H26Z" />
      <path fill={last} d="M39 48H53L66 0H52Z" />
    </svg>
  );
}
