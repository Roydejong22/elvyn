import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { ELVYN } from "@/lib/config";
import { Review } from "@/components/Review";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = {
  title: "Afrekenen – Wat Stuur Ik Terug?",
  robots: { index: false },
};

const voordelen = [
  "Direct toegang na betaling",
  "Opgesteld met drie echtscheidingsadvocaten",
  "30 dagen Rust-garantie",
  "Eenmalig, geen abonnement",
];

export default function Checkout() {
  const korting = Number(ELVYN.vanPrijs) - Number(ELVYN.prijs);
  return (
    <>
      <Nav />
      <section className="checkout screen">
        <div className="wrap">
          <div className="steps-bar">
            <span>1. Methode</span>
            <span className="on">2. Gegevens &amp; betalen</span>
            <span>3. Download</span>
          </div>
          <div className="co-grid">
            <div className="card co-form">
              <h2>Bijna klaar, nog één stap</h2>
              <p className="t2">
                Vul je gegevens in. Je rekent daarna veilig af via Stripe (iDEAL, creditcard, Bancontact, Apple Pay).
              </p>
              <CheckoutForm />
              <Review className="review-mobile" />
            </div>
            <aside>
              <div className="card">
                <h3>Je bestelling</h3>
                <div className="summary-line co-product">
                  <img className="co-img" src="/mockup.webp" alt="" width={1223} height={1286} />
                  <span>
                    Wat Stuur Ik Terug? – De Elvyn Methode
                    <br />
                    <small className="muted">150+ berichten · digitale download</small>
                  </span>
                  <span>{ELVYN.vanPrijs && <s className="muted">€{ELVYN.vanPrijs}</s>}</span>
                </div>
                {ELVYN.vanPrijs && (
                  <div className="summary-line">
                    <span>Introductiekorting</span>
                    <span style={{ color: "var(--pos)" }}>– €{korting}</span>
                  </div>
                )}
                <div className="summary-line total">
                  <span>Totaal (incl. btw)</span>
                  <span>€{ELVYN.prijs}</span>
                </div>
                <Review className="review-desktop" />
                <ul className="checks co-checks">
                  {voordelen.map((t) => (
                    <li key={t}>
                      <Icon name="check" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
