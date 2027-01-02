import { ogImage, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Four services. One monthly plan.";

export default function Image() {
  return ogImage({ title: "Four services. One monthly plan.", kicker: "Services", accent: "rani" });
}
