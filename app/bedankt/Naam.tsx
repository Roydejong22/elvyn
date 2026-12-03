"use client";

import { useEffect, useState } from "react";

/** Toont ", <voornaam>" uit de checkout (sessionStorage), als die er is. */
export function Naam() {
  const [naam, setNaam] = useState("");
  useEffect(() => {
    try {
      setNaam(sessionStorage.getItem("clearreply_naam") ?? "");
    } catch {}
  }, []);
  return naam ? <>, {naam}</> : null;
}
