import localFont from "next/font/local";

/**
 * Stack Sans Notch for headings. It has its own ₹. Made from the Google Fonts
 * file with pyftsubset, Latin only, weights 200 to 700.
 */
export const notch = localFont({
  src: "./fonts/stack-sans-notch.woff2",
  variable: "--font-notch",
  display: "swap",
  weight: "200 700",
  preload: true,
  adjustFontFallback: "Arial",
});

/**
 * Sora for text, tables, buttons and charts. Both fonts are SIL OFL 1.1; the licences sit beside the files.
 * Sora has no ₹, so a one-glyph companion drawn to match it comes first in the
 * family list: scripts/brand/build_rupee.py.
 */
export const sora = localFont({
  src: "./fonts/sora.woff2",
  variable: "--font-sora",
  display: "swap",
  weight: "100 800",
  preload: true,
  adjustFontFallback: "Arial",
});

export const soraRupee = localFont({
  src: "./fonts/sora-rupee.woff2",
  variable: "--font-sora-rupee",
  display: "swap",
  weight: "300 800",
  preload: true,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const fontVariables = [notch, sora, soraRupee].map((f) => f.variable).join(" ");
