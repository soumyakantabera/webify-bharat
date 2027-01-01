import localFont from "next/font/local";

/**
 * Sora, for everything (SIL OFL 1.1; the licence sits beside the files).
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

export const fontVariables = [sora, soraRupee].map((f) => f.variable).join(" ");
