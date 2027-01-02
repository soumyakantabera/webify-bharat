import { waLink } from "@/lib/wa-link";

/**
 * Prefilled WhatsApp messages (content-plan §4.2).
 * Every CTA on the site picks one of these and passes it through `waLink()`.
 */
export const WA_MSG = {
  default: "Hi Webify Bharat! I'd like to discuss a custom solution for my business.",
  organise: "Hi! My business is running and I want everything organised into one custom system.",
  launch: "Hi! I'm starting a new business and need everything set up from scratch.",
  grow: "Hi! My business is online and I want to scale it. Can we talk?",
  desk: "Hi! I'd like a custom CRM/ERP for my business. Can we discuss?",
  team: "Hi! I need an employee portal with role-based access for my team.",
  workspace: "Hi! I need business email and docs set up (Google / Microsoft / your stack).",
  budget: "Hi! I have a tight budget. Can you set up Zoho or Odoo for us?",
  strategy: "Hi! I'd like a paid strategy session to plan my business's digital setup.",
  advisory: "Hi! I'd like ongoing help with my business numbers, profit and marketing (Compass Advisory).",
  marketing: "Hi! I want more customers from Google, maps, ads and AI assistants.",
  seo: "Hi! I want my business to show up on Google.",
  ads: "Hi! I want to run Google / Meta ads that bring enquiries.",
  aiVisibility: "Hi! Can you check how my business appears in ChatGPT and other AI assistants?",
  featured: "Hi! I'd like my business to be one of your first client stories.",
  prototypes: "Hi! I'd like to see prototypes close to my business.",
  notFound: "Hi! I was looking for something on your site and couldn't find it.",
} as const;

export const waBlock = (block: string) => `Hi! I'm interested in ${block} for my business.`;
export const waTool = (tool: string) => `Hi! We use ${tool}. Can you build around it?`;
export const waIndustry = (industry: string) =>
  `Hi! I run ${/^[aeiou]/i.test(industry) ? "an" : "a"} ${industry} business and want to discuss a custom solution.`;
export const waCity = (city: string) => `Hi! I'm based in ${city} and want to discuss my business.`;
export const waPrototype = (name: string) => `Hi! I'd like a walkthrough of the "${name}" prototype.`;
export const waPrototypes = (industry: string) => `Hi! I'd like to see prototypes for a ${industry} business.`;
export const waTier = (tier: string) =>
  `Hi! I'm interested in the ${tier} starting point. Can you scope it for me?`;
export const waCompass = (offer: string) => `Hi! I'd like to book a ${offer}.`;
export const waAdvisory = (plan: string) => `Hi! I'm interested in ${plan}: reports, profit review and live sessions. Can we talk?`;
export const waFiling = (filing: string) => `Hi! I want help with ${filing} registration.`;
/** The papers a filing needs: which are ready and which are missing. */
export const waPapers = (filing: string, have: string[], need: string[]) =>
  `Hi! I want help with ${filing} registration. ${have.length ? `I have: ${have.join("; ")}. ` : ""}${need.length ? `I still need: ${need.join("; ")}.` : "All my papers are ready."}`;
/** What the business does, and the filings that seem to fit. */
export const waFilings = (does: string[], filings: string[]) => `Hi! ${does.join(" ")} I think I need: ${filings.join(", ")}. Can you check before we file?`;
export const waPost = (title: string) => `Hi! I read "${title}" and have a question.`;
/** The three things that help us reply, put together by the visitor on the contact page. */
export const waFirst = (o: { trade: string; city: string; need: string }) =>
  `Hi Webify Bharat! I run ${o.trade}${o.city ? ` in ${o.city}` : ""}. I need help with ${o.need}.`;
export const waKind = (phrase: string) => `Hi Webify Bharat! I run ${phrase}. What would you build first for a business like mine?`;
/** What the visitor has ready and what they need help with, from the checklist on how we work. */
export const waReady = (have: string[], need: string[]) =>
  `Hi Webify Bharat! I want to start. ${have.length ? `I have these ready: ${have.join(", ").toLowerCase()}. ` : ""}${need.length ? `I need help with: ${need.join(", ").toLowerCase()}.` : "I have everything you asked for."}`.replace("kyc", "KYC");
/** The launch checklist: what a new business has and what it needs. */
export const waStart = (have: string[], need: string[]) =>
  `Hi! I'm starting a business. ${have.length ? `I already have: ${have.join("; ")}. ` : ""}${need.length ? `I need: ${need.join("; ")}.` : "I have everything on your list. Can you check it once?"}`;
export const waEstimate = (o: { kind?: string; path: string; tier: string; addons: string[]; from: string }) =>
  `Hi! ${o.kind ? `My business: ${o.kind}. ` : ""}My rough scope: Path ${o.path}; Tier ${o.tier}; Add-ons ${o.addons.length ? o.addons.join(", ") : "none"}; Estimated from ${o.from}. Please share an exact quote.`;

export const WA_DEFAULT = waLink(WA_MSG.default);
