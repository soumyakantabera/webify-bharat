import type { ReactNode } from "react";
import QRCode from "qrcode";
import { ToolBand } from "@/components/site/ToolBand";
import Footer, { type CtaBand } from "./Footer";
import Header from "./Header";
import Motion from "./Motion";
import { OrgJsonLd } from "./JsonLd";
import { WaEnhancer } from "./WaEnhancer";
import { GlossFloat } from "./GlossFloat";
import { WA_DEFAULT } from "@/lib/wa";

let qrCache: string | undefined;

/** Static QR code for the WhatsApp popover, generated at build time (content-plan §4.1). */
async function waQr() {
  qrCache ??= await QRCode.toString(WA_DEFAULT, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#0E1628", light: "#ffffff" },
  });
  return qrCache;
}

export default async function Layout({ children, cta, tools = true }: { children: ReactNode; cta?: CtaBand; tools?: boolean }) {
  const qrSvg = await waQr();
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <OrgJsonLd />
      <Motion />
      <Header />
      <main id="main-content">
        {children}
        {tools ? <ToolBand /> : null}
      </main>
      <Footer cta={cta} />
      <WaEnhancer qrSvg={qrSvg} href={WA_DEFAULT} />
      <GlossFloat />
    </>
  );
}
