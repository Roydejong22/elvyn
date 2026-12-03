/* ==== ELVYN — centrale instellingen ====
   Betalen gaat via Stripe Checkout (iDEAL, Bancontact en kaart/Apple Pay).
   Nodig als omgevingsvariabelen (.env.local of Vercel):
     STRIPE_SECRET_KEY  – geheime sleutel uit Stripe → Ontwikkelaars → API-sleutels (sk_live_… of sk_test_…)
     STRIPE_PRICE_ID    – optioneel; standaard de €37-prijs van "ClearReply - NarcismeDetox"
   Let op: een sk_test_-sleutel werkt niet met de live prijs-ID hieronder; maak dan een testprijs en zet STRIPE_PRICE_ID.
   Geen van-prijs tonen? Zet vanPrijs op "". */
export const ELVYN = {
  stripePriceId: process.env.STRIPE_PRICE_ID || "price_1Uhxg7GctzNW4UkS09INzjkG",
  /** Betaalmethoden in Stripe Checkout. Haal "card" weg als je alleen iDEAL en Bancontact wilt
      (dan verdwijnen ook creditcard en Apple Pay). */
  betaalmethoden: ["ideal", "bancontact", "card"] as const,
  prijs: "37",
  vanPrijs: "97",
  email: "info@clearreply.nl",
  siteUrl: "https://clearreply.nl",
};
