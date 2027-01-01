import { Badge } from "@/components/site/glass";
import type { Hue } from "@/lib/section-icons";

/** One order followed through the system: five glass steps on one sheet, each with what it leaves behind. */
const STOPS: { at: string; name: string; proof: string; where: string; icon: string; hue: Hue }[] = [
  { at: "10:02", name: "Message arrives", proof: "“Same as last month, please”", where: "Your WhatsApp number", icon: "ChatCircleDots", hue: "green" },
  { at: "10:02", name: "Order is made", proof: "No. 1043, 9 items", where: "Your order list", icon: "ShoppingBag", hue: "blue" },
  { at: "10:04", name: "Customer pays", proof: "₹1,240 by UPI", where: "Your bank account", icon: "custom:rupee-coin", hue: "green" },
  { at: "10:04", name: "Invoice goes out", proof: "INV-0231 with GST", where: "Her WhatsApp", icon: "Receipt", hue: "ochre" },
  { at: "10:05", name: "Books are updated", proof: "Sales voucher posted", where: "Your Tally", icon: "BookOpenCheck", hue: "blue" },
];

export function OrderPath() {
  return (
    <div className="slab h-navy no-well nx-route">
      <div className="slab-head">
        <Badge icon="Route" size="lg" />
        <div><h3 className="slab-title">One order, three minutes</h3><p>Nobody typed it twice.</p></div>
        <span className="slab-note">Sample order</span>
      </div>
      <ol className="nx-path">
        {STOPS.map((s) => (
          <li key={s.name}>
            <Badge icon={s.icon} hue={s.hue} />
            <div>
              <time>{s.at}</time>
              <strong>{s.name}</strong>
              <span className="nx-slip">{s.proof}</span>
              <span>{s.where}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
