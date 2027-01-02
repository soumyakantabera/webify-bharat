"use client";

import { useState } from "react";
import { Pick, Try } from "./ui";
import { View } from "./View";

/** What a written roadmap looks like: what to do in which month, and why it comes there. Sample plans. */
type Job = [name: string, from: number, months: number, phase: 0 | 1 | 2, why: string];
const PLANS: Record<string, { name: string; jobs: Job[] }> = {
  start: { name: "Just starting", jobs: [
    ["GST, Udyam and bank account", 1, 1, 0, "Nothing else can be in your name until these are done."],
    ["Website and Google profile", 1, 2, 0, "People look you up before they come, so this goes live first."],
    ["Payments and invoices", 2, 1, 0, "Money lands in the business account from the first sale."],
    ["Orders on WhatsApp", 3, 2, 1, "Worth doing once orders arrive every day."],
    ["Search and maps", 4, 3, 2, "Takes months to show, so it starts as soon as the site is steady."],
  ] },
  running: { name: "Already running", jobs: [
    ["Move payments off a personal QR", 1, 1, 0, "The quickest fix, and GST week gets easier at once."],
    ["One customer and order list", 1, 2, 0, "Everything after this reads from the same list."],
    ["Invoices into Tally", 3, 1, 1, "Keep Tally. Only the typing goes away."],
    ["Reminders and follow-ups", 3, 2, 1, "Needs the customer list, so it comes after it."],
    ["Offers to regulars", 5, 2, 2, "You now know who your regulars are."],
  ] },
  branch: { name: "Opening a second branch", jobs: [
    ["Write down how the first one runs", 1, 1, 0, "The second branch copies this. Mistakes get copied too."],
    ["Stock and orders per branch", 1, 2, 0, "Two branches on one list get mixed up."],
    ["Staff logins and roles", 2, 2, 1, "Each branch sees its own work. You see both."],
    ["Map listing for the new address", 3, 1, 1, "Ready before the doors open."],
    ["One screen for the owner", 4, 2, 2, "Both branches side by side, in the same numbers."],
  ] },
  abroad: { name: "Selling abroad", jobs: [
    ["IEC and bank papers", 1, 1, 0, "No shipment leaves without the code."],
    ["Catalogue in the buyer's currency", 1, 2, 0, "Buyers ask for this before they ask for anything else."],
    ["Card payments from abroad", 2, 2, 1, "For a first order, a card is easier for the buyer than a bank transfer."],
    ["Order papers in one list", 4, 1, 1, "Invoice, packing list and airway bill against each order."],
    ["Search and ads in one market", 5, 2, 2, "One country first. The next one after it pays for itself."],
  ] },
};
const PHASE = [["First", "steel"], ["Next", "indigo"], ["Later", "teal"]] as const;

export function RoadmapView() {
  const [who, setWho] = useState("running");
  const [at, setAt] = useState(0);
  const plan = PLANS[who];
  const job = plan.jobs[at];
  return (
    <View title={`Six-month plan: ${plan.name.toLowerCase()}`} note="Sample plan">
      <Try>Choose a situation, then tap a line to see why it sits there.</Try>
      <Pick label="Situation" options={Object.entries(PLANS).map(([k, v]) => [k, v.name] as const)} value={who} onChange={(v) => { setWho(v); setAt(0); }} />
      <div className="rm">
        <p className="rm-months" aria-hidden="true"><span />{[1, 2, 3, 4, 5, 6].map((m) => <b key={m}>{m}</b>)}</p>
        <ol>
          {plan.jobs.map(([name, from, months, phase], i) => (
            <li key={name}>
              <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} aria-label={`${name}. ${PHASE[phase][0]}, month ${from}${months > 1 ? ` to ${from + months - 1}` : ""}`}>
                <span>{name}</span>
                <i className={`hue-${PHASE[phase][1]}`} style={{ ["--from" as string]: from, ["--for" as string]: months }}>{PHASE[phase][0]}</i>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="ty-said" aria-live="polite"><strong>{job[0]}.</strong> {job[4]}</p>
      <p className="v-note">Months along the top. Yours also carries a budget range for each phase.</p>
    </View>
  );
}
