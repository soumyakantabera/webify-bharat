import Link from "next/link";
import { asset } from "@/lib/asset";
import { Ticker } from "@/components/site/Ticker";
import { CONNECTED, getLogo } from "@/lib/logos";

/** The tools we connect, in their own colours and at one height. One moving band, the same on every page. */
export function ToolBand() {
  return (
    <section className="tb" aria-labelledby="tb-title">
      <div className="nx-wrap">
        <div className="tb-head"><h2 id="tb-title">Works with the tools you already use</h2><Link href="/integrations">See how we connect them</Link></div>
        <Ticker label="moving logos">
          {CONNECTED.map(([id, label]) => {
            const l = getLogo(id)!;
            return (
              <li key={id}>
                <img src={asset(l.file!)} alt={l.wordmark ? l.name : ""} className={l.wordmark ? "is-word" : undefined} width={l.wordmark ? 110 : 30} height={30} decoding="async" />
                {l.wordmark ? null : <span>{label ?? l.name}</span>}
              </li>
            );
          })}
        </Ticker>
      </div>
    </section>
  );
}
