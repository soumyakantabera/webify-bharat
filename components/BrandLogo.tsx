import { Mark } from "@/components/site/Mark";

/** Mark + wordmark. Takes its colour from the surrounding text. */
export function BrandLogo({ height = 26, onDark }: { height?: number; onDark?: boolean }) {
  return (
    <span className="nx-logo">
      <Mark height={height} onDark={onDark} />
      <span>Webify Bharat</span>
    </span>
  );
}
