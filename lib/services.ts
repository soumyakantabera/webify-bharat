import { getStage } from "@/lib/offers";

/** The four services we lead with. Plan prices come from lib/offers.ts; marketing starts at the Reach Local price (lib/reach.ts). */
export type Service = { slug: string; name: string; line: string; price: string; tone: "blue" | "navy"; href: string };

export const services: Service[] = [
  { slug: "website", name: "Website", line: "Designed for your business, hosted and looked after. Google profile and business email included.", price: getStage("starter")!.monthly, tone: "navy", href: "/pricing/starter" },
  { slug: "orders", name: "Online orders and payments", line: "A store or booking system with UPI, cards and WhatsApp, on your own website.", price: getStage("business")!.monthly, tone: "navy", href: "/pricing/business" },
  { slug: "system", name: "Business system", line: "Customers, stock, staff logins and GST invoices in one place, connected to Tally or Zoho.", price: getStage("command")!.monthly, tone: "navy", href: "/pricing/command" },
  { slug: "marketing", name: "Marketing", line: "Get found on Google, maps and ads. Works with any plan, or on its own.", price: "from ₹8,000", tone: "navy", href: "/marketing" },
];
