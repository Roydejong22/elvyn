import Stripe from "stripe";

/* Alleen op de server gebruiken (server actions, route handlers, server components).
   STRIPE_SECRET_KEY mag nooit in client-code of in een NEXT_PUBLIC_-variabele terechtkomen. */
let client: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY ontbreekt (zet hem in .env.local of in Vercel).");
  client ??= new Stripe(key);
  return client;
}
