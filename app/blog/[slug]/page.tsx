import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlokView, Inline } from "@/components/blog/Inhoud";
import { ProductCta } from "@/components/blog/ProductCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { artikelen, clusters, gerelateerd, leestijd, vindArtikel } from "@/lib/blog";
import { SITE, abs, kruimelpad, organisatie } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return artikelen.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = vindArtikel((await params).slug);
  if (!a) return {};
  return {
    title: a.metaTitel,
    description: a.beschrijving,
    alternates: { canonical: `/blog/${a.slug}` },
    authors: [{ name: SITE.auteur }],
    openGraph: {
      type: "article",
      title: a.titel,
      description: a.beschrijving,
      url: `/blog/${a.slug}`,
      publishedTime: a.gepubliceerd,
      modifiedTime: a.bijgewerkt,
      authors: [SITE.auteur],
      images: ["/mockup.webp"],
    },
  };
}

const datumNL = (d: string) => new Date(d).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

export default async function ArtikelPagina({ params }: Props) {
  const a = vindArtikel((await params).slug);
  if (!a) notFound();

  // productblok na ongeveer 40% van de inhoud, direct vóór een tussenkop
  const kop = a.inhoud.findIndex((b, i) => i >= a.inhoud.length * 0.4 && "h2" in b);
  const midden = kop > 0 ? kop : Math.floor(a.inhoud.length / 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: a.titel,
              description: a.beschrijving,
              image: SITE.afbeelding,
              datePublished: a.gepubliceerd,
              dateModified: a.bijgewerkt,
              inLanguage: "nl-NL",
              mainEntityOfPage: abs(`/blog/${a.slug}`),
              author: { "@type": "Person", name: SITE.auteur, url: abs("/") },
              publisher: organisatie,
              keywords: a.zoekwoord,
            },
            kruimelpad([["Home", "/"], ["Blog", "/blog"], [a.titel, `/blog/${a.slug}`]]),
          ],
        }}
      />
      <Nav />
      <main>
        <article className="art">
          <div className="wrap narrow">
            <nav className="crumbs" aria-label="Kruimelpad">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/blog">Blog</Link>{" "}
              <span aria-hidden="true">/</span> <Link href={`/blog#${a.cluster}`}>{clusters[a.cluster].naam}</Link>
            </nav>
            <h1>{a.titel}</h1>
            <p className="art-meta">
              Door {SITE.auteur} · <time dateTime={a.bijgewerkt}>{datumNL(a.bijgewerkt)}</time> · {leestijd(a)} min lezen
            </p>
            <p className="art-intro">
              <Inline tekst={a.intro} />
            </p>
            <div className="art-body">
              {a.inhoud.map((b, i) => (
                <div key={i} className="art-blok">
                  {i === midden && <ProductCta variant="midden" />}
                  <BlokView blok={b} />
                </div>
              ))}
            </div>
            <ProductCta />
            <p className="art-disclaimer">
              ClearReply is een communicatiehulpmiddel en geen vervanging voor persoonlijk juridisch,
              psychologisch of medisch advies.
            </p>
          </div>
        </article>
        <section className="art-related">
          <div className="wrap">
            <h2>Lees ook</h2>
            <div className="blog-grid">
              {gerelateerd(a).map((g) => (
                <Link className="blog-card" href={`/blog/${g.slug}`} key={g.slug}>
                  <h3>{g.titel}</h3>
                  <p>{g.beschrijving}</p>
                  <span className="blog-meta">{leestijd(g)} min lezen</span>
                </Link>
              ))}
            </div>
            <p className="center" style={{ marginTop: 32 }}>
              <Link href="/blog">Alle artikelen bekijken</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
