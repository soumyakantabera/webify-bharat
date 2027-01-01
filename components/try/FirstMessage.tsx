"use client";

import { FileText, Globe2, HelpCircle, IndianRupee, LayoutDashboard, MapPin, Megaphone } from "lucide-react";
import { useId, useState } from "react";
import { Choices, KindField } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { anyKind, kinds } from "@/lib/kinds";
import { waFirst } from "@/lib/wa";

const big = { size: 34, strokeWidth: 2.2, "aria-hidden": true } as const;
const NEED = [
  { id: "site", name: "A website", say: "a website", icon: <Globe2 {...big} /> },
  { id: "orders", name: "Orders and payments", say: "online orders and payments", icon: <IndianRupee {...big} /> },
  { id: "system", name: "One system", say: "one system for my whole business", icon: <LayoutDashboard {...big} /> },
  { id: "found", name: "Being found", say: "being found on Google and maps", icon: <Megaphone {...big} /> },
  { id: "file", name: "Registrations", say: "GST, Udyam or IEC registration", icon: <FileText {...big} /> },
  { id: "unsure", name: "Not sure yet", say: "choosing what to do first", icon: <HelpCircle {...big} /> },
];

/** Three answers that write the first WhatsApp message while the visitor watches. */
export function FirstMessage({ cities }: { cities: string[] }) {
  const id = useId();
  const [kind, setKind] = useState("");
  const [need, setNeed] = useState("site");
  const [city, setCity] = useState("");
  const trade = (kinds.find((k) => k.name.toLowerCase() === kind.trim().toLowerCase()) ?? anyKind(kind.trim())).phrase;
  const text = waFirst({ trade, city: city.trim(), need: NEED.find((n) => n.id === need)!.say });
  return (
    <div className="es ty-first">
      <form className="es-form" onSubmit={(e) => e.preventDefault()}>
        <div className="fm-two">
          <KindField label="Your kind of business" value={kind} onChange={setKind} />
          <div className="fm-field">
            <label htmlFor={id}>Your city or town</label>
            <div><span><MapPin size={22} strokeWidth={2.2} aria-hidden="true" /></span><input id={id} list="first-cities" value={city} maxLength={40} placeholder="Jaipur" onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" /></div>
            <datalist id="first-cities">{cities.map((c) => <option key={c} value={c} />)}</datalist>
          </div>
        </div>
        <p className="fm-label">What you need help with</p>
        <Choices label="What you need help with" value={need} onPick={setNeed} options={NEED} />
      </form>
      <div className="es-out">
        <h3>Your message</h3>
        <p className="ty-bubble" aria-live="polite">{text}</p>
        <WhatsAppCTA message={text} context="first-message" label="Send on WhatsApp" />
        <p>Opens WhatsApp with this typed. Nothing is sent until you press send.</p>
      </div>
    </div>
  );
}
