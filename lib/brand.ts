/** Brand data for /brand. Colours mirror :root in app/globals.css. */
export const PALETTE = [
  { name: "Navy", hex: "#0F1C3F", role: "Hero, how it works, footer", light: false },
  { name: "Blue", hex: "#1F45C9", role: "Buttons, links, main chart series", light: false },
  { name: "Green", hex: "#1B6B52", role: "Paid, done", light: false },
  { name: "Ochre", hex: "#B87A12", role: "Waiting, second chart series", light: true },
  { name: "Brick", hex: "#B5482F", role: "Costs and losses", light: false },
  { name: "Mist", hex: "#F3F5F9", role: "Alternate sections", light: true },
];

export const LOGO_FILES = [
  { file: "webify-bharat-horizontal.svg", name: "Main logo", dark: false },
  { file: "webify-bharat-stacked.svg", name: "Stacked", dark: false },
  { file: "webify-bharat-mark.svg", name: "Mark only", dark: false },
  { file: "webify-bharat-on-gradient.svg", name: "On dark", dark: true },
  { file: "webify-bharat-mono-white.svg", name: "One colour, white", dark: true },
  { file: "webify-bharat-mono-ink.svg", name: "One colour, black", dark: false },
] as const;

/** Plain-words glossary, used by the term chips. */
export const GLOSSARY = [
  { term: "SaaS", plain: "Software you use; we run it." },
  { term: "PaaS", plain: "Our base platform." },
  { term: "CRM", plain: "Customer & lead tracker." },
  { term: "ERP", plain: "One system for orders, stock, billing." },
  { term: "SEO", plain: "Showing up in Google's unpaid (organic) results." },
  { term: "SEM / Ads", plain: "Paid search & social ads." },
  { term: "AI visibility", plain: "Being found and described correctly by ChatGPT-style assistants." },
  { term: "White-label", plain: "Your brand on everything." },
  { term: "Template", plain: "The same design sold to everyone (we don't do this)." },
  { term: "Prototype", plain: "Our tested starting point, rebuilt for your business and brand." },
];
