import Link from "next/link";
import { Icon } from "@/components/Icon";

/** Links as deep coloured tiles: a big plain icon, a name, one line, and a price when there is one. Neighbours never share a colour. */
export type Tile = { href: string; icon: string; name: string; text: string; hue: string; price?: string };
export function LinkTiles({ items }: { items: Tile[] }) {
  return <ul className={`ln is-${items.length}`}>{items.map((t) => <li key={t.name}><Link href={t.href} className={`hue-${t.hue}`}><Icon name={t.icon} size={54} /><strong>{t.name}</strong><span>{t.text}</span>{t.price ? <b>{t.price}</b> : null}</Link></li>)}</ul>;
}
