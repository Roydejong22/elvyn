import { communicatie } from "./communicatie";
import { coOuderschap } from "./co-ouderschap";
import { dossier, rust } from "./dossier-rust";
import type { Artikel, Blok, Cluster } from "./types";

export { clusters } from "./types";
export type { Artikel, Blok, Cluster } from "./types";

export const artikelen: Artikel[] = [...communicatie, ...coOuderschap, ...dossier, ...rust];

export const vindArtikel = (slug: string) => artikelen.find((a) => a.slug === slug);

export const perCluster = (c: Cluster) => artikelen.filter((a) => a.cluster === c);

/** Alle tekst van een artikel (voor leestijd en controles). */
export function tekstVan(a: Artikel): string {
  const blok = (b: Blok): string =>
    "h2" in b ? b.h2 : "p" in b ? b.p : "tip" in b ? b.tip : "ul" in b ? b.ul.join(" ") : "ol" in b ? b.ol.join(" ") : [b.chat.hij, b.chat.fout ?? "", b.chat.jij].join(" ");
  return [a.intro, ...a.inhoud.map(blok)].join(" ");
}

export const leestijd = (a: Artikel) => Math.max(2, Math.round(tekstVan(a).split(/\s+/).length / 200));

export const gerelateerd = (a: Artikel) => a.gerelateerd.map(vindArtikel).filter((x): x is Artikel => !!x);

/** Interne links in de tekst: [tekst](/pad) */
export const linksIn = (a: Artikel) => [...tekstVan(a).matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
