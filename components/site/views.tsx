import { Check } from "lucide-react";
import { EXAMPLE } from "@/lib/examples";
import { Flow, View } from "./Flow";

export { AdsView, AiView, CampaignView, LocalView, ReportView, SearchView } from "@/components/try/Find";
export { AccessView, BrandView, ChatView, ConnectView, FilingView, InvoiceView, MailView, PipelineView, PulseView, StoreView } from "@/components/try/Run";

/**
 * Flow charts and the scope sheet. The samples people can use live in components/try. All content is invented sample
 * data, labelled as such, and uses the names in lib/examples.ts.
 * They sit on white panels, or on dark glass inside navy sections (theme.css).
 */
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function EnquiryFlow() {
  return (
    <View title="A month of enquiries, from first search to order">
      <Flow
        id="enq" height={320} format={(v) => `${v}`}
        label="44 enquiries: 18 from Google search, 14 from Maps, 9 from ads, 3 from AI assistants. 31 came through the website and 13 straight to WhatsApp. 21 ordered, 12 were quoted, 11 needed no quote."
        nodes={[
          { id: "a", name: "Google search", c: "s1" }, { id: "b", name: "Maps", c: "s2" }, { id: "c", name: "Ads", c: "s3" }, { id: "d", name: "AI assistants", c: "s4" },
          { id: "w", name: "Your website", c: "s1" }, { id: "m", name: "WhatsApp", c: "s2" },
          { id: "o", name: "Ordered", c: "s2" }, { id: "q", name: "Quote sent", c: "s3" }, { id: "n", name: "Just asking", c: "s5" },
        ]}
        links={[
          { source: "a", target: "w", value: 18 }, { source: "b", target: "w", value: 4 }, { source: "b", target: "m", value: 10 }, { source: "c", target: "w", value: 6 }, { source: "c", target: "m", value: 3 }, { source: "d", target: "w", value: 3 },
          { source: "w", target: "o", value: 14 }, { source: "w", target: "q", value: 9 }, { source: "w", target: "n", value: 8 }, { source: "m", target: "o", value: 7 }, { source: "m", target: "q", value: 3 }, { source: "m", target: "n", value: 3 },
        ]}
      />
    </View>
  );
}

/* ---------- Orders and payments ---------- */

export function PayFlow() {
  return (
    <View title="One week of payments, all the way to your bank">
      <Flow
        id="pay" height={290} format={inr}
        label="UPI ₹38,400, cards ₹14,200, netbanking ₹4,100 go through Razorpay. Overseas cards ₹12,500 go through Stripe. ₹69,200 reaches your bank before gateway fees."
        nodes={[
          { id: "u", name: "UPI", c: "s2" }, { id: "c", name: "Cards", c: "s1" }, { id: "n", name: "Netbanking", c: "s3" }, { id: "o", name: "Overseas cards", c: "s4" },
          { id: "r", name: "Razorpay", c: "s1" }, { id: "s", name: "Stripe", c: "s4" }, { id: "b", name: "Your bank", c: "s2" },
        ]}
        links={[{ source: "u", target: "r", value: 38400 }, { source: "c", target: "r", value: 14200 }, { source: "n", target: "r", value: 4100 }, { source: "o", target: "s", value: 12500 }, { source: "r", target: "b", value: 56700 }, { source: "s", target: "b", value: 12500 }]}
      />
      <p className="v-note">Both gateway accounts are in your name. Amounts are before gateway fees.</p>
    </View>
  );
}

/** A week of orders for the home page: where they came from, how they were paid, where they ended up. */
export function OrderFlow() {
  return (
    <Flow
      id="ord" height={380} format={inr}
      label="One week of orders worth ₹1,86,000: WhatsApp ₹72,000, counter ₹54,000, website ₹38,000, delivery apps ₹22,000. Paid by UPI ₹1,12,000, cash ₹31,000, card ₹21,000 and app payouts ₹22,000. All of it is in your books."
      nodes={[
        { id: "w", name: "WhatsApp", c: "s2" }, { id: "c", name: "Counter", c: "s5" }, { id: "s", name: "Your website", c: "s1" }, { id: "a", name: "Delivery apps", c: "s4" },
        { id: "u", name: "UPI", c: "s1" }, { id: "h", name: "Cash", c: "s5" }, { id: "k", name: "Card", c: "s3" }, { id: "p", name: "App payouts", c: "s4" },
        { id: "b", name: "Your books", c: "s2" },
      ]}
      links={[
        { source: "w", target: "u", value: 66000 }, { source: "w", target: "h", value: 6000 }, { source: "c", target: "u", value: 21000 }, { source: "c", target: "h", value: 25000 }, { source: "c", target: "k", value: 8000 },
        { source: "s", target: "u", value: 25000 }, { source: "s", target: "k", value: 13000 }, { source: "a", target: "p", value: 22000 },
        { source: "u", target: "b", value: 112000 }, { source: "h", target: "b", value: 31000 }, { source: "k", target: "b", value: 21000 }, { source: "p", target: "b", value: 22000 },
      ]}
    />
  );
}

/** What the client signs off before paying. Plan prices come from lib/offers.ts. */
export function ScopeView({ plan, setup, monthly }: { plan: string; setup: string; monthly: string }) {
  return (
    <View title={`Scope for ${EXAMPLE.restaurant.name}`} note="Sample">
      <ol className="v-scope">
        {[["What we build", "Direct-order menu, UPI and card payments, WhatsApp order updates"], ["What you give us", "Menu, photos, payment gateway documents"], ["Kept running by us", "Hosting, backups, fixes and support"]].map(([a, b]) => <li key={a}><strong>{a}</strong>{b}</li>)}
      </ol>
      <dl className="vi-sum"><dt>{plan} plan, setup once</dt><dd>{setup}</dd><dt className="t">Every month</dt><dd className="t">{monthly}</dd></dl>
      <p className="v-ok is-sign"><Check size={15} strokeWidth={2.5} aria-hidden="true" />Approved on WhatsApp</p>
    </View>
  );
}
