"use client";

import { FileText, Images, Landmark, ListChecks, PenTool } from "lucide-react";
import { useState } from "react";
import { Choices } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { NEEDS_FROM_YOU } from "@/lib/process";
import { waReady } from "@/lib/wa";

const ICONS = [PenTool, Images, ListChecks, FileText, Landmark];

/** Tick what you have; the message asks for help with the rest. */
export function ReadyList() {
  const [have, setHave] = useState<string[]>([]);
  const need = NEEDS_FROM_YOU.filter((n) => !have.includes(n));
  return (
    <div className="rl">
      <Choices many label="What you have ready" value={have} onPick={(id) => setHave((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))} options={NEEDS_FROM_YOU.map((n, i) => { const I = ICONS[i]; return { id: n, name: n, icon: <I size={42} strokeWidth={2.2} aria-hidden="true" /> }; })} />
      <div className="rl-go">
        <p aria-live="polite">{need.length ? <><strong>{have.length} of {NEEDS_FROM_YOU.length} ready.</strong> We help you get the other {need.length === 1 ? "one" : need.length}.</> : <><strong>All {NEEDS_FROM_YOU.length} ready.</strong> We can start as soon as you approve the scope.</>}</p>
        <WhatsAppCTA message={waReady(have, need)} context="ready-list" label={need.length ? "Start with what I have" : "I'm ready to start"} />
      </div>
    </div>
  );
}
