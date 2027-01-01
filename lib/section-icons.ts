/** The five hues of the design system. Each one has a job: see DESIGN.md, section 2. */
export type Hue = "blue" | "green" | "navy" | "ochre" | "brick";

/**
 * Icon and hue for every section heading, by section id (without "-title").
 * One icon keeps one meaning across the site. Names are keys of components/Icon.tsx.
 */
const ICONS: Record<string, [string, Hue]> = {
  // what we do
  services: ["SquaresFour", "blue"], work: ["SquaresFour", "blue"], what: ["ListChecks", "blue"], blocks: ["Boxes", "navy"], how: ["Route", "blue"], stops: ["Route", "blue"],
  proto: ["AppWindow", "blue"], more: ["AppWindow", "navy"], tailored: ["SlidersHorizontal", "navy"], tailor: ["SlidersHorizontal", "navy"], cap: ["SlidersHorizontal", "navy"], wl: ["PaintBrush", "ochre"],
  inc: ["CircleCheckBig", "green"], "adv-addons": ["PackagePlus", "ochre"], addons: ["PackagePlus", "ochre"], stack: ["Stack", "navy"], connects: ["Workflow", "blue"], combine: ["Workflow", "blue"], combo: ["Workflow", "navy"], five: ["GitBranch", "blue"],
  related: ["Link", "navy"], job: ["PlugsConnected", "navy"], int: ["PlugsConnected", "navy"], "one-team": ["HandWaving", "blue"],
  // orders, money, growth
  path: ["BookOpenCheck", "navy"], week: ["Workflow", "navy"], dash: ["Gauge", "navy"], report: ["ChartLineUp", "green"], moves: ["TrendUp", "green"], bytype: ["TrendUp", "green"], pay: ["custom:rupee-coin", "green"], ownership: ["Key", "green"], data: ["ShieldCheck", "green"], values: ["ShieldCheck", "green"],
  pricing: ["Tag", "ochre"], compare: ["Columns3", "navy"], "more-prices": ["Tag", "ochre"], payg: ["Tag", "ochre"], offers: ["Tag", "ochre"], terms: ["Receipt", "ochre"], charges: ["Receipt", "ochre"], fees: ["Receipt", "ochre"], budget: ["PiggyBank", "ochre"], tools: ["Calculator", "ochre"], estimate: ["Calculator", "ochre"],
  // problems and cost
  gap: ["PuzzlePiece", "brick"], cost: ["Percent", "brick"], rvo: ["Percent", "brick"], ro: ["Percent", "brick"], pains: ["TriangleAlert", "brick"], pf: ["TriangleAlert", "brick"], ba: ["History", "navy"],
  // being found
  found: ["MagnifyingGlass", "blue"], where: ["MapPinned", "blue"], local: ["MapPin", "blue"], ai: ["BotMessageSquare", "blue"],
  // trades and places
  who: ["Storefront", "blue"], ind: ["Storefront", "blue"], tries: ["Storefront", "blue"], food: ["ForkKnife", "brick"], find: ["Map", "blue"], nearby: ["MapPin", "navy"], remote: ["Video", "blue"], day: ["CalendarCheck", "green"], paths: ["Signpost", "blue"],
  // starting, filings, documents
  start: ["RocketLaunch", "blue"], next: ["RocketLaunch", "blue"], countdown: ["RocketLaunch", "blue"], checklist: ["ListChecks", "green"], needs: ["ClipboardList", "blue"], docs: ["Files", "ochre"], filings: ["custom:gst-stamp", "ochre"], abroad: ["GlobeHemisphereWest", "navy"], send: ["MessageSquareText", "blue"],
  // strategy
  roadmap: ["Map", "navy"], fvp: ["Scales", "navy"], bvb: ["Scales", "navy"], why: ["Lightbulb", "ochre"],
  // us, questions, guides
  story: ["BookOpen", "navy"], team: ["UsersThree", "blue"], details: ["Buildings", "navy"], faq: ["Question", "navy"], topics: ["Tags", "navy"], series: ["BookOpenText", "navy"], latest: ["ClockCountdown", "blue"], featured: ["Star", "ochre"], all: ["Library", "navy"],
  // brand guide
  logo: ["Stamp", "navy"], colour: ["PaintBrush", "blue"], type: ["Type", "navy"], glass: ["Stack", "blue"], kit: ["Printer", "ochre"],
};

export function sectionIcon(id?: string): [string, Hue] {
  const key = (id ?? "").replace(/-title$/, "");
  return ICONS[key] ?? ["CircleCheckBig", "navy"];
}
export const hasSectionIcon = (id: string) => id.replace(/-title$/, "") in ICONS;

/** One hue per part, trade, service and filing, by slug, so a subject looks the same on every page. */
const HUES: Record<string, Hue> = {
  // parts
  site: "blue", store: "blue", pay: "green", chat: "green", pulse: "navy", ledger: "ochre", file: "ochre", desk: "navy", team: "navy", workspace: "blue", connect: "navy",
  // trades
  retail: "blue", restaurant: "brick", healthcare: "green", education: "ochre", manufacturing: "navy", exporters: "green", "real-estate": "blue", any: "navy",
  // marketing services
  seo: "blue", ads: "ochre", local: "green", "ai-visibility": "navy", campaigns: "green",
  // routes in, build routes, filings, plans
  launch: "blue", organise: "navy", grow: "green", prototype: "blue", scratch: "navy", "open-source": "green", budget: "ochre", "your-tools": "navy",
  gst: "ochre", udyam: "green", iec: "blue", "uk-vat": "navy", "eu-vat": "navy",
  starter: "green", business: "blue", command: "navy", custom: "ochre",
};
export const hueFor = (slug: string): Hue => HUES[slug] ?? "blue";

/** An icon keeps one meaning, so it keeps one hue: used for tiles that are not about a part, trade or plan. */
const ICON_HUES: Record<Hue, string[]> = {
  blue: ["Globe", "ShoppingBag", "MagnifyingGlass", "MapPin", "Map", "MapPinned", "AppWindow", "DeviceMobile", "RocketLaunch", "Storefront", "EnvelopeSimple", "PhoneCall", "Route", "SquaresFour", "Lightning", "HandWaving", "ChatsCircle", "MessageSquareText", "custom:kirana"],
  green: ["CreditCard", "custom:rupee-coin", "custom:upi-arrow", "ChatCircleDots", "Key", "ShieldCheck", "TrendUp", "ChartLineUp", "CalendarCheck", "CalendarDots", "CheckCircle", "CircleCheckBig", "PiggyBank", "HandHeart", "GlobeHemisphereWest", "BellRinging", "Plant"],
  ochre: ["Megaphone", "MegaphoneSimple", "Tag", "Receipt", "Calculator", "custom:gst-stamp", "custom:stamp", "Stamp", "FileText", "Target", "Star", "ClockCountdown", "PaintBrush", "GraduationCap", "custom:tailor-tape", "Ruler"],
  brick: ["Percent", "TriangleAlert", "PuzzlePiece", "custom:rupee-slash", "ForkKnife", "X"],
  navy: ["Kanban", "UsersThree", "Briefcase", "PlugsConnected", "Compass", "Stack", "Boxes", "Database", "Gauge", "Scales", "Question", "Buildings", "LockKey", "UserCircleGear", "CloudArrowUp", "BookOpen", "BookOpenCheck", "Factory", "Lifebuoy", "Wrench", "Infinity"],
};
const BY_ICON = Object.fromEntries((Object.entries(ICON_HUES) as [Hue, string[]][]).flatMap(([h, list]) => list.map((i) => [i, h]))) as Record<string, Hue>;
export const iconHue = (icon: string): Hue => BY_ICON[icon] ?? "navy";
