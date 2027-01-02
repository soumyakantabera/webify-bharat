import { Boxes, ChartLine, CreditCard, MessageCircle, Receipt, ShoppingBag, SquareKanban, Users, type LucideIcon } from "lucide-react";
import { BlockSignature } from "@/components/blocks";
import { Tabs } from "@/components/site/Tabs";
import type { BlockSlug } from "@/lib/blocks";

const NAME: Partial<Record<BlockSlug, [string, LucideIcon]>> = {
  store: ["Orders", ShoppingBag], pay: ["Payments", CreditCard], chat: ["WhatsApp", MessageCircle], ledger: ["Invoices", Receipt],
  desk: ["Leads", SquareKanban], team: ["Staff access", Users], pulse: ["Your week", ChartLine], connect: ["Your tools", Boxes],
};

/** The parts as working samples behind tabs, each one the same screen as on its own page. */
export function PartSamples({ parts }: { parts: BlockSlug[] }) {
  return <div className="ps-tabs"><Tabs label="Part to try" items={parts.map((p) => { const [name, I] = NAME[p]!; return { id: `try-${p}`, name, icon: <I size={30} strokeWidth={2.2} aria-hidden="true" />, body: <BlockSignature slug={p} /> }; })} /></div>;
}
