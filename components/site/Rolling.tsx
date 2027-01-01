"use client";

import NumberFlow from "@number-flow/react";

/** A figure whose digits roll to the new value. Uses Indian grouping; stays still when motion is reduced. */
export function Rolling({ value, money }: { value: number; money?: boolean }) {
  return <NumberFlow value={value} locales="en-IN" format={money ? { style: "currency", currency: "INR", maximumFractionDigits: 0 } : undefined} willChange />;
}
