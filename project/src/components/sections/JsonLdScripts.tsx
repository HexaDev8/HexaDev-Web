import { buildAgencyJsonLdGraph } from "@/src/services/structured-data";

/**
 * Server component rendering schema.org JSON-LD graph for search engines and AI crawlers.
 */
export function JsonLdScripts() {
  const jsonLd = buildAgencyJsonLdGraph();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
