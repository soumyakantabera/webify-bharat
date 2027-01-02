/** Navigation for the header and footer. Pure data. */
export type NavLink = { href: string; label: string };

export const MAIN_LINKS: NavLink[] = [
  { href: "/prototypes", label: "Prototypes" },
  { href: "/what-we-do", label: "Services" },
  { href: "/how-we-work", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

/** Extra links shown only in the phone menu. */
export const MENU_MORE: NavLink[] = [
  { href: "/industries", label: "Industries" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { href: "/what-we-do", label: "All four services" },
      { href: "/marketing", label: "Marketing" },
      { href: "/strategy", label: "Strategy" },
      { href: "/registrations", label: "Registrations" },
      { href: "/systems", label: "System details" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { href: "/industries", label: "All industries" },
      { href: "/cities", label: "All cities" },
      { href: "/solutions/launch", label: "New businesses" },
      { href: "/solutions/organise", label: "Running businesses" },
      { href: "/solutions/grow", label: "Growing businesses" },
    ],
  },
  {
    title: "Company",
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
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/refund", label: "Refunds" },
    ],
  },
];
