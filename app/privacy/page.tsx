import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Mail } from "@/components/Mail";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description: "Lees hoe ClearReply omgaat met je persoonsgegevens bij het bestellen van ClearReply.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="wrap narrow legal-doc">
        <h1>Privacyverklaring</h1>
        <p className="muted">Versie 1.0 · laatst bijgewerkt op 2 december 2026</p>
        <p>
          ClearReply respecteert je privacy. Zeker bij een onderwerp als een moeilijke scheiding begrijpen we hoe gevoelig dat
          is. In deze verklaring lees je welke gegevens we verwerken, waarom en welke rechten je hebt, in overeenstemming
          met de Algemene Verordening Gegevensbescherming (AVG).
        </p>

        <h2>1. Wie is verantwoordelijk?</h2>
        <p>
          ClearReply, R. Ritzemastraat 11 B, 9965 TD Leens, KvK 42225012, e-mail <Mail />, is verwerkingsverantwoordelijke.
        </p>

        <h2>2. Welke gegevens verwerken wij?</h2>
        <ul>
          <li>
            <b>Bestelgegevens:</b> voornaam, e-mailadres, bestelde product, bedrag, datum en betaalstatus.
          </li>
          <li>
            <b>Factuurgegevens:</b> de gegevens die je via Stripe opgeeft, zoals naam, (eventueel) adres en land.
          </li>
          <li>
            <b>Communicatie:</b> de inhoud van e-mails die je ons stuurt.
          </li>
          <li>
            <b>Technische gegevens:</b> IP-adres, browsertype en (geanonimiseerde) bezoekstatistieken, alleen voor zover
            nodig voor de werking en beveiliging van de website.
          </li>
        </ul>
        <p>
          Wij vragen <b>niet</b> naar gegevens over je ex-partner, je kinderen of de inhoud van je berichten, en we
          hebben daar geen toegang toe. Betaalgegevens (zoals bank- of kaartnummers) worden uitsluitend door Stripe
          verwerkt; die zien wij niet.
        </p>

        <h2>3. Waarom en op welke grondslag?</h2>
        <ul>
          <li>
            <b>Uitvoeren van de overeenkomst</b> (art. 6 lid 1 sub b AVG): je bestelling verwerken, de download leveren,
            klantenservice.
          </li>
          <li>
            <b>Wettelijke verplichting</b> (sub c): bewaren van facturen en administratie voor de Belastingdienst.
          </li>
          <li>
            <b>Gerechtvaardigd belang</b> (sub f): beveiliging van de website, fraudepreventie en verbetering van onze
            dienstverlening.
          </li>
          <li>
            <b>Toestemming</b> (sub a): alleen als je je aanmeldt voor een nieuwsbrief of als wij niet-noodzakelijke
            cookies gebruiken. Je kunt deze toestemming altijd intrekken.
          </li>
        </ul>

        <h2>4. Hoe lang bewaren wij gegevens?</h2>
        <p>
          Bestel- en factuurgegevens bewaren wij 7 jaar vanwege de fiscale bewaarplicht. E-mailcorrespondentie bewaren wij
          maximaal 2 jaar na afhandeling. Technische logbestanden maximaal 12 maanden.
        </p>

        <h2>5. Met wie delen wij gegevens?</h2>
        <p>
          Wij verkopen je gegevens nooit. Wij delen gegevens alleen met verwerkers die ons helpen onze dienst te leveren,
          met wie wij (waar vereist) verwerkersafspraken hebben:
        </p>
        <ul>
          <li>
            <b>Stripe Payments Europe Ltd.</b> – betalingsverwerking (
            <a href="https://stripe.com/nl/privacy" rel="noopener">
              privacybeleid Stripe
            </a>
            ).
          </li>
          <li>
            <b>Hostingpartij</b> van de website.
          </li>
          <li>
            <b>E-maildienst</b> voor het versturen van orderbevestigingen en downloadlinks.
          </li>
          <li>
            <b>Boekhouder / boekhoudsoftware</b> voor onze administratie.
          </li>
        </ul>
        <p>
          Wanneer een verwerker gegevens buiten de EER verwerkt, gebeurt dat alleen met passende waarborgen, zoals het
          EU-VS Data Privacy Framework of de standaardcontractbepalingen van de Europese Commissie.
        </p>

        <h2>6. Cookies</h2>
        <p>
          Deze website gebruikt alleen functionele cookies en technieken die nodig zijn voor de werking van de site en het
          afrekenproces (zoals cookies van Stripe voor fraudepreventie). Wij gebruiken geen tracking- of
          advertentiecookies zonder je voorafgaande toestemming. De lettertypen op deze website worden vanaf onze eigen
          server geladen; er worden daarbij geen gegevens aan Google doorgegeven.
        </p>

        <h2>7. Beveiliging</h2>
        <p>
          Wij nemen passende technische en organisatorische maatregelen, zoals een beveiligde (HTTPS-)verbinding,
          toegangsbeperking en het gebruik van betrouwbare verwerkers.
        </p>

        <h2>8. Jouw rechten</h2>
        <p>
          Je hebt het recht op inzage, rectificatie, verwijdering, beperking van de verwerking, dataportabiliteit en
          bezwaar. Ook kun je gegeven toestemming altijd intrekken. Stuur je verzoek naar <Mail />. Wij reageren binnen
          één maand. Om misbruik te voorkomen kunnen wij je vragen je te identificeren.
        </p>

        <h2>9. Klacht indienen</h2>
        <p>
          Ben je niet tevreden over hoe wij met je gegevens omgaan? Laat het ons weten. Je hebt ook het recht een klacht in
          te dienen bij de Autoriteit Persoonsgegevens via{" "}
          <a href="https://autoriteitpersoonsgegevens.nl" rel="noopener">
            autoriteitpersoonsgegevens.nl
          </a>
          .
        </p>

        <h2>10. Wijzigingen</h2>
        <p>Wij kunnen deze privacyverklaring aanpassen. De meest actuele versie staat altijd op deze pagina.</p>
      </main>
      <Footer />
    </>
  );
}
