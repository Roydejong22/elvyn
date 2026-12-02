import Link from "next/link";
import { ELVYN } from "@/lib/config";

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/">
          <img src="/logo.svg" alt="ElvynMethode.nl" />
        </Link>
        <Link className="btn small" href="/checkout">
          Direct toegang – €{ELVYN.prijs}
        </Link>
      </div>
    </header>
  );
}
