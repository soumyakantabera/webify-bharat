"use client";

import { useState } from "react";
import { LocalView } from "./Find";
import { Pick } from "./ui";

const KINDS = [["healthcare", "Dentist"], ["education", "Coaching"], ["hotel", "Hotel"], ["retail", "Kirana store"], ["restaurant", "Restaurant"]] as const;

/** The same map for five kinds of business. */
export function CitySearch() {
  const [kind, setKind] = useState<(typeof KINDS)[number][0]>("healthcare");
  return (
    <div className="cs">
      <Pick label="Kind of business" options={KINDS} value={kind} onChange={setKind} />
      <LocalView key={kind} trade={kind} />
    </div>
  );
}
