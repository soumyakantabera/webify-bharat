import { useId, type ReactNode } from "react";
import { GLOSSARY } from "@/lib/brand";

/**
 * Clarity components (content-plan §2.0): plain-words glossary chips,
 * "we are / we're not" strip, and pillar chips.
 */

const GLOSS: Record<string, string> = Object.fromEntries(GLOSSARY.map((g) => [g.term.toLowerCase(), g.plain]));
GLOSS["sem"] = GLOSS["sem / ads"];
GLOSS["ads"] = GLOSS["sem / ads"];

/** A technical term with its plain-words meaning on hover, focus or tap (§2.0.7). */
export function GlossaryChip({ term, children }: { term: string; children?: ReactNode }) {
  const id = `g${useId().replace(/:/g, "")}`;
  const plain = GLOSS[term.toLowerCase()];
  if (!plain) return <>{children ?? term}</>;
  return (
    <span className="gloss" tabIndex={0} aria-describedby={id}>
      {children ?? term}
      <span className="gloss-tip" role="tooltip" id={id}>
        <strong>{term}:</strong> {plain}
      </span>
    </span>
  );
}
