"use client";
import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

/** Slides one list sideways without a break, like a share market ticker. Stops on hover, focus and the button. */
export function Ticker({ children, label }: { children: ReactNode; label: string }) {
  const [paused, setPaused] = useState(false);
  const I = paused ? Play : Pause;
  return (
    <div className={`tk${paused ? " is-paused" : ""}`}>
      <div className="tk-view">
        <div className="tk-run"><ul>{children}</ul><ul aria-hidden="true">{children}</ul></div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={`${paused ? "Play" : "Pause"} ${label}`}><I size={20} aria-hidden="true" /></button>
    </div>
  );
}
