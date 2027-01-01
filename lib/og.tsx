import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { BlogCategorySlug } from "@/lib/blog-categories";

/** One share image for every route: 1200×630, logo and page title on a deep colour. Rendered at build time. */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export const OG_ACCENTS = {
  rani: "#1F45C9",
  marigold: "#0F1C3F",
  mehendi: "#1B6B52",
  peacock: "#1B6B52",
  indigo: "#0F1C3F",
  haldi: "#0E1628",
} as const;
export type OgAccent = keyof typeof OG_ACCENTS;

const root = process.cwd();
let assets: Promise<{ display: Buffer; text: Buffer; logo: string }> | undefined;

function loadAssets() {
  assets ??= (async () => {
    const [display, text, mark] = await Promise.all([
      readFile(join(root, "assets/og/archivo-600.ttf")),
      readFile(join(root, "assets/og/plex-500.ttf")),
      readFile(join(root, "public/brand/logo/webify-bharat-mono-white.svg"), "utf8"),
    ]);
    return { display, text, logo: `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}` };
  })();
  return assets;
}

export type OgInput = { title: string; kicker?: string; accent?: OgAccent; blogPost?: BlogCategorySlug };

/** The bundled subsets have no ₹ glyph, so write it out. */
const safe = (t: string) => t.replace(/₹\s?/g, "Rs ");

export async function ogImage({ title: rawTitle, kicker, accent = "rani" }: OgInput) {
  const title = safe(rawTitle);
  const a = await loadAssets();
  const size = title.length > 70 ? 62 : title.length > 44 ? 74 : 86;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: OG_ACCENTS[accent], color: "#fff", fontFamily: "Plex", padding: "64px 72px" }}>
        <img src={a.logo} height={54} width={393} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {kicker ? <div style={{ display: "flex", fontSize: 30, color: "#E2B04A", marginBottom: 18 }}>{safe(kicker)}</div> : null}
          <div style={{ display: "flex", fontFamily: "Archivo", fontSize: size, lineHeight: 1.06, letterSpacing: -2 }}>{title}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Archivo", data: a.display, weight: 600, style: "normal" },
        { name: "Plex", data: a.text, weight: 500, style: "normal" },
      ],
    },
  );
}
