import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { StickyCta } from "@/components/StickyCta";
import { AngryChat } from "@/components/AngryChat";
import { Inline } from "@/components/blog/Inhoud";
import { JsonLd } from "@/components/JsonLd";
import { ELVYN } from "@/lib/config";
import { SITE, abs, organisatie, product } from "@/lib/seo";

export const metadata: Metadata = {
  // 58 tekens: past in Google, met het hoofdzoekwoord "narcistische ex"
  title: { absolute: "Wat stuur ik terug? 150+ berichten voor je narcistische ex" },
  description:
    "150+ kant-en-klare berichten voor moeders met een narcistische ex. Kalm, zakelijk en kindgericht antwoorden, getoetst door drie echtscheidingsadvocaten.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Wat Stuur Ik Terug? – ClearReply",
    description: "150+ kant-en-klare berichten om kalm en zakelijk te antwoorden aan je ex",
    url: "/",
    images: ["/mockup.webp"],
  },
};

const faq: [string, string][] = [
  [
    "Is dit juridisch advies?",
    "Nee. De berichten zijn opgesteld met echtscheidingsadvocaten, maar de bundel vervangt geen persoonlijk advies van je eigen advocaat of mediator. Twijfel je over een specifieke situatie, overleg dan met je advocaat.",
  ],
  [
    "Werkt het ook als mijn ex geen narcist is?",
    "Ja. De methode werkt bij elke moeizame of conflictueuze ex-partner. Zakelijk en kindgericht communiceren helpt altijd.",
  ],
  ["Hoe ontvang ik de bundel?", "Direct na betaling zie je een bevestigingspagina en ontvang je een e-mail met je downloadlink."],
  [
    "Kan ik de berichten aanpassen?",
    "Zeker. Elk bericht heeft invulplekken voor namen, data en afspraken. Je past ze in een paar seconden aan op jouw situatie.",
  ],
  [
    "Kan ik mijn aankoop herroepen?",
    "Omdat je direct toegang krijgt tot digitale inhoud, vervalt het wettelijke herroepingsrecht zodra de levering is begonnen. Je geeft daar bij het afrekenen uitdrukkelijk toestemming voor. Daarnaast geldt altijd onze 30 dagen Rust-garantie: ben je niet tevreden, dan krijg je je geld terug. Zie de [algemene voorwaarden](/algemene-voorwaarden).",
  ],
];

const zonderOpmaak = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

const structuurData = {
  "@context": "https://schema.org",
  "@graph": [
    organisatie,
    product,
    { "@type": "WebSite", "@id": abs("/#website"), name: SITE.naam, url: SITE.url, inLanguage: "nl-NL", publisher: { "@id": abs("/#organisatie") } },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(([vraag, antwoord]) => ({
        "@type": "Question",
        name: vraag,
        acceptedAnswer: { "@type": "Answer", text: zonderOpmaak(antwoord) },
      })),
    },
  ],
};

// Op heel smalle schermen (<360px) valt "150+" weg, zodat de knop op één regel blijft.
const cta = (
  <span>
    Ja, stuur mij de <span className="hide-xs">150+ </span>berichten
  </span>
);

const pijn: [string, string][] = [
  ["Hij lokt je uit.", "Verwijten. Schuldgevoel. Halve waarheden. Alles wat je zegt, gebruikt hij tegen je."],
  ["Het kost je uren.", "Typen. Wissen. Opnieuw typen. Een vriendin laten meelezen. En nog twijfel je."],
  ["Je bent bang.", "Eén verkeerd woord, en het staat in zijn dossier. Dat weet hij ook."],
];

const inhoud: [IconName, string, string][] = [
  ["calendar-days", "Omgang en planning", "Overdrachten, vakanties, feestdagen, wijzigingen en no-shows."],
  ["euro", "Geld en alimentatie", "Kosten van de kinderen, achterstanden en verzoeken om onderbouwing."],
  ["shield", "Grenzen stellen", "Reageren op beledigingen, dreigementen en schuldgevoel, zonder te escaleren."],
  ["graduation-cap", "School, zorg en gezondheid", "Afstemming over school, artsen, therapie en belangrijke beslissingen."],
  ["folder-check", "Een sterk dossier", "Feitelijke, controleerbare en kindgerichte formuleringen, plus tips om goed te documenteren."],
  ["leaf", "Narcisme Detox-principes", "De grey rock- en BIFF-aanpak: kort, informatief, vriendelijk en standvastig."],
];

const voorbeelden = [
  ["Hij dreigt met de rechter", "Als je zo doet, zie je me bij de rechter.", "Dat is jouw keuze. Ik blijf me aan de gemaakte afspraken houden."],
  ["Hij komt niet opdagen", "Lukt vandaag niet, regel jij het maar.", "Begrepen. De kinderen blijven vandaag bij mij. Volgende overdracht is zaterdag 10:00 zoals afgesproken."],
  ["Hij valt je persoonlijk aan", "Je bent echt een slechte moeder.", "Ik reageer alleen op berichten over de kinderen. Is er iets wat zij nodig hebben?"],
];

const aanbod = [
  "150+ kant-en-klare berichten, per situatie geordend",
  "Getoetst door drie echtscheidingsadvocaten",
  "Gids om een sterk communicatiedossier op te bouwen",
  "Grey rock- en BIFF-spiekbrief voor noodmomenten",
  "Direct toegang, werkt op je telefoon",
  "30 dagen Rust-garantie",
];

function Checks({ items, style }: { items: string[]; style?: React.CSSProperties }) {
  return (
    <ul className="checks" style={style}>
      {items.map((t) => (
        <li key={t}>
          <Icon name="check" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Cards({ items }: { items: [IconName, string, string][] }) {
  return (
    <div className="grid3">
      {items.map(([icon, titel, tekst]) => (
        <div className="card" key={titel}>
          <Icon name={icon} />
          <h3>{titel}</h3>
          <p>{tekst}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="landing">
      <JsonLd data={structuurData} />
      <div className="topbar">
        Introductieprijs <span className="num">€{ELVYN.prijs}</span> · direct in je mailbox
      </div>
      <Nav />

      {/* 1. Hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>
              Ontvang het <span className="swoosh">juiste antwoord</span> op elk bericht van je ex.
            </h1>
            <p className="lead">
              <strong>150+ kant-en-klare berichten</strong> voor moeders met een narcistische (ex-)partner. Kalm, zakelijk en gericht op
              de kinderen, ook als hij uitlokt of dreigt. <strong>Ontwikkeld door Roy de Jong met drie echtscheidingsadvocaten.</strong>
            </p>
            <Checks
              items={[
                "Binnen twee minuten het juiste antwoord, kopiëren en aanpassen",
                "Berichten die je gerust aan je advocaat of de rechter laat zien",
                "Rust voor jou, en de kinderen buiten het conflict",
              ]}
            />
            <div className="hero-cta" id="hero-cta">
              <Link className="btn" href="/checkout">
                {cta} <Icon name="arrow-right" />
              </Link>
              <p className="meta">Direct toegang · 30 dagen Rust-garantie · Betalen met iDEAL</p>
            </div>
          </div>
          <img
            className="hero-img"
            src="/mockup.webp"
            alt="De bundel Wat Stuur Ik Terug? naast een telefoon met voorbeeldberichten"
            width={1223}
            height={1286}
            fetchPriority="high"
          />
        </div>
      </section>

      {/* 2. Probleem — puur emotie, opgebouwd volgens AIDA */}
      <section className="pain">
        <div className="wrap pain-grid">
          {/* Attention */}
          <div className="pain-head">
            <h2>
              Herken je <span className="swoosh">dit?</span>
            </h2>
            <p className="pain-time">22:41. Je telefoon trilt. Je ziet zijn naam.</p>
          </div>

          <AngryChat />

          <div className="pain-body">
            {/* Interest */}
            <p className="pain-feel">
              Je maag trekt samen. Je leest het één keer. Twee keer. Tien keer.
            </p>
            <ul className="pain-list">
              {pijn.map(([kop, tekst]) => (
                <li key={kop}>
                  <b>{kop}</b> {tekst}
                </li>
              ))}
            </ul>
            {/* Desire + Action */}
            <div className="pain-turn">
              <p>
                Stel je voor: je weet gewoon wat je terugstuurt. <b>Kort. Kalm. Klaar.</b> Telefoon weg.
              </p>
              <a href="#methode">
                Zo werkt het <Icon name="arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Oplossing: hetzelfde bericht, twee antwoorden */}
      <section id="methode">
        <div className="wrap">
          <div className="section-head center">
            <span className="kicker">ClearReply</span>
            <h2>Communiceren als een professional</h2>
            <p className="lead">
              Geen emotie, geen escalatie, geen haakjes. Wel duidelijke, respectvolle berichten over de kinderen, die je
              achteraf trots laat zien.
            </p>
          </div>
          <div className="grid2">
            <div className="chat">
              <p className="chat-label">
                <span className="dot" style={{ background: "var(--neg)" }} />
                Zonder methode
              </p>
              <div className="bubble them">
                De kinderen willen eigenlijk bij mij wonen.<small>22:47</small>
              </div>
              <div className="bubble you bad">
                Doe niet zo belachelijk, jij was altijd degene die te laat was. Ze willen jou niet eens zien.
                <small>22:49</small>
              </div>
              <p className="chat-result">Escalatie, en een bericht dat in het dossier tegen je werkt</p>
            </div>
            <div className="chat">
              <p className="chat-label">
                <span className="dot" style={{ background: "var(--pos)" }} />
                Met ClearReply
              </p>
              <div className="bubble them">
                De kinderen willen eigenlijk bij mij wonen.<small>22:47</small>
              </div>
              <div className="bubble you">
                Dat bespreken we later, wanneer het rustig is. Tot die tijd houden we ons aan het ouderschapsplan.
                Woensdag 17:00 haal ik ze op.<small>08:15</small>
              </div>
              <p className="chat-result">Rust, duidelijkheid en een constructief beeld van jou als ouder</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Inhoud */}
      <section className="alt">
        <div className="wrap">
          <div className="section-head center">
            <h2>Wat zit er in de bundel?</h2>
            <p className="lead">150+ berichten, geordend per situatie, zodat je binnen seconden vindt wat je nodig hebt</p>
          </div>
          <Cards items={inhoud} />
        </div>
      </section>

      {/* 5. Wie zitten erachter */}
      <section>
        <div className="wrap team-grid">
          <figure className="team-photo">
            <img
              src="/advocaten.webp"
              alt="De drie echtscheidingsadvocaten die aan ClearReply meewerkten"
              width={1200}
              height={800}
              loading="lazy"
            />
            <figcaption>De drie echtscheidingsadvocaten die elk bericht toetsten</figcaption>
          </figure>
          <div className="team-copy">
            <span className="kicker">Wie zitten erachter</span>
            <h2>Gemaakt door een ervaringsdeskundige en drie echtscheidingsadvocaten</h2>
            <p className="t2">
              Roy de Jong ontwikkelde ClearReply vanuit eigen ervaring: hoe houd je het hoofd koel als elk bericht
              een strijd wordt? Samen met drie echtscheidingsadvocaten is elk bericht getoetst op toon, duidelijkheid en
              hoe het overkomt bij een advocaat, mediator of rechter.
            </p>
            <p className="muted">Het resultaat zijn berichten die menselijk klinken en professioneel overeind blijven.</p>
          </div>
          <div className="card steps team-steps">
            <h3>Zo werkt het</h3>
            <div className="step">
              <b>Bestel de bundel</b>
              <br />
              <span className="t2">
                Veilig afrekenen voor <span className="num">€{ELVYN.prijs}</span>.
              </span>
            </div>
            <div className="step">
              <b>Ontvang direct je download</b>
              <br />
              <span className="t2">De link staat binnen enkele minuten in je mailbox.</span>
            </div>
            <div className="step">
              <b>Zoek je situatie, kopieer, verstuur</b>
              <br />
              <span className="t2">Pas namen en data aan en je bent klaar.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Voorbeelden uit de praktijk */}
      <section className="alt">
        <div className="wrap">
          <div className="section-head center">
            <h2>Drie situaties, drie antwoorden</h2>
            <p className="lead">Zo klinkt een antwoord volgens de methode: kort, feitelijk en over de kinderen</p>
          </div>
          <div className="grid3">
            {voorbeelden.map(([label, hij, jij]) => (
              <div className="chat" key={label}>
                <p className="chat-label">{label}</p>
                <div className="bubble them">{hij}</div>
                <div className="bubble you">{jij}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Aanbod */}
      <section id="aanbod">
        <div className="wrap">
          <div className="offer">
            <div>
              <span className="kicker">ClearReply</span>
              <h2>
                Wat Stuur Ik <span className="swoosh">Terug?</span>
              </h2>
              <Checks items={aanbod} style={{ margin: "24px 0 0" }} />
            </div>
            <div className="pricebox">
              <img className="offer-img" src="/mockup.webp" alt="" loading="lazy" width={1223} height={1286} />
              <div className="price">
                {ELVYN.vanPrijs && <s>€{ELVYN.vanPrijs}</s>}€{ELVYN.prijs}
              </div>
              <p className="small">Introductieprijs · eenmalig · incl. btw · geen abonnement</p>
              <Link className="btn block" href="/checkout">
                Bestel nu <Icon name="arrow-right" />
              </Link>
              <p className="pay">iDEAL · creditcard · Bancontact · Apple Pay</p>
            </div>
          </div>
          <div className="guarantee">
            <Icon name="shield-check" />
            <p>
              <b>30 dagen Rust-garantie.</b> Merk je binnen 30 dagen geen verschil in de rust die je ervaart? Stuur ons
              een mail en je krijgt je <span className="num">€{ELVYN.prijs}</span> terug, zonder gedoe.
            </p>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="alt">
        <div className="wrap narrow">
          <div className="section-head center">
            <h2>Veelgestelde vragen</h2>
          </div>
          {faq.map(([vraag, antwoord]) => (
            <details key={vraag}>
              <summary>{vraag}</summary>
              <p>
                <Inline tekst={antwoord} />
              </p>
            </details>
          ))}
          <p className="faq-blog">
            Meer weten? Lees op de blog over{" "}
            <Link href="/blog/communiceren-met-narcistische-ex">communiceren met een narcistische ex</Link>,{" "}
            <Link href="/blog/co-ouderschap-met-een-narcist">co-ouderschap</Link> en{" "}
            <Link href="/blog/communicatiedossier-opbouwen">een sterk dossier opbouwen</Link>.
          </p>
        </div>
      </section>

      {/* 9. Slot */}
      <section className="closing">
        <div className="wrap narrow center">
          <h2>Jij bepaalt vanaf vandaag de toon</h2>
          <p className="lead">
            Voor minder dan een uur advocatenkosten heb je voor elke situatie het juiste antwoord klaarstaan
          </p>
          <Link className="btn" href="/checkout">
            {cta} <Icon name="arrow-right" />
          </Link>
        </div>
      </section>

      <StickyCta after="hero-cta">
        <Link className="btn block" href="/checkout">
          {cta} <Icon name="arrow-right" />
        </Link>
      </StickyCta>
      <Footer />
    </div>
  );
}
