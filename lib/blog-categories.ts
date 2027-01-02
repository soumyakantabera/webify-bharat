/**
 * Blog categories (content-plan §9.14) and cover recipes (§17.4).
 * Post → category lives on each post in lib/posts.ts.
 * Each guide shows a photo from lib/photos.ts (topicPhoto).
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
  /** The deep colour of its tiles (`hue-*`). */
  hue: "blue" | "teal" | "indigo" | "steel" | "slate";
};

export const blogCategories: BlogCategory[] = [
  { slug: "start", name: "Start a business", bg: "#24527A", ink: "#FFFFFF", icons: ["custom:kirana", "Key", "Plant"], hue: "steel" },
  { slug: "payments", name: "Payments", bg: "#1D5F63", ink: "#FFFFFF", icons: ["DeviceMobile", "custom:upi-arrow", "custom:rupee-coin"], hue: "teal" },
  { slug: "whatsapp", name: "WhatsApp", bg: "#1D5F63", ink: "#FFFFFF", icons: ["ChatCircleDots", "ChatsCircle", "ChatCircleDots"], hue: "indigo" },
  { slug: "get-found", name: "Get found", bg: "#1F45C9", ink: "#FFFFFF", icons: ["MapPin", "Storefront"], hue: "blue" },
  { slug: "rent-own", name: "Rent + Own", bg: "#0F1C3F", ink: "#FFFFFF", icons: ["Key", "custom:kirana", "SquaresFour"], hue: "slate" },
  { slug: "costs-gst", name: "Costs & GST", bg: "#34435F", ink: "#FFFFFF", icons: ["Calculator", "custom:gst-stamp", "Receipt"], hue: "steel" },
  { slug: "custom", name: "Custom vs template", bg: "#1F45C9", ink: "#FFFFFF", icons: ["custom:tailor-tape", "Storefront"], hue: "teal" },
  { slug: "ai-search", name: "AI & search", bg: "#0F1C3F", ink: "#FFFFFF", icons: ["Sparkle", "ChatCircleDots", "MagnifyingGlass"], hue: "indigo" },
];

export function getCategory(slug: BlogCategorySlug) {
  return blogCategories.find((c) => c.slug === slug)!;
}
