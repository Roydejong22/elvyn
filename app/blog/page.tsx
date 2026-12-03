import type { Metadata } from "next";
import Link from "next/link";
import { ProductCta } from "@/components/blog/ProductCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { clusters, leestijd, perCluster, type Cluster } from "@/lib/blog";
import { abs, kruimelpad, organisatie } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog: communiceren met je narcistische ex",
  description:
    "Praktische artikelen over communiceren met een narcistische ex, co-ouderschap, de grey rock- en BIFF-methode en een sterk dossier. Met voorbeeldberichten.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog – ClearReply", url: "/blog", images: ["/mockup.webp"] },
};

const volgorde: Cluster[] = ["communicatie", "co-ouderschap", "dossier", "rust"];

export default function Blog() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Blog", "@id": abs("/blog#blog"), name: "Blog – ClearReply", url: abs("/blog"), publisher: organisatie },
            kruimelpad([["Home", "/"], ["Blog", "/blog"]]),
          ],
        }}
      />
      <Nav />
      <main className="blog">
        <section className="blog-head">
          <div className="wrap narrow center">
            <span className="kicker">Blog</span>
            <h1>Rustig communiceren met je ex</h1>
            <p className="lead">
              Praktische gidsen en voorbeeldberichten. Voor moeders met een narcistische of moeilijke ex-partner.
            </p>
          </div>
        </section>
        {volgorde.map((c) => (
          <section className="blog-cluster" key={c} id={c}>
            <div className="wrap">
              <div className="section-head">
                <h2>{clusters[c].naam}</h2>
                <p className="lead">{clusters[c].intro}</p>
              </div>
              <div className="blog-grid">
                {perCluster(c).map((a) => (
                  <Link className={a.pijler ? "blog-card pijler" : "blog-card"} href={`/blog/${a.slug}`} key={a.slug}>
                    {a.pijler && <span className="blog-badge">Begin hier</span>}
                    <h3>{a.titel}</h3>
                    <p>{a.beschrijving}</p>
                    <span className="blog-meta">{leestijd(a)} min lezen</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}
        <section className="blog-cluster">
          <div className="wrap">
            <ProductCta />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
