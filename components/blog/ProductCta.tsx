import Link from "next/link";
import { Icon } from "@/components/Icon";

/** Blok dat in elk artikel naar het hoofdproduct verwijst. */
export function ProductCta({ variant = "eind" }: { variant?: "midden" | "eind" }) {
  if (variant === "midden") {
    return (
      <aside className="art-cta-mid">
        <img src="/mockup.webp" alt="" width={1223} height={1286} loading="lazy" />
        <p>
          <strong>Nooit meer twijfelen wat je terugstuurt.</strong> 150+ kant-en-klare berichten voor elke situatie,
          getoetst door drie echtscheidingsadvocaten.
        </p>
        <Link href="/#aanbod">
          Bekijk de berichten <Icon name="arrow-right" />
        </Link>
      </aside>
    );
  }
  return (
    <aside className="art-cta">
      <div>
        <span className="kicker">ClearReply</span>
        <h2>Ontvang het juiste antwoord op elk bericht van je ex</h2>
        <p>
          150+ kant-en-klare berichten, geordend per situatie. Kalm, zakelijk en kindgericht. Ontwikkeld met drie
          echtscheidingsadvocaten. Direct toegang, 30 dagen Rust-garantie.
        </p>
        <Link className="btn" href="/#aanbod">
          Bekijk de 150+ berichten <Icon name="arrow-right" />
        </Link>
      </div>
      <img src="/mockup.webp" alt="De bundel Wat Stuur Ik Terug?" width={1223} height={1286} loading="lazy" />
    </aside>
  );
}
