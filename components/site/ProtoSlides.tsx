import { ArrowRight, Boxes, Building2, GraduationCap, Ship, ShoppingBasket, Stethoscope, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { Slides, type Slide } from "@/components/site/Slides";
import { asset } from "@/lib/asset";

/** The seven working systems. Pictures are taken from the real screens by scripts/checks/proto-pictures.mjs. */
const SYSTEMS = [
  { id: "restaurant", name: "Restaurant", hue: "indigo", icon: UtensilsCrossed, title: "Order a thali. Then cook it.", text: "Place an order on the phone, accept it in the kitchen, mark a dish sold out and close the day.", go: "Try the restaurant" },
  { id: "clinic", name: "Clinic", hue: "teal", icon: Stethoscope, title: "Book a visit. Then run the day.", text: "Pick a dentist and a time as the patient, then check people in from the front desk.", go: "Try the clinic" },
  { id: "dealer", name: "Dealer portal", hue: "blue", icon: Boxes, title: "Order stock. Then dispatch it.", text: "Order at your own price as the dealer, then confirm, send and invoice it from the factory.", go: "Try the dealer portal" },
  { id: "kirana", name: "Kirana store", hue: "steel", icon: ShoppingBasket, title: "Repeat the list. Then pack it.", text: "Reorder last month's list as the customer, then tick each item into the bag and close the account.", go: "Try the kirana store" },
  { id: "coaching", name: "Coaching", hue: "slate", icon: GraduationCap, title: "Book a demo. Then fill the batch.", text: "Join a free class as the parent, then admit the student, take an instalment and mark attendance.", go: "Try the coaching centre" },
  { id: "exporter", name: "Exporter", hue: "teal", icon: Ship, title: "Ask for a quote. Then ship it.", text: "Order in euros, dollars or pounds as the buyer, then send the quote, collect the papers and ship.", go: "Try the export desk" },
  { id: "homes", name: "Real estate", hue: "indigo", icon: Building2, title: "Book a visit. Then hold the flat.", text: "Pick a flat and a time as the buyer, then give the visit to an agent and hold the flat.", go: "Try the sales office" },
] as const;

const SLIDES: Slide[] = SYSTEMS.map((x) => ({
  name: x.name,
  short: x.name.replace(" portal", "s").replace(" store", ""),
  hue: x.hue,
  icon: <x.icon size={24} strokeWidth={2.3} aria-hidden="true" />,
  body: (
    <div className="ps">
      <div className="ps-copy">
        <h3>{x.title}</h3>
        <p>{x.text}</p>
        <Link href={`/prototypes#${x.id}`} className="hue-btn">{x.go}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link>
      </div>
      <div className="ps-stage">
        <img className="ps-desk" src={asset(`/images/proto/${x.id}-desk.webp`)} width={1500} height={1438} alt={`${x.name}: the owner's screen, with sample data`} loading="lazy" decoding="async" />
        <img className="ps-phone" src={asset(`/images/proto/${x.id}-phone.webp`)} width={552} height={1138} alt={`${x.name}: the customer's phone, with sample data`} loading="lazy" decoding="async" />
      </div>
    </div>
  ),
}));

export const ProtoSlides = () => <Slides label="Working samples" items={SLIDES} nav="tabs" className="sl-proto" />;
