import type { ReactNode } from "react";

/**
 * The sample businesses' own logos. Each one shows what the business does: thick round lines, one plain colour
 * (white on dark, navy on light), no box behind it. Drawn on a 48 grid; the line is 3.6.
 */
const MARKS: Record<string, ReactNode> = {
  // a plate between a fork and a knife
  "Annapurna Rasoi": <><circle cx="24" cy="24" r="10.5" /><circle cx="24" cy="24" r="3.6" /><path d="M6 9v7.5a4 4 0 0 0 8 0V9M10 9v30M42 39V9c-4 2-6 7-6 12.500h6" /></>,
  // a shopping basket
  "Sharma Kirana": <path d="M5 20h38l-4.500 20h-29zM13 20 20 7M35 20 28 7M18 27.500v6M24 27.500v6M30 27.500v6" />,
  // a tooth with a small sunrise above it
  "Sunrise Dental": <path d="M24 19.500c-4-3-12.500-3-13.500 4.500-.7 5 2.500 7.500 3.300 12 .6 3.500 1 7 3.400 7 3.800 0 2.800-10 6.800-10s3 10 6.800 10c2.400 0 2.800-3.500 3.400-7 .8-4.500 4-7 3.300-12-1-7.500-9.500-7.500-13.500-4.500zM24 4v6M11.500 7.500l3.200 4.500M36.500 7.500 33.300 12" />,
  // an open book with a rising path of light
  "Bright Path Classes": <path d="M24 20c-5-4-11-5-19-5v24c8 0 14 1 19 5 5-4 11-5 19-5V15c-8 0-14 1-19 5zM24 20v24M24 4v6M12 6l3 4.500M36 6l-3 4.500" />,
  // a valve: hand wheel, stem and pipe
  "Gupta Traders": <path d="M12 7h24M24 7v13M5 27v16M43 27v16M5 35h8M35 35h8M13 35a11 11 0 1 0 22 0 11 11 0 0 0-22 0zM24 20v4M19 35h10" />,
  // threads over and under each other
  "Neel Handlooms": <path d="M15 5v5M15 19v10M15 38v5M33 5v5M33 19v10M33 38v5M24 5v14M24 29v14M5 15h14M29 15h14M5 33h14M29 33h14M5 24h5M19 24h10M38 24h5" />,
  // a bed under a roof
  "Deodar House": <path d="M4 20 24 5l20 15M9 43V25M9 37h30M39 43v-8a5 5 0 0 0-5-5H9M15 30v-4h8v4" />,
  // two blocks of flats with a shared court
  "Banyan Court Homes": <path d="M7 43V12L23 5v38M23 19h18v24M3 43h42M12.500 18.500h5M12.500 26.500h5M12.500 34.500h5M29 27h6M32 43v-8" />,
};

export function ShopMark({ name, size = 44 }: { name: string; size?: number }) {
  const mark = MARKS[name];
  return mark ? <svg className="shop-mark" width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{mark}</svg> : null;
}
