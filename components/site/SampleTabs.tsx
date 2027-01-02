import { BarChart3, FileText, Kanban, KeyRound, Link2, Mail, MapPin, MessageCircle, Search, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { AccessView, ChatView, ConnectView, InvoiceView, LocalView, MailView, PipelineView, PulseView, SearchView, StoreView } from "@/components/site/views";
import { Tabs } from "@/components/site/Tabs";

export type Sample = { id: string; name: string; icon: ReactNode; title: string; text: string; view: ReactNode };

/** Working samples behind tabs, each with one line on what to do. Made for a navy band. */
export function SampleTabs({ label, items }: { label: string; items: Sample[] }) {
  return (
    <div className={`vt-tabs${items.length === 3 ? " is-3" : ""}`}>
      <Tabs label={label} items={items.map((x) => ({ id: `try-${x.id}`, name: x.name, icon: x.icon, body: <div className="tv"><div><h3>{x.title}</h3><p>{x.text}</p></div><div>{x.view}</div></div> }))} />
    </div>
  );
}

const ic = { size: 30, strokeWidth: 2.2, "aria-hidden": true } as const;
/** What each plan adds, as something to press. Keep in step with `featureRows` in lib/offers.ts. */
export const PLAN_SAMPLES: Record<string, Sample[]> = {
  starter: [
    { id: "search", name: "On Google", icon: <Search {...ic} />, title: "What people see when they search for you", text: "Pick a search, then tap a button in the result.", view: <SearchView kind="clinic" /> },
    { id: "map", name: "On the map", icon: <MapPin {...ic} />, title: "Your Google profile, filled in and left empty", text: "Setting it up is part of this plan.", view: <LocalView trade="healthcare" /> },
    { id: "mail", name: "Business email", icon: <Mail {...ic} />, title: "Mail from your own name", text: "Every message sorted, on your own domain.", view: <MailView /> },
  ],
  business: [
    { id: "store", name: "Online store", icon: <ShoppingBag {...ic} />, title: "A reorder that ends in one payment button", text: "Be the customer: change last month's list and pay.", view: <StoreView /> },
    { id: "chat", name: "WhatsApp", icon: <MessageCircle {...ic} />, title: "A booking the system handles by itself", text: "Send the next message as the customer.", view: <ChatView /> },
    { id: "pulse", name: "Dashboard", icon: <BarChart3 {...ic} />, title: "Your week on one screen", text: "Tap the chart for another week, then clear the to-do list.", view: <PulseView /> },
  ],
  command: [
    { id: "invoice", name: "GST invoices", icon: <FileText {...ic} />, title: "An invoice that works itself out", text: "Change a quantity, or send the goods to another state.", view: <InvoiceView /> },
    { id: "staff", name: "Staff logins", icon: <KeyRound {...ic} />, title: "Each person sees only their part", text: "Change what the manager and the counter can open.", view: <AccessView /> },
    { id: "sales", name: "Customers", icon: <Kanban {...ic} />, title: "Every enquiry with a next step", text: "Move a lead along and see what changes.", view: <PipelineView /> },
    { id: "connect", name: "Connections", icon: <Link2 {...ic} />, title: "One record, every tool", text: "Pick what happens, and see where it goes.", view: <ConnectView /> },
  ],
  custom: [
    { id: "connect", name: "Connections", icon: <Link2 {...ic} />, title: "The tools you keep, joined up", text: "Pick what happens, and see where it goes.", view: <ConnectView /> },
    { id: "sales", name: "Your own steps", icon: <Kanban {...ic} />, title: "Stages named the way you work", text: "Move a lead along and see what changes.", view: <PipelineView /> },
    { id: "staff", name: "Roles", icon: <KeyRound {...ic} />, title: "Each person sees only their part", text: "Change what each role can open.", view: <AccessView /> },
  ],
};
