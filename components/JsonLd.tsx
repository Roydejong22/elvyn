/** Gestructureerde data (schema.org) voor Google. "<" wordt ge-escaped tegen XSS (zie Next.js JSON-LD-gids). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
