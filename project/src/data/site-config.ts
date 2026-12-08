/**
 * Centralized brand identity, contact channels, and SEO/AEO/GEO metadata for HexaDev Solutions.
 */
export const SITE_CONFIG = {
  brandName: "HexaDev",
  legalName: "HexaDev Solutions",
  alternateNames: ["HexaDev", "HexaDev Solutions", "Hexa Dev Solutions"],
  tagline: "Create the creativity",
  heroHeadlineTop: "Empowering Brands",
  heroHeadlineBottom: "Through Digital & Creative Solutions",
  heroSummary:
    "HexaDev Solutions engineers high-speed web applications, mobile apps, Windows software, graphic design systems, and video production—built for scale with 24×7 support.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hexadevsolutions.com",
  email: "hexadevsolutions@gmail.com",
  phoneDisplay: "+94 70 441 7871",
  phoneHref: "tel:+94704417871",
  emailHref: "mailto:hexadevsolutions@gmail.com",
  locationCountry: "LK",
  locationLabel: "Sri Lanka • Serving Clients Worldwide",
  pillars: ["Unique", "Fast Delivery", "24x7 Support"] as const,
  keywords: [
    "HexaDev",
    "HexaDev Solutions",
    "Web Development Sri Lanka",
    "Mobile Application Development",
    "Web Designing",
    "Windows Application Development",
    "Graphic Designing",
    "Video Editing",
    "Next.js Agency",
    "Custom Software Engineering",
  ],
} as const;
