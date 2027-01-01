import { getStage } from "@/lib/offers";

/** The four services we lead with. Plan prices come from lib/offers.ts; marketing starts at the Reach Local price (lib/reach.ts). */
export type Service = { slug: string; name: string; line: string; price: string; tone: "blue" | "navy"; href: string };

export const services: Service[] = [
  { slug: "website", name: "Website", line: "Designed for your business, hosted and looked after. Google profile and business email included.", price: getStage("starter")!.monthly, tone: "navy", href: "/pricing/starter" },
  { slug: "orders", name: "Online orders and payments", line: "A store or booking system with UPI, cards and WhatsApp, on your own website.", price: getStage("business")!.monthly, tone: "navy", href: "/pricing/business" },
  { slug: "system", name: "Business system", line: "Customers, stock, staff logins and GST invoices in one place, connected to Tally or Zoho.", price: getStage("command")!.monthly, tone: "navy", href: "/pricing/command" },
  { slug: "marketing", name: "Marketing", line: "Get found on Google, maps and ads. Works with any plan, or on its own.", price: "from ₹8,000", tone: "navy", href: "/marketing" },
];

export type TradeGroup = { name: string; problem: string; builds: string[]; plan: "business" | "command"; tone: "blue" | "green" | "navy"; links: { href: string; label: string }[] };

export const tradeGroups: TradeGroup[] = [
  {
    name: "Shops and restaurants",
    problem: "Regulars order on WhatsApp and half the messages get lost. The apps take a cut of the rest.",
    builds: ["A direct-order menu or repeat-order list", "UPI into your business account, with an invoice", "Every order in one list, not five chats"],
    plan: "business",
    tone: "blue",
    links: [{ href: "/industries/retail", label: "Retail" }, { href: "/industries/restaurant", label: "Restaurants" }],
  },
  {
    name: "Clinics, coaching and services",
    problem: "No-shows, phone tag all morning, and fees chased by hand.",
    builds: ["Online slots with WhatsApp reminders", "Fees at booking, or in instalments", "Patient, student and parent follow-ups in one place"],
    plan: "business",
    tone: "green",
    links: [{ href: "/industries/healthcare", label: "Clinics" }, { href: "/industries/education", label: "Coaching" }],
  },
  {
    name: "Manufacturers, traders, exporters",
    problem: "Dealer orders come by phone and dispatch runs on memory.",
    builds: ["A portal with each dealer's own prices", "Orders, production and dispatch on one board", "Invoices that flow into Tally"],
    plan: "command",
    tone: "navy",
    links: [{ href: "/industries/manufacturing", label: "Manufacturing" }, { href: "/industries/exporters", label: "Exporters" }],
  },
];
