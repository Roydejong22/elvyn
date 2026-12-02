import type { Metadata } from "next";
import Link from "next/link";
import { getStripe } from "@/lib/stripe";
import { Footer } from "@/components/Footer";
import { Mail } from "@/components/Mail";
import { Nav } from "@/components/Nav";
import { Naam } from "./Naam";

export const metadata: Metadata = {
  title: "Bedankt – De Elvyn Methode",
  robots: { index: false },
};

type Status = "betaald" | "verwerking" | "mislukt" | "onbekend";

/** Controleert bij Stripe of de Checkout-sessie echt betaald is. */
async function betaalStatus(sessionId: string | undefined): Promise<Status> {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return "onbekend";
  try {
    const s = await getStripe().checkout.sessions.retrieve(sessionId);
    if (s.payment_status === "paid" || s.payment_status === "no_payment_required") return "betaald";
    if (s.status === "complete") return "verwerking"; // betaling nog onderweg
    return "mislukt";
  } catch (e) {
    console.error("Stripe-sessie ophalen mislukt:", e);
    return "onbekend";
  }
}

export default async function Bedankt({ searchParams }: { searchParams: Promise<{ session_id?: string | string[] }> }) {
  const { session_id } = await searchParams;
  const status = await betaalStatus(typeof session_id === "string" ? session_id : undefined);

  if (status === "mislukt" || status === "verwerking") {
    return (
      <>
        <Nav />
        <section className="screen">
          <div className="wrap narrow center">
            <h1 style={{ fontSize: "clamp(32px,min(4.6vw,6svh),52px)" }}>
              {status === "mislukt" ? "Je betaling is niet gelukt" : "Je betaling wordt verwerkt"}
            </h1>
            <p className="lead">
              {status === "mislukt" ? (
                <>
                  Er is niets afgeschreven. Probeer het opnieuw via iDEAL, Bancontact of kaart, of mail ons via <Mail />.
                </>
              ) : (
                <>
                  Zodra je bank de betaling bevestigt, ontvang je een e-mail met je downloadlink. Vragen? Mail ons via{" "}
                  <Mail />.
                </>
              )}
            </p>
            {status === "mislukt" && (
              <Link className="btn" href="/checkout" style={{ marginTop: 24 }}>
                Opnieuw proberen
              </Link>
            )}
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <section className="screen">
        <div className="wrap narrow center">
          <div className="steps-bar" style={{ justifyContent: "center" }}>
            <span>1. Methode</span>
            <span>2. Betalen</span>
            <span className="on">3. Download</span>
          </div>
          <h1 style={{ fontSize: "clamp(32px,min(4.6vw,6svh),52px)" }}>
            Bedankt
            <Naam />, je bestelling is gelukt
          </h1>
          <p className="lead">
            Je ontvangt binnen enkele minuten een e-mail met je downloadlink en je factuur. Niets gezien? Kijk even in je
            spam of mail ons via <Mail />.
          </p>
          <div className="card steps" style={{ textAlign: "left", marginTop: 32, padding: 32 }}>
            <h3 style={{ marginBottom: 24 }}>Zo haal je er direct het meeste uit</h3>
            <div className="step">
              <b>Lees eerst de Narcisme Detox-spiekbrief</b>
              <br />
              <span className="muted">5 minuten. Daarmee herken je meteen welk bericht je nodig hebt.</span>
            </div>
            <div className="step">
              <b>Reageer nooit meteen</b>
              <br />
              <span className="muted">Wacht minimaal een uur, zoek het juiste bericht en pas het aan.</span>
            </div>
            <div className="step">
              <b>Bewaar alles</b>
              <br />
              <span className="muted">Screenshot of exporteer gesprekken. Je dossier groeit vanaf vandaag in jouw voordeel.</span>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
