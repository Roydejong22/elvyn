import type { NextConfig } from "next";

// Oude .html-adressen blijven werken (bijv. een Stripe-redirect naar /bedankt.html).
const oud = ["checkout", "bedankt", "algemene-voorwaarden", "privacy"];

const nextConfig: NextConfig = {
  // Alleen voor `npm run dev`: laat de site ook werken via http://127.0.0.1:3000 (niet alleen localhost).
  // Zonder dit blokkeert Next.js de dev-bestanden en reageert bijv. het checkoutformulier niet.
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...oud.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
  },
};

export default nextConfig;
