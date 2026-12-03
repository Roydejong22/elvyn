# SEO-plan ElvynMethode.nl

Opgesteld op 2 december 2026. Product: *Wat Stuur Ik Terug? – De Elvyn Methode* (€37, digitale bundel met 150+ berichten).
Doelgroep: moeders met een narcistische of conflictueuze ex-partner, Nederland en Vlaanderen.

---

## 1. Audit: hoe de site ervoor stond

| Onderdeel | Bevinding | Status |
|---|---|---|
| Sitemap | Ontbrak | ✅ `/sitemap.xml` (24 URL's) |
| robots.txt | Ontbrak | ✅ `/robots.txt`, verwijst naar de sitemap |
| Canonical-URL's | Ontbraken op alle pagina's | ✅ Op home, blog, artikelen en juridische pagina's |
| Titel homepage | 68 tekens, werd afgekapt, zonder het zoekwoord "narcistische ex" | ✅ "Wat stuur ik terug? 150+ berichten voor je narcistische ex" (58) |
| Meta descriptions | Ontbraken op de juridische pagina's | ✅ Toegevoegd, alle artikelen 140–160 tekens |
| Gestructureerde data | Geen | ✅ Organization, WebSite, Product + Offer, FAQPage, Blog, BlogPosting, BreadcrumbList |
| Titelsjabloon | Elke pagina had een eigen variant | ✅ `%s \| ElvynMethode.nl` |
| Content | Eén verkooppagina, niets om op te ranken buiten de merknaam | ✅ Blog met 20 artikelen in 4 clusters |
| Interne links | Alleen ankers op de homepage | ✅ Elk artikel linkt naar 2–5 andere artikelen en naar het product |
| Footer | Geen link naar content | ✅ Link "Blog" toegevoegd |
| Checkout / bedankt | `noindex` | ✅ Goed zo, blijft zo |
| Taal | `lang="nl"` | ✅ Goed |
| Koppen | Eén H1 per pagina | ✅ Goed, ook op alle artikelen gecontroleerd |
| Afbeeldingen | WebP, alt-teksten, breedte en hoogte opgegeven | ✅ Goed |
| Lettertypen | Zelf gehost via next/font | ✅ Goed voor snelheid en privacy |
| Rendering | Alle content-pagina's statisch vooraf gegenereerd | ✅ Snel, en volledig leesbaar voor Google |

### Nog open (handmatig)

1. **Open Graph-afbeelding.** Nu wordt `mockup.webp` (1223×1286) gebruikt. Bij delen op WhatsApp en Facebook is 1200×630 de standaard. Laat een liggende afbeelding maken, dan zet ik hem erin (`app/opengraph-image.png`).
2. **Mockup-afbeelding.** Op de mockup staat nog de oude CTA-tekst. Laat hem bijwerken.
3. **Reviews.** Er is nu één echte review (Annet B.). Verzamel meer echte reviews. Pas bij meerdere echte reviews kun je `aggregateRating` aan de productgegevens toevoegen. Verzin er nooit een: Google bestraft dat, en het is misleidend.
4. **Auteurspagina.** Een korte pagina "Over Roy de Jong en de advocaten" maakt de artikelen geloofwaardiger (E-E-A-T). Vermeld de advocaten alleen met hun toestemming.

---

## 2. Zoekwoorden en clusters

De zoekwoorden hieronder zijn gekozen op zoekintentie en relevantie. **Zoekvolumes zijn niet geschat.** Controleer ze in Google Search Console (na een paar weken data), Google Keyword Planner of een tool als Ahrefs of Semrush, en stuur bij op basis van wat echt vertoningen krijgt.

| Cluster | Pijlerartikel (hoofdzoekwoord) | Ondersteunende artikelen |
|---|---|---|
| **Communicatie** | communiceren met narcistische ex | grey rock methode · biff methode · reageren op verwijten ex · ex dreigt met advocaat · gaslighting ex herkennen |
| **Co-ouderschap** | co-ouderschap narcist | parallel ouderschap · ouderschapsplan narcist · overdracht kinderen ex · ex komt afspraken niet na · kinderen buiten conflict houden · vakantie afstemmen ex |
| **Dossier en recht** | communicatiedossier ex | whatsapp berichten bewijs rechter · alimentatie communicatie ex · ouderschapsapp |
| **Rust** | rustig blijven berichten ex | niet reageren op ex · manipulatie ex herkennen |

**Homepage (koopintentie):** wat stuur ik terug, berichten narcistische ex, voorbeeldberichten ex, kant-en-klare berichten ex.

---

## 3. Interne linkstructuur

```
                 Homepage (product)  ◄──────────── elk artikel (in de tekst + 2 productblokken)
                        │
                     /blog
        ┌──────────┬────┴─────┬──────────┐
   Communicatie  Co-ouder.  Dossier     Rust      ← pijlerartikelen
        │           │          │          │
   5 artikelen  6 artikelen 3 artikelen 2 artikelen
```

Regels die in de code zijn vastgelegd en gecontroleerd:

- Elk artikel linkt in de lopende tekst naar **minimaal 2 andere artikelen** en naar **de homepage** (het product).
- Elk artikel heeft een **productblok halverwege** en een **groot productblok aan het eind**, beide naar `/#aanbod`.
- Elk artikel heeft een **"Lees ook"-blok** met 3 verwante artikelen, en **broodkruimels** (Home › Blog › cluster).
- Elk artikel krijgt minimaal één link van een ander artikel (geen weespagina's).
- De homepage linkt vanuit de FAQ naar de drie belangrijkste pijlerartikelen, en de footer naar `/blog`.

Een nieuw artikel toevoegen: zet het in `lib/blog/`, houd je aan dezelfde regels en draai de controle opnieuw. Sitemap, blogoverzicht en "Lees ook" worden automatisch bijgewerkt.

---

## 4. Contentkalender (komende 3 maanden)

Doel: één nieuw artikel per week, steeds aanvullend op een bestaand cluster.

| Week | Onderwerp | Cluster |
|---|---|---|
| 1 | Kenmerken van een narcistische ex (herkennen, zonder diagnose te stellen) | Communicatie |
| 2 | Wat zeg je tegen de kinderen over de scheiding? | Co-ouderschap |
| 3 | Je ex reageert niet: hoe ga je daarmee om? | Communicatie |
| 4 | Mediation met een narcist: werkt dat? | Dossier |
| 5 | Omgangsregeling wijzigen: zo pak je het aan | Co-ouderschap |
| 6 | Je ex praat slecht over je tegen de kinderen | Co-ouderschap |
| 7 | Hoovering: als je ex ineens weer lief doet | Rust |
| 8 | Nieuwe partner van je ex: hoe communiceer je? | Communicatie |
| 9 | Verjaardag van je kind met een lastige ex | Co-ouderschap |
| 10 | Grenzen stellen bij je ex: voorbeeldzinnen | Rust |
| 11 | Een logboek bijhouden: sjabloon en voorbeeld | Dossier |
| 12 | Ex dreigt de kinderen mee te nemen naar het buitenland | Dossier (met Veilig Thuis / politie-verwijzing) |

Elke 3 maanden: de best presterende artikelen bijwerken (nieuwe voorbeelden, `bijgewerkt`-datum aanpassen).

---

## 5. Autoriteit en backlinks (off-page)

- **Gastartikelen** op blogs en platforms over scheiden, alleenstaand ouderschap en opvoeden.
- **Samenwerking** met mediators, coaches en familierechtadvocaten: een gratis checklist of artikel dat zij kunnen delen, in ruil voor een vermelding.
- **Vermeldingen** in podcasts en Facebookgroepen voor gescheiden moeders (geen spam: waardevolle bijdragen).
- **Een gratis weggever**, bijvoorbeeld "10 berichten die altijd werken" als pdf, die mensen graag delen en waarnaar gelinkt wordt. Verzamelt ook e-mailadressen.
- **Social media** (TikTok, Instagram): korte video's met één voorbeeldbericht, met een link naar het passende artikel.

---

## 6. Meten

1. **Google Search Console**: voeg het domein toe en dien `https://elvynmethode.nl/sitemap.xml` in. Volg vertoningen, klikken, CTR en positie per artikel.
2. **Bing Webmaster Tools**: dezelfde sitemap indienen (kan via import uit Search Console).
3. **Analytics** (privacyvriendelijk, bijvoorbeeld Plausible of Vercel Analytics): volg klikken van blog naar `/#aanbod` en naar `/checkout`.
4. **Doelen na 3 maanden**: alle 20 artikelen geïndexeerd, eerste vertoningen op de clusterzoekwoorden, en per artikel inzicht in hoeveel lezers doorklikken naar het product.
5. **Maandelijks**: artikelen met veel vertoningen maar een lage CTR krijgen een betere titel en description.

---

## 7. Technische opbouw (voor ontwikkelaars)

| Bestand | Doel |
|---|---|
| `lib/blog/*.ts` | De 20 artikelen als gestructureerde data |
| `lib/blog/index.ts` | Lijst, zoeken, leestijd, verwante artikelen |
| `lib/seo.ts` | Organisatie, product en broodkruimels voor JSON-LD |
| `components/blog/Inhoud.tsx` | Tekst met `**vet**` en `[link](/pad)` → opmaak |
| `components/blog/ProductCta.tsx` | Productblokken in artikelen |
| `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` | Overzicht en artikelpagina's (statisch gegenereerd) |
| `app/sitemap.ts`, `app/robots.ts` | Sitemap en robots.txt |

Alle juridische informatie in de artikelen is algemeen en bevat een disclaimer "geen juridisch advies". Bij dreiging wordt verwezen naar Veilig Thuis (0800-2000) en 112.
