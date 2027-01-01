import { ArrowRight, Check, Compass, Hammer } from "lucide-react";
import Link from "next/link";

/** The two halves of the work. Every line is something the strategy, integrations or process pages already promise. */
const HALVES = [
  {
    name: "Consulting", hue: "indigo", icon: Compass, title: "We work out what you need",
    does: ["Your goals, current tools and gaps, looked at together", "An honest answer on whether to build, buy or join up what you have", "A written plan with the price, before any work starts"],
    href: "/strategy", go: "See how we advise",
  },
  {
    name: "Implementation", hue: "teal", icon: Hammer, title: "We put it to work, smoothly",
    does: ["Built or customised around how your business runs", "Your data brought in from Excel or Tally", "Your team trained, and the system run and improved every month"],
    href: "/how-we-work", go: "See how we build",
  },
] as const;

export function Advise() {
  return (
    <div className="ad">
      {HALVES.map((x) => (
        <article key={x.name} className={`hue-${x.hue}`}>
          <x.icon size={44} strokeWidth={1.4} aria-hidden="true" />
          <h3>{x.name}<span>{x.title}</span></h3>
          <ul>{x.does.map((d) => <li key={d}><Check size={18} strokeWidth={2.4} aria-hidden="true" />{d}</li>)}</ul>
          <Link href={x.href} className="hue-btn">{x.go}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></Link>
        </article>
      ))}
    </div>
  );
}
