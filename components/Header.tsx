import HeaderClient from "@/components/HeaderClient";
import { BrandLogo } from "@/components/BrandLogo";
import { Badge } from "@/components/site/glass";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { MAIN_LINKS, MENU_MORE, type NavItem } from "@/lib/nav";

/** Badges are drawn here, on the server, so the icon set stays out of the browser bundle. */
const withBadge = (size: "xs" | "sm") => ({ href, label, icon, hue }: NavItem) => ({ href, label, badge: <Badge icon={icon} hue={hue} size={size} /> });

export default function Header() {
  return <HeaderClient logo={<BrandLogo onDark />} links={MAIN_LINKS.map(withBadge("xs"))} menu={[...MAIN_LINKS, ...MENU_MORE].map(withBadge("sm"))} cta={<WhatsAppCTA context="header" className="is-small" />} />;
}
