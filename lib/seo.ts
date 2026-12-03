import { ELVYN } from "@/lib/config";

export const SITE = {
  naam: "ClearReply.nl",
  product: "Wat Stuur Ik Terug? – ClearReply",
  auteur: "Roy de Jong",
  url: ELVYN.siteUrl,
  afbeelding: `${ELVYN.siteUrl}/mockup.webp`,
};

export const abs = (pad: string) => `${SITE.url}${pad}`;

export const organisatie = {
  "@type": "Organization",
  "@id": abs("/#organisatie"),
  name: "ClearReply",
  url: SITE.url,
  logo: abs("/logo.svg"),
  email: ELVYN.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Ritzemastraat 11 B",
    postalCode: "9965 TD",
    addressLocality: "Leens",
    addressCountry: "NL",
  },
};

export const product = {
  "@type": "Product",
  "@id": abs("/#product"),
  name: SITE.product,
  image: SITE.afbeelding,
  description:
    "150+ kant-en-klare berichten voor moeders met een narcistische (ex-)partner. Kalm, zakelijk en kindgericht antwoorden, ontwikkeld met drie echtscheidingsadvocaten.",
  brand: { "@id": abs("/#organisatie") },
  offers: {
    "@type": "Offer",
    price: `${ELVYN.prijs}.00`,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: abs("/"),
    seller: { "@id": abs("/#organisatie") },
  },
};

export function kruimelpad(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([naam, pad], i) => ({ "@type": "ListItem", position: i + 1, name: naam, item: abs(pad) })),
  };
}
