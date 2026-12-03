import Link from "next/link";
import { Mail } from "./Mail";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div>
            <img src="/logo-wit.svg" alt="ClearReply.nl" style={{ height: 36 }} />
            <p style={{ marginTop: 16 }}>
              ClearReply helpt ouders kalm, zakelijk en kindgericht te communiceren met een moeilijke of
              toxische ex-partner.
            </p>
          </div>
          <div className="links">
            <h4>Informatie</h4>
            <Link href="/#methode">De methode</Link>
            <Link href="/#faq">Veelgestelde vragen</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/checkout">Bestellen</Link>
          </div>
          <div className="links">
            <h4>Juridisch</h4>
            <Link href="/algemene-voorwaarden">Algemene voorwaarden</Link>
            <Link href="/privacy">Privacyverklaring</Link>
            <Mail>Contact</Mail>
          </div>
        </div>
        <div className="legal">
          © {new Date().getFullYear()} Elvyn · KvK 42225012 · R. Ritzemastraat 11 B, 9965 TD Leens · Alle prijzen zijn
          inclusief btw.
          <br />
          ClearReply is een communicatiehulpmiddel en geen vervanging voor persoonlijk juridisch, psychologisch of
          medisch advies.
        </div>
      </div>
    </footer>
  );
}
