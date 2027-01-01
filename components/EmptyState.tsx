import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { WA_MSG } from "@/lib/wa";

export function EmptyState({ context = "empty" }: { context?: string }) {
  return (
    <div className="empty-state" role="status">
      <p>Nothing here yet — but we can build it. WhatsApp us.</p>
      <WhatsAppCTA message={WA_MSG.default} context={context} variant="ghost" label="WhatsApp us" />
    </div>
  );
}
