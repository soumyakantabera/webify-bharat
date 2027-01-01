/**
 * Blog categories (content-plan §9.14) and cover recipes (§17.4).
 * Post → category lives on each post in lib/posts.ts.
 * Covers are a photo and a glass badge (components/svg/BlogCover.tsx).
 */
export type BlogCategorySlug =
  | "start"
  | "payments"
  | "whatsapp"
  | "get-found"
  | "rent-own"
  | "costs-gst"
  | "custom"
  | "ai-search";

export type BlogCategory = {
  slug: BlogCategorySlug;
  name: string;
  /** Background colour (hex, so OG images can use it too). */
  bg: string;
  /** Ink for icons and text on that background. */
  ink: string;
  icons: string[];
};

export const blogCategories: BlogCategory[] = [
  { slug: "start", name: "Start a business", bg: "#B5482F", ink: "#FFFFFF", icons: ["custom:kirana", "Key", "RocketLaunch"] },
  { slug: "payments", name: "Payments", bg: "#1B6B52", ink: "#FFFFFF", icons: ["DeviceMobile", "custom:upi-arrow", "custom:rupee-coin"] },
  { slug: "whatsapp", name: "WhatsApp", bg: "#1B6B52", ink: "#FFFFFF", icons: ["ChatCircleDots", "ChatsCircle", "ChatCircleDots"] },
  { slug: "get-found", name: "Get found", bg: "#1F45C9", ink: "#FFFFFF", icons: ["MapPin", "Storefront"] },
  { slug: "rent-own", name: "Rent + Own", bg: "#0F1C3F", ink: "#FFFFFF", icons: ["Key", "custom:kirana", "SquaresFour"] },
  { slug: "costs-gst", name: "Costs & GST", bg: "#E2B04A", ink: "#0E1628", icons: ["Calculator", "custom:gst-stamp", "Receipt"] },
  { slug: "custom", name: "Custom vs template", bg: "#1F45C9", ink: "#FFFFFF", icons: ["custom:tailor-tape", "Storefront"] },
  { slug: "ai-search", name: "AI & search", bg: "#0F1C3F", ink: "#FFFFFF", icons: ["BotMessageSquare", "ChatCircleDots", "MagnifyingGlass"] },
];

export function getCategory(slug: BlogCategorySlug) {
  return blogCategories.find((c) => c.slug === slug)!;
}
