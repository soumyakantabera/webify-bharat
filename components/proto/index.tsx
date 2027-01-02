"use client";

import { Boxes, Building2, GraduationCap, Ship, ShoppingBasket, Stethoscope, UtensilsCrossed } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Restaurant } from "./Restaurant";

const wait = () => <p className="pt-wait">Opening the sample</p>;
const Kirana = dynamic(() => import("./Kirana").then((m) => m.Kirana), { loading: wait });
const Clinic = dynamic(() => import("./Clinic").then((m) => m.Clinic), { loading: wait });
const Coaching = dynamic(() => import("./Coaching").then((m) => m.Coaching), { loading: wait });
const Dealer = dynamic(() => import("./Dealer").then((m) => m.Dealer), { loading: wait });
const Exporter = dynamic(() => import("./Exporter").then((m) => m.Exporter), { loading: wait });
const Homes = dynamic(() => import("./Homes").then((m) => m.Homes), { loading: wait });

const SYSTEMS = [
  { id: "restaurant", name: "Restaurant", hue: "indigo", does: "Order food, run the kitchen", icon: UtensilsCrossed, View: Restaurant },
  { id: "kirana", name: "Kirana store", hue: "steel", does: "Repeat the list, pack the bag", icon: ShoppingBasket, View: Kirana },
  { id: "clinic", name: "Clinic", hue: "teal", does: "Book a visit, run the day", icon: Stethoscope, View: Clinic },
  { id: "coaching", name: "Coaching", hue: "slate", does: "Book a demo, collect fees", icon: GraduationCap, View: Coaching },
  { id: "dealer", name: "Dealer portal", hue: "blue", does: "Order stock, dispatch, invoice", icon: Boxes, View: Dealer },
  { id: "exporter", name: "Exporter", hue: "teal", does: "Quote in dollars, ship, get paid", icon: Ship, View: Exporter },
  { id: "homes", name: "Real estate", hue: "indigo", does: "Book a site visit, hold a flat", icon: Building2, View: Homes },
] as const;
export type SystemId = (typeof SYSTEMS)[number]["id"];

/** One sample system on its own, for the page it belongs to. */
export function System({ id }: { id: SystemId }) {
  const { View } = SYSTEMS.find((x) => x.id === id)!;
  return <View />;
}

/** All the sample systems behind one set of tabs. A system is loaded when first opened and keeps its state after that. */
export function Systems() {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const go = (i: number) => { setAt(i); setSeen((l) => (l.includes(i) ? l : [...l, i])); };
  /* /prototypes#clinic opens the clinic. */
  useEffect(() => {
    const read = () => { const i = SYSTEMS.findIndex((x) => `#${x.id}` === location.hash); if (i >= 0) { go(i); document.getElementById("try")?.scrollIntoView(); } };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  return (
    <div className="pt-all">
      <div className="pt-pick" role="group" aria-label="Choose a sample system">
        {SYSTEMS.map((x, i) => <button key={x.id} type="button" className={`hue-${x.hue}`} aria-pressed={i === at} onClick={() => go(i)}><x.icon size={44} strokeWidth={2.2} aria-hidden="true" /><span><strong>{x.name}</strong>{x.does}</span></button>)}
      </div>
      {SYSTEMS.map((x, i) => (seen.includes(i) ? <div key={x.id} hidden={i !== at}><x.View /></div> : null))}
    </div>
  );
}
