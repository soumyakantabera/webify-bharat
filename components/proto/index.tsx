"use client";

import { Boxes, Stethoscope, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { Clinic } from "./Clinic";
import { Dealer } from "./Dealer";
import { Restaurant } from "./Restaurant";

const SYSTEMS = [
  { id: "restaurant", name: "Restaurant", does: "Order food, run the kitchen", icon: UtensilsCrossed, View: Restaurant },
  { id: "clinic", name: "Clinic", does: "Book a visit, run the day", icon: Stethoscope, View: Clinic },
  { id: "dealer", name: "Dealer portal", does: "Order stock, dispatch, invoice", icon: Boxes, View: Dealer },
] as const;

/** The three sample systems behind one set of tabs. Each keeps its own state while the visitor looks at another. */
export function Systems() {
  const [at, setAt] = useState(0);
  return (
    <div className="pt-all">
      <div className="pt-pick" role="group" aria-label="Choose a sample system">
        {SYSTEMS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}><x.icon size={34} strokeWidth={1.5} aria-hidden="true" /><span><strong>{x.name}</strong>{x.does}</span></button>)}
      </div>
      {SYSTEMS.map((x, i) => <div key={x.id} hidden={i !== at}><x.View /></div>)}
    </div>
  );
}
