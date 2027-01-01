/** Short name of a filing in a tile. */
export function FilingMark({ mark }: { slug: string; mark: string; size?: number }) {
  return <span className="fm" aria-hidden="true">{mark}</span>;
}
