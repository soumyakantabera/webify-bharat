/** One order followed through the system, drawn as a single line with what each step leaves behind. */
const STOPS = [
  { at: "10:02", name: "Message arrives", proof: "“Same as last month, please”", where: "Your WhatsApp number" },
  { at: "10:02", name: "Order is made", proof: "No. 1043, 9 items", where: "Your order list" },
  { at: "10:04", name: "Customer pays", proof: "₹1,240 by UPI", where: "Your bank account" },
  { at: "10:04", name: "Invoice goes out", proof: "INV-0231 with GST", where: "Her WhatsApp" },
  { at: "10:05", name: "Books are updated", proof: "Sales voucher posted", where: "Your Tally" },
];

export function OrderPath() {
  return (
    <>
      <ol className="nx-path">
        {STOPS.map((s) => (
          <li key={s.name}>
            <time>{s.at}</time>
            <strong>{s.name}</strong>
            <span className="nx-slip">{s.proof}</span>
            <span>{s.where}</span>
          </li>
        ))}
      </ol>
      <p className="nx-after">Sample order. Nobody typed it twice.</p>
    </>
  );
}
