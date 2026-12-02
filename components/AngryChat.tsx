"use client";

import { useEffect, useRef, useState } from "react";

const berichten: [string, string][] = [
  ["Waarom neem je niet op?", "22:41"],
  ["Typisch weer.", "22:41"],
  ["De kinderen vertellen me heel wat over jou.", "22:43"],
  ["Zaterdag haal ik ze gewoon op. Of je het leuk vindt of niet.", "22:44"],
  ["Je hoort nog van mijn advocaat.", "22:46"],
];

/** Telefoon met een boze ex die blijft doorsturen. De berichten komen één voor één binnen
    zodra de telefoon in beeld scrolt. Zonder JavaScript of met "minder beweging" staan ze er meteen. */
export function AngryChat() {
  const ref = useRef<HTMLDivElement>(null);
  const [fase, setFase] = useState<"statisch" | "wacht" | "speelt">("statisch");

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setFase("wacht");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setFase("speelt");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="phone" ref={ref} data-fase={fase} role="img" aria-label="Chat: je ex stuurt laat op de avond boze berichten achter elkaar">
      <div className="phone-head" aria-hidden="true">
        <span className="avatar">P</span>
        <span>
          <b>Papa van Sem</b>
          <small>typt…</small>
        </span>
      </div>
      <div className="phone-body" aria-hidden="true">
        <p className="phone-day">Vandaag</p>
        {berichten.map(([tekst, tijd], i) => (
          <div className="ex-msg" key={tijd + i} style={{ "--i": i } as React.CSSProperties}>
            {tekst}
            <small>{tijd}</small>
          </div>
        ))}
        <div className="ex-typing" style={{ "--i": berichten.length } as React.CSSProperties}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="phone-input" aria-hidden="true">
        <span>Ik ben echt klaar met j</span>
        <i />
      </div>
    </div>
  );
}
