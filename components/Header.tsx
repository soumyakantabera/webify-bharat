import HeaderClient from "@/components/HeaderClient";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { MAIN_LINKS, MENU_MORE } from "@/lib/nav";

export default function Header() {
  return <HeaderClient logo={<BrandLogo />} links={MAIN_LINKS} more={MENU_MORE} cta={<WhatsAppCTA context="header" className="is-small" />} />;
}
