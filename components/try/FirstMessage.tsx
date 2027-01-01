"use client";

import { FileText, MapPin, Store } from "lucide-react";
import { useState } from "react";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { waFirst } from "@/lib/wa";
import { Pick } from "./ui";

const TRADE = [["shop", "Shop", "a shop"], ["food", "Restaurant", "a restaurant"], ["clinic", "Clinic", "a clinic"], ["class", "Coaching", "a coaching centre"], ["make", "Factory or trade", "a factory"], ["export", "Export", "an export business"], ["homes", "Real estate", "a real estate business"], ["other", "Something else", "a business"]] as const;
const NEED = [["site", "A website", "a website"], ["orders", "Orders and payments", "online orders and payments"], ["system", "One system", "one system for my whole business"], ["found", "Being found", "being found on Google and maps"], ["file", "Registrations", "GST, Udyam or IEC registration"], ["unsure", "Not sure yet", "choosing what to do first"]] as const;

/** Three choices that write the first WhatsApp message while the visitor watches. */
export function FirstMessage({ cities }: { cities: string[] }) {
  const [trade, setTrade] = useState<(typeof TRADE)[number][0]>("shop");
  const [need, setNeed] = useState<(typeof NEED)[number][0]>("site");
  const [city, setCity] = useState("");
  const text = waFirst({ trade: TRADE.find((t) => t[0] === trade)![2], city: city.trim(), need: NEED.find((n) => n[0] === need)![2] });
  return (
    <div className="ty-first">
      <ol>
        <li><h3><Store size={38} strokeWidth={2.2} aria-hidden="true" />Your business type</h3><Pick label="Your business type" options={TRADE.map(([v, t]) => [v, t] as const)} value={trade} onChange={setTrade} /></li>
        <li>
          <h3><MapPin size={38} strokeWidth={2.2} aria-hidden="true" />Your city</h3>
          <label className="ty-field"><span className="sr-only">Your city</span><input list="first-cities" value={city} maxLength={40} placeholder="Type your city or town" onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" /></label>
          <datalist id="first-cities">{cities.map((c) => <option key={c} value={c} />)}</datalist>
        </li>
        <li><h3><FileText size={38} strokeWidth={2.2} aria-hidden="true" />What you need help with</h3><Pick label="What you need help with" options={NEED.map(([v, t]) => [v, t] as const)} value={need} onChange={setNeed} /></li>
      </ol>
      <div className="ty-draft">
        <h3>Your message</h3>
        <p className="ty-bubble" aria-live="polite">{text}</p>
        <WhatsAppCTA message={text} context="first-message" label="Send on WhatsApp" />
        <small>Opens WhatsApp with this typed. Nothing is sent until you press send.</small>
      </div>
    </div>
  );
}
