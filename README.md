# ClearReply — website + funnel (Next.js)

## Starten
```
npm install
npm run dev      # http://localhost:3000
npm run build    # productie-build
npm run start    # productie-server
```

## Pagina's (funnel)
1. `/` – landingspage (`app/page.tsx`): hook → probleem → oplossing → inhoud → autoriteit → reviews → aanbod → FAQ → CTA
2. `/checkout` – gegevens + verplichte vinkjes (AV + afstand herroepingsrecht) → Stripe (`app/checkout/`)
3. `/bedankt` – na betaling (Stripe stuurt hierheen terug) (`app/bedankt/`)
4. `/algemene-voorwaarden` en `/privacy`

Oude adressen (`/checkout.html`, `/bedankt.html`, …) worden automatisch doorgestuurd (zie `next.config.ts`).

Header en footer staan in `components/Nav.tsx` en `components/Footer.tsx`, de stijl in `app/globals.css`.

## Instellingen
Prijs, van-prijs, e-mailadres, de Stripe-prijs-ID en de betaalmethoden staan in `lib/config.ts`.
Geen van-prijs tonen? Zet `vanPrijs: ""`.

## Stripe (iDEAL, Bancontact, kaart/Apple Pay)
Het afrekenen gaat via **Stripe Checkout**: `/checkout` maakt op de server een betaalsessie aan
(`app/checkout/actions.ts`) en stuurt de klant naar Stripe. Daar kiest de klant iDEAL, Bancontact of kaart.
Na betaling komt de klant terug op `/bedankt?session_id=…`, en die pagina controleert bij Stripe of er echt betaald is.

1. Kopieer `.env.example` naar `.env.local` en zet `STRIPE_SECRET_KEY` (Stripe → Ontwikkelaars → API-sleutels).
   Zet dezelfde variabele in Vercel → Project → Settings → Environment Variables.
2. Standaard wordt de €37-prijs van het product "ClearReply - NarcismeDetox" gebruikt. Een andere prijs? Zet `STRIPE_PRICE_ID`.
3. Testen: gebruik een `sk_test_…`-sleutel met een testprijs (`STRIPE_PRICE_ID`). In testmodus kun je iDEAL en Bancontact
   op de Stripe-pagina laten slagen of mislukken.
4. Levering van de download: zet het PDF-bestand achter de bevestigingsmail (Stripe → Instellingen → E-mails klant,
   of een tool als Zapier/Make bij de gebeurtenis "checkout.session.completed"). Er wordt automatisch een factuur gemaakt.

Alleen iDEAL en Bancontact, zonder kaart? Haal `"card"` weg uit `betaalmethoden` in `lib/config.ts`.

## Online zetten
Importeer de map/repository in Vercel (herkent Next.js automatisch) en koppel het domein clearreply.nl.

## Nog zelf invullen
- `public/logo.svg` en `public/logo-wit.svg` → vervang door je echte logo (zelfde bestandsnaam).
- Reviews met "Voorbeeldreview" → vervang door **echte** reviews (verzonnen reviews zijn misleidend en verboden).
- E-mailadres in `lib/config.ts` (nu `info@clearreply.nl`).
- Laat de AV en privacyverklaring even nalezen door één van je advocaten.

## Design
Ontwerp gepolijst met de skill **unslop** van Damir Sokolovsky ([@heydamir](https://x.com/heydamir), CC BY 4.0), staat in `.claude/skills/unslop`.
Iconen: lucide (ISC), via `<Icon name="..." />` (`components/Icon.tsx`), paden in `lib/icons.json`.
Lettertypen (Fraunces, Instrument Sans) worden via `next/font` zelf gehost.

De oude statische versie staat in `_oud-statisch/` en kan weg zodra je tevreden bent.
