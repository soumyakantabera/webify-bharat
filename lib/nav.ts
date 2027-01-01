import type { Hue } from "@/lib/section-icons";

/** Navigation for the header and footer. Pure data. */
export type NavLink = { href: string; label: string };
/** A header link with its badge. Icon names are keys of components/Icon.tsx. */
export type NavItem = NavLink & { icon: string; hue: Hue };

export const MAIN_LINKS: NavItem[] = [
  { href: "/prototypes", label: "Prototypes", icon: "AppWindow", hue: "blue" },
  { href: "/what-we-do", label: "Services", icon: "SquaresFour", hue: "green" },
  { href: "/how-we-work", label: "How it works", icon: "Route", hue: "navy" },
  { href: "/pricing", label: "Pricing", icon: "Tag", hue: "ochre" },
];

/** Extra links shown only in the phone menu. */
export const MENU_MORE: NavItem[] = [
  { href: "/industries", label: "Industries", icon: "Storefront", hue: "blue" },
  { href: "/blog", label: "Blog", icon: "BookOpenText", hue: "navy" },
  { href: "/about", label: "About", icon: "Buildings", hue: "navy" },
  { href: "/contact", label: "Contact", icon: "ChatCircleDots", hue: "green" },
];

export const FOOTER_COLUMNS: { title: string; icon: string; hue: Hue; links: NavLink[] }[] = [
  {
    title: "Services", icon: "SquaresFour", hue: "blue",
    links: [
      { href: "/what-we-do", label: "All four services" },
      { href: "/marketing", label: "Marketing" },
      { href: "/strategy", label: "Strategy" },
      { href: "/registrations", label: "Registrations" },
      { href: "/systems", label: "System details" },
    ],
  },
  {
    title: "Who it's for", icon: "Storefront", hue: "green",
    links: [
      { href: "/industries", label: "All industries" },
      { href: "/cities", label: "All cities" },
      { href: "/solutions/launch", label: "New businesses" },
      { href: "/solutions/organise", label: "Running businesses" },
      { href: "/solutions/grow", label: "Growing businesses" },
    ],
  },
  {
    title: "Company", icon: "Buildings", hue: "ochre",
    links: [
      { href: "/how-we-work", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/integrations", label: "Integrations" },
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal", icon: "Scales", hue: "navy",
    links: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/refund", label: "Refunds" },
    ],
  },
];
