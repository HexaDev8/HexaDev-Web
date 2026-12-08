import { FAQ_ITEMS } from "@/src/data/showcase";
import { SERVICES_LIST } from "@/src/data/services";
import { SITE_CONFIG } from "@/src/data/site-config";

/**
 * Builds schema.org JSON-LD graph for SEO, AEO (Answer Engine Optimization),
 * and GEO (Generative Engine Optimization).
 */
export function buildAgencyJsonLdGraph() {
  const baseUrl = SITE_CONFIG.siteUrl;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${baseUrl}/#organization`,
        name: SITE_CONFIG.legalName,
        alternateName: [...SITE_CONFIG.alternateNames],
        url: baseUrl,
        logo: `${baseUrl}/images/hexadev-logo.png`,
        image: `${baseUrl}/opengraph-image`,
        slogan: SITE_CONFIG.tagline,
        description: SITE_CONFIG.heroSummary,
        email: SITE_CONFIG.email,
        telephone: "+94704417871",
        areaServed: "Worldwide",
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: {
            "@type": "ContactPoint",
            telephone: "+94704417871",
            contactType: "customer support",
            availableLanguage: ["English"],
            hoursAvailable: "Mo-Su 00:00-23:59",
          },
        },
        knowsAbout: [
          "Web Development",
          "Web Designing",
          "Mobile Application Development",
          "Windows Desktop Application Development",
          "UI/UX Design",
          "Graphic Designing",
          "Video Editing",
          "Search Engine Optimization",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "HexaDev Digital & Creative Services",
          itemListElement: SERVICES_LIST.map((service, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              provider: { "@id": `${baseUrl}/#organization` },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: `${SITE_CONFIG.legalName} (${SITE_CONFIG.brandName})`,
        description: SITE_CONFIG.heroSummary,
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
