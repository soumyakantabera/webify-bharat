import { Icon } from "@/components/Icon";
import { getCategory, type BlogCategory } from "@/lib/blog-categories";

const GLOW: Partial<Record<BlogCategory["slug"], string>> = { payments: "#2FAE83", whatsapp: "#2FAE83", "rent-own": "#7C98FF", "costs-gst": "#7C98FF" };

/** Blog cover: the category's icon on a frosted tile, over soft light. */
export function BlogCover({ category, className }: { category: BlogCategory["slug"]; showLabel?: boolean; className?: string }) {
  const cat = getCategory(category);
  return (
    <span className={`blog-cover${className ? ` ${className}` : ""}`} role="img" aria-label={`${cat.name} article cover`} style={{ ["--g" as string]: GLOW[cat.slug] ?? "#4A74FF" }}>
      <span><Icon name={cat.icons[0]} size={48} /></span>
    </span>
  );
}
