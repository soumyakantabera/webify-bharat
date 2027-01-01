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
/** The light behind each accent: blue, green or ochre, as on the site's night ground. */
const OG_GLOWS: Record<OgAccent, string> = { rani: "#2F5BEC", marigold: "#2F5BEC", mehendi: "#1F7A5E", peacock: "#1F7A5E", indigo: "#3E5BB8", haldi: "#3E5BB8" };
export type OgAccent = keyof typeof OG_ACCENTS;

const root = process.cwd();
let assets: Promise<{ display: Buffer; text: Buffer; logo: string }> | undefined;

function loadAssets() {
  assets ??= (async () => {
    const [display, text, mark] = await Promise.all([
      readFile(join(root, "assets/og/stack-sans-notch-600.ttf")),
      readFile(join(root, "assets/og/sora-400.ttf")),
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
  const glow = OG_GLOWS[accent];
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 76;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#0B1632", backgroundImage: `radial-gradient(circle at 88% 4%, ${glow} 0%, rgba(11, 22, 50, 0) 58%), radial-gradient(circle at 4% 104%, ${glow} 0%, rgba(11, 22, 50, 0) 46%)`, color: "#fff", fontFamily: "Sora", padding: "64px 72px" }}>
        <img src={a.logo} height={54} width={413} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {kicker ? <div style={{ display: "flex", fontSize: 30, color: "#F0B94A", marginBottom: 18 }}>{safe(kicker)}</div> : null}
          <div style={{ display: "flex", fontWeight: 600, fontSize: size, lineHeight: 1.12, letterSpacing: -2 }}>{title}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Sora", data: a.display, weight: 600, style: "normal" },
        { name: "Sora", data: a.text, weight: 400, style: "normal" },
      ],
    },
  );
}
