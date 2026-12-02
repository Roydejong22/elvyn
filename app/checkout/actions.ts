"use server";

import { headers } from "next/headers";
import { ELVYN } from "@/lib/config";
import { getStripe } from "@/lib/stripe";

export type CheckoutResult = { url: string } | { error: string };

/** Maakt een Stripe Checkout-sessie (iDEAL, Bancontact, kaart) en geeft de betaal-URL terug. */
export async function startCheckout(input: {
  naam: string;
  email: string;
  av: boolean;
  herroep: boolean;
}): Promise<CheckoutResult> {
  const naam = String(input.naam ?? "").trim().slice(0, 100);
  const email = String(input.email ?? "").trim().slice(0, 200);
  if (!naam || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Vul je voornaam en een geldig e-mailadres in." };
  if (input.av !== true || input.herroep !== true) return { error: "Vink beide vakjes aan om verder te gaan." };

  // In productie altijd naar het echte domein terug; lokaal naar de dev-server.
  let base = ELVYN.siteUrl;
  if (process.env.NODE_ENV !== "production") {
    const h = await headers();
    const host = h.get("host");
    if (host) base = `${h.get("x-forwarded-proto") ?? "http"}://${host}`;
  }

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: ELVYN.stripePriceId, quantity: 1 }],
      // Filter op de methoden die in het Stripe Dashboard aan staan (iDEAL en Bancontact staan aan).
      allowed_payment_method_types: [...ELVYN.betaalmethoden],
      customer_email: email,
      locale: "nl",
      invoice_creation: { enabled: true },
      metadata: {
        naam,
        akkoord_av_privacy: "ja",
        afstand_herroepingsrecht: "ja",
        akkoord_op: new Date().toISOString(),
      },
      success_url: `${base}/bedankt?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/checkout`,
    });
    if (!session.url) return { error: "Kon de betaalpagina niet openen. Probeer het opnieuw." };
    return { url: session.url };
  } catch (e) {
    console.error("Stripe Checkout-sessie mislukt:", e);
    return { error: "Er ging iets mis bij het starten van de betaling. Probeer het opnieuw of mail ons." };
  }
}
