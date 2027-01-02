import { Mark } from "@/components/site/Mark";

/** Mark + wordmark. Takes its colour from the surrounding text. */
export function BrandLogo({ height = 26 }: { height?: number }) {
  return (
    <span className="nx-logo">
      <Mark height={height} />
      <span>Webify Bharat</span>
    </span>
  );
}
