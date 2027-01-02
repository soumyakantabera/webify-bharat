/**
 * Photos shown on the site, with what is in the picture. Sizes are made by
 * scripts/brand/build_photos.py. They show kinds of business, never our clients,
 * so captions and alt text must not suggest otherwise.
 */
export const PHOTOS = {
  "IMG-A03": "A yellow taxi and a tram on a Kolkata street",
  "IMG-B02": "Hands packing jars and soap into a box",
  "IMG-B03": "A shopkeeper handing a bag of grain to a customer",
  "IMG-B04": "A grain trader reading a message on his phone",
  "IMG-B05": "A business owner working at a laptop with an open notebook",
  "IMG-B06": "Papers, a calculator and a cup of tea on a desk",
  "IMG-B07": "A stack of documents beside a rubber stamp",
  "IMG-B08": "An open ledger, a laptop and a cup of tea",
  "IMG-B11": "Three people talking around a table with laptops",
  "IMG-BL01": "A shop with its shutter half open",
  "IMG-BL02": "A phone and a payment stand on a shop counter",
  "IMG-BL03": "A shopkeeper with a phone, talking to two customers",
  "IMG-BL04": "A woman taking a photo of a shop front",
  "IMG-BL05": "A shopkeeper behind a counter lined with jars",
  "IMG-BL06": "A pile of bills, a calculator and a pen",
  "IMG-BL07": "Folded cloth, scissors and a measuring tape",
  "IMG-H01": "A customer paying by phone at a shop counter",
  "IMG-H02": "Two cooks packing food orders in a small kitchen",
  "IMG-H03": "A patient at a clinic reception desk",
  "IMG-H04": "Hands sealing a carton for dispatch",
  "IMG-H05": "A machinist working at a lathe",
  "IMG-I-CLI-1": "A doctor at his desk in a consulting room",
  "IMG-I-CLI-2": "A receptionist and a waiting patient in a clinic",
  "IMG-I-EDU-1": "A teacher at the blackboard with three students",
  "IMG-I-EXP-2": "Cartons stacked on a pallet at a loading bay",
  "IMG-I-MFG-1": "Two workers tending printing machines",
  "IMG-I-RE-1": "Three people looking up at an apartment building",
  "IMG-I-RES-1": "Two cooks at work in a restaurant kitchen",
  "IMG-I-RET-2": "A provision shop with sacks of pulses and jars of spices",
  "IMG-N01": "An open account book beside a laptop",
  "IMG-P02": "A young man at a desk with a notebook",
  "IMG-P03": "A man moving cartons to a truck outside a godown",
  "IMG-R03": "Two people looking at a laptop together",
  "IMG-R04": "Two men raising a shop shutter hung with marigolds",
  "IMG-R05": "Hands typing on a phone",
  blog: "A woman writing in a notebook",
  contact: "Two people talking across a desk",
  "market-counter": "A cloth merchant checking his phone over a ledger",
  "market-textile": "Two men unrolling cloth in a fabric shop",
  "market-spice": "A man weighing turmeric in a spice store",
} as const;
export type PhotoId = keyof typeof PHOTOS;

/** One photo for each trade and each blog topic. */
export const TRADE_PHOTO: Record<string, PhotoId> = { retail: "IMG-I-RET-2", restaurant: "IMG-I-RES-1", healthcare: "IMG-I-CLI-2", education: "IMG-I-EDU-1", manufacturing: "IMG-H05", exporters: "IMG-I-EXP-2", "real-estate": "IMG-I-RE-1" };
export const PLAN_PHOTO: Record<string, PhotoId> = { starter: "IMG-B03", business: "IMG-H01", command: "IMG-H05", custom: "IMG-BL07" };
export const REACH_PHOTO: Record<string, PhotoId> = { seo: "IMG-BL05", ads: "IMG-BL03", local: "IMG-BL04", "ai-visibility": "IMG-R05", campaigns: "IMG-B04" };
export const PART_PHOTO: Record<string, PhotoId> = { site: "IMG-BL04", store: "IMG-B02", pay: "IMG-BL02", chat: "IMG-R05", pulse: "IMG-B05", ledger: "IMG-B06", file: "IMG-B07", desk: "market-counter", team: "IMG-B11", workspace: "IMG-B08", connect: "IMG-N01" };
const TOPIC_PHOTOS: Record<string, PhotoId[]> = {
  start: ["IMG-BL01", "IMG-R04", "IMG-P02"],
  payments: ["IMG-BL02", "IMG-H01", "IMG-B06"],
  whatsapp: ["IMG-BL03", "IMG-B04", "IMG-R05"],
  "get-found": ["IMG-BL04", "IMG-I-RET-2", "market-textile", "IMG-B05", "market-counter", "IMG-R03"],
  "rent-own": ["IMG-BL05", "IMG-B03", "IMG-H02"],
  "costs-gst": ["IMG-BL06", "IMG-B07", "IMG-N01", "IMG-B08", "market-counter"],
  custom: ["IMG-BL07", "IMG-H05", "IMG-B11"],
  "ai-search": ["IMG-R03", "contact", "blog"],
};
export const topicPhoto = (topic: string, n = 0): PhotoId => TOPIC_PHOTOS[topic][n % TOPIC_PHOTOS[topic].length];

/** Kolkata has its own street; other cities get a shop, since we have no photo taken there. */
const SHOPS: PhotoId[] = ["market-counter", "market-textile", "market-spice", "IMG-I-RET-2", "IMG-BL05"];
export const CITY_PHOTO = (slug: string): PhotoId => (slug === "kolkata" ? "IMG-A03" : SHOPS[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % SHOPS.length]);
