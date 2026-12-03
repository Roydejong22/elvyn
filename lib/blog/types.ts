/* Blogartikelen als gegevens. In tekst kun je gebruiken:
   **vet**  en  [linktekst](/blog/slug)  of  [linktekst](/)  (het product). */

export type Blok =
  | { h2: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { chat: { label?: string; hij: string; fout?: string; jij: string } }
  | { tip: string };

export type Cluster = "communicatie" | "co-ouderschap" | "dossier" | "rust";

export const clusters: Record<Cluster, { naam: string; intro: string }> = {
  communicatie: {
    naam: "Communiceren met je ex",
    intro: "Methodes en voorbeelden om kalm, kort en zakelijk te antwoorden.",
  },
  "co-ouderschap": {
    naam: "Co-ouderschap en kinderen",
    intro: "Afspraken, overdrachten en de kinderen buiten het conflict houden.",
  },
  dossier: {
    naam: "Dossier, geld en recht",
    intro: "Bewijs vastleggen, alimentatie bespreken en slim communiceren.",
  },
  rust: {
    naam: "Rust en zelfzorg",
    intro: "Je eigen rust bewaken, ook als hij blijft uitlokken.",
  },
};

export type Artikel = {
  slug: string;
  /** H1 op de pagina */
  titel: string;
  /** <title> in Google, kort houden (max ~45 tekens; " | ClearReply.nl" komt erachter) */
  metaTitel: string;
  /** meta description, max ~155 tekens */
  beschrijving: string;
  /** hoofdzoekwoord */
  zoekwoord: string;
  cluster: Cluster;
  pijler?: boolean;
  gepubliceerd: string;
  bijgewerkt: string;
  /** 3 gerelateerde artikelen (slugs) */
  gerelateerd: string[];
  intro: string;
  inhoud: Blok[];
};
