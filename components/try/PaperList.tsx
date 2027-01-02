"use client";

import { FileText } from "lucide-react";
import { useState } from "react";
import { Choices } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { waPapers } from "@/lib/wa";

/** The papers one filing needs. Tick what is there; the message says what is missing. */
export function PaperList({ filing, papers }: { filing: string; papers: string[] }) {
  const [have, setHave] = useState<string[]>([]);
  const need = papers.filter((p) => !have.includes(p));
  return (
    <div className="rl pl9">
      <Choices many label="Papers you have" value={have} onPick={(id) => setHave((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))} options={papers.map((p) => ({ id: p, name: p, icon: <FileText size={34} strokeWidth={2.2} aria-hidden="true" /> }))} />
      <div className="rl-bar" aria-hidden="true">{papers.map((p, i) => <i key={p} className={i < have.length ? "is-on" : undefined} />)}</div>
      <div className="rl-go">
        <p aria-live="polite">{need.length ? <><strong>{have.length} of {papers.length} ready.</strong> Missing one? Tell us and we&apos;ll say what works instead.</> : <><strong>All {papers.length} ready.</strong> We can start filing.</>}</p>
        <WhatsAppCTA message={waPapers(filing, have, need)} context="paper-list" label={`Start my ${filing}`} />
      </div>
    </div>
  );
}
