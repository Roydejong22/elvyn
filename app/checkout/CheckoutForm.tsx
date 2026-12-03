"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { ELVYN } from "@/lib/config";
import { startCheckout } from "./actions";

export function CheckoutForm() {
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [av, setAv] = useState(false);
  const [herroep, setHerroep] = useState(false);
  const [err, setErr] = useState("");

  const [pending, startTransition] = useTransition();

  const valid = naam.trim() !== "" && /^\S+@\S+\.\S+$/.test(email) && av && herroep;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!valid || pending) return;
    setErr("");
    try {
      sessionStorage.setItem("clearreply_naam", naam.trim());
    } catch {}
    startTransition(async () => {
      const res = await startCheckout({ naam, email, av, herroep });
      if ("url" in res) window.location.assign(res.url);
      else setErr(res.error);
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="co-fields">
        <div>
          <label htmlFor="naam">Voornaam</label>
          <input type="text" id="naam" autoComplete="given-name" required value={naam} onChange={(e) => setNaam(e.target.value)} />
        </div>
        <div>
          <label htmlFor="email">E-mailadres (hier ontvang je je download)</label>
          <input type="email" id="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>
      <label className="cb">
        <input type="checkbox" required checked={av} onChange={(e) => setAv(e.target.checked)} />{" "}
        <span>
          Ik ga akkoord met de{" "}
          <Link href="/algemene-voorwaarden" target="_blank">
            algemene voorwaarden
          </Link>{" "}
          en heb de{" "}
          <Link href="/privacy" target="_blank">
            privacyverklaring
          </Link>{" "}
          gelezen.
        </span>
      </label>
      <label className="cb">
        <input type="checkbox" required checked={herroep} onChange={(e) => setHerroep(e.target.checked)} />{" "}
        <span>
          Ik stem ermee in dat de digitale inhoud direct na betaling wordt geleverd en{" "}
          <b>verklaar afstand te doen van mijn herroepingsrecht</b> zodra de levering is begonnen.
        </span>
      </label>
      <button className="btn block co-pay" type="submit" disabled={!valid || pending} aria-busy={pending}>
        {pending ? (
          "Betaalpagina openen…"
        ) : (
          <>
            Veilig betalen – €{ELVYN.prijs} <Icon name="arrow-right" />
          </>
        )}
      </button>
      {err && <p style={{ color: "var(--neg)", fontSize: 15, margin: "12px 0 0" }}>{err}</p>}
      <p className="muted center co-trust">
        <Icon name="lock" /> Beveiligde verbinding · betaling via Stripe · wij zien nooit je bankgegevens
      </p>
    </form>
  );
}
