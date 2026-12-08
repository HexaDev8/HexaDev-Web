import type { FooterColumn, NavItem } from "@/src/types/agency";

/**
 * Primary navigation links split cleanly for the centered-logo floating pill header.
 */
export const PRIMARY_NAV_LEFT: readonly NavItem[] = [
  { id: "about", label: "About Us", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
];

export const PRIMARY_NAV_RIGHT: readonly NavItem[] = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export const ALL_NAV_ITEMS: readonly NavItem[] = [
  ...PRIMARY_NAV_LEFT,
  ...PRIMARY_NAV_RIGHT,
  { id: "contact", label: "Contact", href: "#contact" },
];

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "#services" },
      { label: "Mobile App Development", href: "#services" },
      { label: "Windows Applications", href: "#services" },
      { label: "Graphic Designing", href: "#services" },
      { label: "Video Editing", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About HexaDev", href: "#about" },
      { label: "Selected Projects", href: "#projects" },
      { label: "Why Choose Us", href: "#capabilities" },
      { label: "Client Reviews", href: "#reviews" },
      { label: "Common Questions", href: "#faq" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "+94 70 441 7871", href: "tel:+94704417871" },
      { label: "hexadevsolutions@gmail.com", href: "mailto:hexadevsolutions@gmail.com" },
      { label: "Start a Project", href: "#contact" },
      { label: "AI Summary (llms.txt)", href: "/llms.txt" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
];
