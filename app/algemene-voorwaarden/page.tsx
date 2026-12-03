import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Mail } from "@/components/Mail";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Algemene voorwaarden",
  description: "De algemene voorwaarden van ClearReply voor de aankoop van de digitale bundel Wat Stuur Ik Terug? – ClearReply.",
  alternates: { canonical: "/algemene-voorwaarden" },
};

export default function AlgemeneVoorwaarden() {
  return (
    <>
      <Nav />
      <main className="wrap narrow legal-doc">
        <h1>Algemene voorwaarden</h1>
        <p className="muted">Versie 1.0 · laatst bijgewerkt op 2 december 2026</p>

        <h2>Artikel 1 – Gegevens van de ondernemer</h2>
        <p>
          ClearReply (hierna: “ClearReply”, “wij”)
          <br />
          R. Ritzemastraat 11 B, 9965 TD Leens
          <br />
          KvK-nummer: 42225012
          <br />
          E-mail: <Mail />
          <br />
          Website: clearreply.nl
        </p>

        <h2>Artikel 2 – Definities</h2>
        <p>
          <b>Klant:</b> de natuurlijke persoon of rechtspersoon die een overeenkomst met ClearReply sluit.
          <br />
          <b>Consument:</b> een klant die niet handelt in de uitoefening van een beroep of bedrijf.
          <br />
          <b>Product:</b> de digitale communicatiebundel “Wat Stuur Ik Terug? – ClearReply”, bestaande uit 150+
          voorbeeldberichten en bijbehorende uitleg, geleverd als digitale download.
          <br />
          <b>Digitale inhoud:</b> gegevens die in digitale vorm worden geproduceerd en geleverd (art. 6:230g BW).
        </p>

        <h2>Artikel 3 – Toepasselijkheid</h2>
        <p>
          Deze voorwaarden zijn van toepassing op elk aanbod van ClearReply en op elke overeenkomst die via clearreply.nl tot
          stand komt. Vóór het sluiten van de overeenkomst worden deze voorwaarden aan de klant beschikbaar gesteld.
          Afwijkingen gelden alleen als deze schriftelijk zijn overeengekomen.
        </p>

        <h2>Artikel 4 – Aanbod en prijs</h2>
        <p>
          Het product wordt aangeboden voor €37,00 inclusief btw, als eenmalige betaling. Er is geen sprake van een
          abonnement. Kennelijke vergissingen of fouten in het aanbod binden ClearReply niet. Tijdelijke aanbiedingen gelden
          zolang deze op de website staan vermeld.
        </p>

        <h2>Artikel 5 – Totstandkoming van de overeenkomst</h2>
        <p>
          De overeenkomst komt tot stand op het moment dat de klant de bestelling afrondt en de betaling succesvol is
          verwerkt. ClearReply bevestigt de bestelling per e-mail.
        </p>

        <h2>Artikel 6 – Betaling</h2>
        <p>
          Betaling vindt vooraf plaats via onze betaaldienstverlener Stripe. Beschikbare betaalmethoden worden tijdens het
          afrekenen getoond (onder meer iDEAL, creditcard, Bancontact en Apple Pay). De klant ontvangt een digitale
          factuur.
        </p>

        <h2>Artikel 7 – Levering</h2>
        <p>
          Het product wordt direct na succesvolle betaling digitaal geleverd via een downloadlink, die per e-mail wordt
          verstuurd. Heeft de klant binnen 24 uur geen e-mail ontvangen, dan neemt de klant contact op met ClearReply, zodat
          wij voor levering kunnen zorgen.
        </p>

        <h2>Artikel 8 – Herroepingsrecht</h2>
        <p>
          Bij de aankoop van digitale inhoud die niet op een materiële drager wordt geleverd, heeft de consument in
          beginsel 14 dagen bedenktijd. Dit herroepingsrecht vervalt echter wanneer de levering met uitdrukkelijke
          voorafgaande toestemming van de consument is begonnen en de consument heeft verklaard afstand te doen van het
          herroepingsrecht (art. 6:230p sub g BW).
        </p>
        <p>
          Bij het afrekenen geeft de consument door het aanvinken van een daartoe bestemd vakje uitdrukkelijk toestemming
          voor directe levering en verklaart hij/zij afstand te doen van het herroepingsrecht. ClearReply bevestigt deze
          toestemming in de orderbevestiging. Na levering is herroeping daardoor niet meer mogelijk. Dit laat de
          vrijwillige Rust-garantie uit artikel 8a onverlet.
        </p>

        <h2>Artikel 8a – 30 dagen Rust-garantie</h2>
        <p>
          Naast de wettelijke rechten biedt ClearReply een vrijwillige tevredenheidsgarantie. Is de klant niet tevreden over
          het product, dan kan de klant binnen 30 dagen na aankoop per e-mail aan <Mail /> om terugbetaling verzoeken,
          onder vermelding van het e-mailadres waarmee is besteld. ClearReply betaalt het volledige aankoopbedrag binnen 14
          dagen terug via de oorspronkelijke betaalmethode. Na terugbetaling vervalt het gebruiksrecht op het product. De
          garantie geldt eenmaal per klant en niet bij misbruik, zoals het herhaaldelijk aanschaffen en terugvragen of het
          delen van het product met derden.
        </p>

        <h2>Artikel 9 – Gebruiksrecht en intellectueel eigendom</h2>
        <p>
          Alle intellectuele eigendomsrechten op het product berusten bij ClearReply. De klant verkrijgt een persoonlijk,
          niet-exclusief en niet-overdraagbaar gebruiksrecht. Het is de klant toegestaan de berichten te gebruiken en aan
          te passen voor eigen communicatie. Het is niet toegestaan het product (geheel of gedeeltelijk) te kopiëren voor
          derden, door te verkopen, te delen, openbaar te maken of commercieel te exploiteren. Bij overtreding is de klant
          een direct opeisbare boete verschuldigd van €500 per overtreding, onverminderd het recht van ClearReply om volledige
          schadevergoeding te vorderen.
        </p>

        <h2>Artikel 10 – Aard van het product; geen juridisch advies</h2>
        <p>
          Het product is een communicatiehulpmiddel met voorbeeldberichten en algemene informatie. Hoewel het product is
          ontwikkeld in samenwerking met echtscheidingsadvocaten, vormt het{" "}
          <b>geen persoonlijk juridisch, psychologisch of medisch advies</b> en ontstaat er geen advocaat-cliëntrelatie.
          De klant blijft zelf verantwoordelijk voor de berichten die hij/zij verstuurt en voor de afweging of deze
          passend zijn in de eigen situatie. ClearReply geeft geen garantie over de uitkomst van een (juridische) procedure. In
          acute onveilige situaties neemt de klant contact op met 112 of Veilig Thuis (0800-2000).
        </p>

        <h2>Artikel 11 – Conformiteit en klachten</h2>
        <p>
          ClearReply staat ervoor in dat het product voldoet aan de overeenkomst en de in het aanbod vermelde specificaties. Is
          de download defect of onvolledig, dan herstelt of vervangt ClearReply deze kosteloos. Klachten kunnen binnen
          redelijke termijn na ontdekking worden gemeld via <Mail />. ClearReply reageert binnen 14 dagen. Komt de klant er met
          ClearReply niet uit, dan kan de klant een geschil voorleggen via het Europese ODR-platform:{" "}
          <a href="https://ec.europa.eu/consumers/odr" rel="noopener">
            ec.europa.eu/consumers/odr
          </a>
          .
        </p>

        <h2>Artikel 12 – Aansprakelijkheid</h2>
        <p>
          ClearReply is niet aansprakelijk voor schade die voortvloeit uit het gebruik van het product, waaronder schade als
          gevolg van de inhoud of het verloop van communicatie tussen de klant en derden, of de uitkomst van een
          procedure. Indien ClearReply toch aansprakelijk is, is deze aansprakelijkheid beperkt tot het door de klant betaalde
          bedrag voor het product. Deze beperking geldt niet bij opzet of bewuste roekeloosheid van ClearReply, en laat
          dwingende rechten van consumenten onverlet.
        </p>

        <h2>Artikel 13 – Privacy</h2>
        <p>
          ClearReply verwerkt persoonsgegevens conform de <Link href="/privacy">privacyverklaring</Link>.
        </p>

        <h2>Artikel 14 – Toepasselijk recht</h2>
        <p>
          Op deze voorwaarden en alle overeenkomsten met ClearReply is Nederlands recht van toepassing. Geschillen worden
          voorgelegd aan de bevoegde rechter in het arrondissement Noord-Nederland, tenzij dwingend recht een andere
          rechter aanwijst. Consumenten behouden het recht om de wettelijk bevoegde rechter te kiezen.
        </p>

        <h2>Artikel 15 – Wijzigingen</h2>
        <p>
          ClearReply mag deze voorwaarden wijzigen. Voor een reeds gesloten overeenkomst blijft de versie gelden die van
          toepassing was op het moment van aankoop.
        </p>
      </main>
      <Footer />
    </>
  );
}
