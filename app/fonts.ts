import localFont from "next/font/local";

/**
 * Archivo (headings) and IBM Plex Sans (text), both SIL OFL — licences sit beside the files.
 * The Latin subsets have no ₹, so each family has a tiny companion file with only that glyph.
 */
export const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  display: "swap",
  weight: "100 900",
  preload: true,
  adjustFontFallback: "Arial",
});

export const archivoRupee = localFont({
  src: "./fonts/archivo-rupee.woff2",
  variable: "--font-archivo-rupee",
  display: "swap",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const plex = localFont({
  src: [
    { path: "./fonts/plex-400.woff2", weight: "400" },
    { path: "./fonts/plex-500.woff2", weight: "500" },
    { path: "./fonts/plex-600.woff2", weight: "600" },
  ],
  variable: "--font-plex",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const plexRupee = localFont({
  src: [
    { path: "./fonts/plex-400-rupee.woff2", weight: "400" },
    { path: "./fonts/plex-500-rupee.woff2", weight: "500" },
    { path: "./fonts/plex-600-rupee.woff2", weight: "600" },
  ],
  variable: "--font-plex-rupee",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const jetbrains = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  display: "optional",
  weight: "400 700",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = [archivo, archivoRupee, plex, plexRupee, jetbrains].map((f) => f.variable).join(" ");
