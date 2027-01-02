import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site-url";
import "./base.css";
import "./proto.css";
import "./site.css";
import { fontVariables } from "./fonts";

export const viewport: Viewport = {
  themeColor: "#0E1628",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Webify Bharat | Custom software & marketing for Indian MSMEs",
    template: "%s",
  },
  description:
    "Own your customers instead of renting them: one custom system for your website, orders, payments, WhatsApp and marketing — simple for your staff, and run for you every month.",
  // Icons come from app/favicon.ico, app/icon.svg and app/apple-icon.png (content-plan §17.3 #2).
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
      </body>
    </html>
  );
}
