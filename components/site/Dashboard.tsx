import { Icon } from "@/components/Icon";
import { Badge } from "@/components/site/glass";

/** Hero product screen: a shop's order list and one customer's record. Sample data. */
const ORDERS = [
  ["Meena D.", "WhatsApp", "₹1,240", "UPI received", "Sent"],
  ["Arjun S.", "Website", "₹860", "UPI received", "Sent"],
  ["Farida K.", "WhatsApp", "₹2,115", "Link sent", "After payment"],
  ["Joseph M.", "Counter", "₹430", "UPI received", "Sent"],
  ["Kavita R.", "WhatsApp", "₹1,905", "UPI received", "Sent"],
];
const HISTORY: [string, number][] = [["Aug", 1180], ["Sep", 1310], ["Oct", 1620], ["Nov", 1275], ["Dec", 1390], ["Jan", 1240]];

const NAV = [["Orders", "ShoppingBag"], ["Customers", "UsersThree"], ["Payments", "custom:rupee-coin"], ["Invoices", "Receipt"], ["Stock", "Package"], ["Reports", "ChartLineUp"]];

export function Dashboard() {
  return (
    <div className="nx-dash">
      <div className="nx-dash-side" aria-hidden="true">
        <p><Badge icon="Storefront" hue="blue" size="sm" /><strong>Sharma Kirana</strong></p>
        <ul>{NAV.map(([n, icon], i) => <li key={n} className={i ? undefined : "is-on"}><Icon name={icon} size={18} stroke={2} />{n}</li>)}</ul>
      </div>
      <div className="nx-dash-main">
        <div className="nx-dash-top"><strong>Today&apos;s orders</strong><span>Sample screen</span></div>
        <dl className="kpis">
          <div><dt>Orders</dt><dd>5</dd></div>
          <div><dt>Received</dt><dd>₹4,435</dd></div>
          <div><dt>Waiting</dt><dd>₹2,115</dd></div>
        </dl>
        <div className="nx-scroll" tabIndex={0} role="region" aria-label="Sample order list">
          <table>
            <thead><tr>{["Customer", "Came from", "Amount", "Payment", "Invoice"].map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {ORDERS.map(([who, from, amount, pay, inv]) => (
                <tr key={who}>
                  <th scope="row">{who}</th><td>{from}</td><td>{amount}</td>
                  <td><span className={pay === "Link sent" ? "nx-wait" : "nx-paid"}>{pay}</span></td><td>{inv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="nx-dash-who">
        <strong>Meena D.</strong>
        <p>Regular customer, orders monthly</p>
        <dl><dt>Reaches you on</dt><dd>Your WhatsApp</dd><dt>Pays into</dt><dd>Your account</dd></dl>
        <p className="nx-mini-title">Her orders, last six months</p>
        <ul className="nx-mini">
          {HISTORY.map(([m, v], i) => (
            <li key={m} title={`${m}: ₹${v.toLocaleString("en-IN")}`}>
              <b style={{ height: `${(v / 1620) * 64}px` }} className={i === 5 ? "is-now" : undefined} />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
