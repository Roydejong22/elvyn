import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { ELVYN } from "@/lib/config";
import "./globals.css";

// Zelf gehost door next/font: bezoekers maken geen verbinding met Google.
const serif = Fraunces({ subsets: ["latin"], weight: "500", variable: "--font-serif", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(ELVYN.siteUrl),
  title: { default: "ClearReply", template: "%s | ClearReply.nl" },
  icons: { icon: "/favicon.svg" },
  openGraph: { siteName: "ClearReply.nl", locale: "nl_NL", type: "website" },
  twitter: { card: "summary_large_image" },
};

// viewportFit "cover" maakt env(safe-area-inset-*) beschikbaar (notch, home-indicator).
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
