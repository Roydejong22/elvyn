"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Vaste CTA-balk onderaan (alleen mobiel, zie .sticky-cta in globals.css).
    Verschijnt pas als het element met id `after` (de hero-CTA) uit beeld naar boven is gescrold,
    zodat hij in het eerste scherm geen ruimte inneemt en de hero-CTA niet dubbelt. */
export function StickyCta({ after, children }: { after: string; children: ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById(after);
    if (!el || !("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [after]);

  return (
    <div className={show ? "sticky-cta show" : "sticky-cta"} inert={!show}>
      {children}
    </div>
  );
}
