"use client";

import { ChartLine, CreditCard, Globe, Mail, MapPin, MessageCircle, Palette, Receipt, Stamp } from "lucide-react";
import { useState } from "react";
import { Choices } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { LAUNCH_CHECKLIST } from "@/lib/process";
import { waStart } from "@/lib/wa";

const ICONS = [Stamp, Palette, Mail, Globe, CreditCard, MessageCircle, MapPin, Receipt, ChartLine];

/** Everything a new business needs. Tick what is there; the message asks for the rest. */
export function StartList() {
  const [have, setHave] = useState<string[]>([]);
  const all = LAUNCH_CHECKLIST.map((c) => c.item);
  const need = all.filter((n) => !have.includes(n));
  return (
    <div className="rl sl9">
      <Choices many label="What you already have" value={have} onPick={(id) => setHave((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))} options={all.map((n, i) => { const I = ICONS[i]; return { id: n, name: n, icon: <I size={42} strokeWidth={2.2} aria-hidden="true" /> }; })} />
      <div className="rl-bar" aria-hidden="true">{all.map((n, i) => <i key={n} className={i < have.length ? "is-on" : undefined} />)}</div>
      <div className="rl-go">
        <p aria-live="polite">{need.length ? <><strong>{have.length} of {all.length} ready.</strong> We set up the other {need.length === 1 ? "one" : need.length} for you.</> : <><strong>All {all.length} ready.</strong> You can open. Ask us to check it once if you like.</>}</p>
        <WhatsAppCTA message={waStart(have, need)} context="start-list" label={need.length ? "Set up the rest" : "Check my setup"} />
      </div>
    </div>
  );
}
