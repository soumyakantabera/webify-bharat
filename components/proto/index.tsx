"use client";

import { Boxes, Stethoscope, UtensilsCrossed } from "lucide-react";
import { useEffect, useState } from "react";
import { Clinic } from "./Clinic";
import { Dealer } from "./Dealer";
import { Restaurant } from "./Restaurant";

const SYSTEMS = [
  { id: "restaurant", name: "Restaurant", hue: "indigo", does: "Order food, run the kitchen", icon: UtensilsCrossed, View: Restaurant },
  { id: "clinic", name: "Clinic", hue: "teal", does: "Book a visit, run the day", icon: Stethoscope, View: Clinic },
  { id: "dealer", name: "Dealer portal", hue: "blue", does: "Order stock, dispatch, invoice", icon: Boxes, View: Dealer },
] as const;

/** The three sample systems behind one set of tabs. Each keeps its own state while the visitor looks at another. */
export function Systems() {
  const [at, setAt] = useState(0);
  /* /prototypes#clinic opens the clinic. */
  useEffect(() => {
    const read = () => { const i = SYSTEMS.findIndex((x) => `#${x.id}` === location.hash); if (i >= 0) { setAt(i); document.getElementById("try")?.scrollIntoView(); } };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  return (
    <div className="pt-all">
      <div className="pt-pick" role="group" aria-label="Choose a sample system">
        {SYSTEMS.map((x, i) => <button key={x.id} type="button" className={`hue-${x.hue}`} aria-pressed={i === at} onClick={() => setAt(i)}><x.icon size={44} strokeWidth={2.2} aria-hidden="true" /><span><strong>{x.name}</strong>{x.does}</span></button>)}
      </div>
      {SYSTEMS.map((x, i) => <div key={x.id} hidden={i !== at}><x.View /></div>)}
    </div>
  );
}
