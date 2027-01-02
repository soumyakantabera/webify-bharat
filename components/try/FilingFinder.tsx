"use client";

import { Globe2, IndianRupee, PackageCheck, Ship, Store } from "lucide-react";
import { useState } from "react";
import { Choices } from "@/components/form";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { registrations } from "@/lib/registrations";
import { waFilings } from "@/lib/wa";

const big = { size: 42, strokeWidth: 2.2, "aria-hidden": true } as const;
const DO = [
  { id: "gst", name: "I have to charge GST, or a buyer asks for my GSTIN", say: "I need to charge GST.", icon: <IndianRupee {...big} /> },
  { id: "udyam", name: "I want my business on record as an MSME", say: "I want an MSME record.", icon: <Store {...big} /> },
  { id: "iec", name: "I buy from or sell to other countries", say: "I import or export.", icon: <Ship {...big} /> },
  { id: "uk-vat", name: "People in the UK buy on my own website", say: "UK customers buy on my own site.", icon: <Globe2 {...big} /> },
  { id: "eu-vat", name: "People in the EU buy on my own website", say: "EU customers buy on my own site.", icon: <PackageCheck {...big} /> },
];
const num = (s: string) => Number(s.replace(/[^\d]/g, ""));
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Tick what the business does; see which filings fit and what each one costs. */
export function FilingFinder() {
  const [on, setOn] = useState<string[]>(["gst", "iec"]);
  const list = registrations.filter((r) => on.includes(r.slug));
  const fixed = list.filter((r) => r.ourFee.startsWith("₹"));
  const ours = fixed.reduce((t, r) => t + num(r.ourFee), 0), gov = fixed.reduce((t, r) => t + num(r.govFee), 0);
  return (
    <div className="es ff">
      <Choices many label="What your business does" value={on} onPick={(id) => setOn((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))} options={DO} />
      <div className="es-out" aria-live="polite">
        {list.length ? (
          <>
            <h3>{list.length === 1 ? "One filing fits" : `${list.length} filings fit`}</h3>
            <ul className="es-lines ff-list">{list.map((r) => <li key={r.slug}><span>{r.name}</span><b>{r.ourFee}</b></li>)}</ul>
            {fixed.length ? <dl><div><dt>Our fee</dt><dd>{inr(ours)}</dd></div><div><dt>Government fee</dt><dd>{inr(gov)}</dd></div></dl> : null}
            {fixed.length < list.length ? <p>Overseas filings are quoted after a short chat, before you pay.</p> : null}
            <WhatsAppCTA message={waFilings(DO.filter((d) => on.includes(d.id)).map((d) => d.say), list.map((r) => r.short))} context="filing-finder" label="Check this with me" />
            <p>A first guess. We confirm what the law asks of your business before we file anything.</p>
          </>
        ) : (
          <><h3>Nothing ticked yet</h3><p>Tick what your business does and the filings appear here with their fees.</p></>
        )}
      </div>
    </div>
  );
}
