/* ==== ELVYN — centrale instellingen ====
   1. Maak in Stripe een Product "De Elvyn Methode" van €37 (incl. btw).
   2. Maak een Payment Link, zet bij "Na betaling" de redirect naar:
      https://elvynmethode.nl/bedankt.html
   3. Plak de Payment Link hieronder. Klaar. */
window.ELVYN = {
  ...window.ELVYN,
  stripePaymentLink: "https://buy.stripe.com/JOUW_LINK_HIER",
  prijs: "37",
  vanPrijs: "97",
  email: "info@elvynmethode.nl"
};
