import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { WA_MSG } from "@/lib/wa";

export function EmptyState({ context = "empty" }: { context?: string }) {
  return (
    <div className="empty-state" role="status">
      <p>No guide on that yet. Ask us and we'll answer.</p>
      <WhatsAppCTA message={WA_MSG.default} context={context} variant="ghost" label="Ask on WhatsApp" />
    </div>
  );
}
