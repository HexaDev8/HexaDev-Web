import type { ServiceHighlight, ServiceItem } from "@/src/types/agency";

/**
 * Core engineering and creative offerings combining full-stack Web/Mobile development
 * with the flyer's creative & Windows desktop suite.
 */
export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    id: "web-development",
    indexLabel: "01",
    title: "Web Development & Design",
    shortTitle: "Web Dev & Design",
    summary:
      "Fast, SEO-engineered websites, SaaS dashboards, and e-commerce platforms built with clean SOLID architecture, responsive layouts, and modern Next.js performance.",
    deliverables: [
      "Custom Next.js & React Apps",
      "SEO, AEO & GEO Optimization",
      "Responsive UI/UX Systems",
      "API & Cloud Integrations",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    turnaround: "Fast 2–4 week sprints",
    imageSrc: "/images/service-showcase.jpg",
    imageAlt: "HexaDev web application interface with emerald dark-mode design",
  },
  {
    id: "mobile-apps",
    indexLabel: "02",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    summary:
      "Native-feel Android and iOS mobile applications engineered for smooth 60fps interactions, offline reliability, push notifications, and secure cloud sync.",
    deliverables: [
      "Android & iOS Cross-Platform",
      "Real-Time Cloud Sync",
      "Secure Auth & Payments",
      "App Store & Play Store Launch",
    ],
    stack: ["React Native", "Flutter", "Firebase", "REST / GraphQL"],
    turnaround: "Rapid MVP to Store",
    imageSrc: "/images/service-showcase.jpg",
    imageAlt: "Mobile application development showcase on dark studio display",
  },
  {
    id: "windows-apps",
    indexLabel: "03",
    title: "Windows Applications",
    shortTitle: "Windows Apps",
    summary:
      "Custom desktop software for Windows built for retail POS, inventory management, clinic operations, and high-throughput internal business workflows.",
    deliverables: [
      "Custom Desktop Software",
      "POS & Inventory Systems",
      "Local & Cloud Database Sync",
      "Automated Installer & Updates",
    ],
    stack: [".NET / C#", "Electron", "SQLite / SQL Server", "WinUI"],
    turnaround: "Tailored business deployment",
    imageSrc: "/images/service-showcase.jpg",
    imageAlt: "Windows desktop application dashboard built by HexaDev Solutions",
  },
  {
    id: "graphic-design",
    indexLabel: "04",
    title: "Graphic Designing & Brand UI",
    shortTitle: "Graphic Design",
    summary:
      "Distinctive visual identities, promotional flyers, social media kits, and product UI designs crafted around your brand story and conversion goals.",
    deliverables: [
      "Brand Identity & Logos",
      "Marketing Flyers & Print",
      "UI/UX Wireframes & Figma",
      "Social Media Campaign Kits",
    ],
    stack: ["Figma", "Illustrator", "Photoshop", "Design Tokens"],
    turnaround: "48–72 hour creative drafts",
    imageSrc: "/images/about-team.jpg",
    imageAlt: "HexaDev creative design team collaborating on brand graphics",
  },
  {
    id: "video-editing",
    indexLabel: "05",
    title: "Video Editing & Motion",
    shortTitle: "Video Editing",
    summary:
      "Crisp product launch reels, corporate explainers, motion graphics, and color-graded promotional videos engineered to capture attention across every screen.",
    deliverables: [
      "Product Launch Promos",
      "Motion Graphics & Titles",
      "Social Reels & YouTube Edits",
      "Color Grading & Audio Mix",
    ],
    stack: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    turnaround: "Fast turnaround cuts",
    imageSrc: "/images/about-team.jpg",
    imageAlt: "Video editing and creative post-production at HexaDev",
  },
];

export const SERVICE_HIGHLIGHTS: readonly ServiceHighlight[] = [
  {
    id: "process",
    eyebrow: "Ever wondered how our engineering workflow runs?",
    title: "See how we work",
    ctaLabel: "Explore projects",
    href: "#projects",
    tone: "dark",
  },
  {
    id: "expert",
    eyebrow: "Looking for dedicated developers & creatives for your launch?",
    title: "Meet our expert",
    ctaLabel: "Start your project",
    href: "#contact",
    tone: "emerald",
  },
];
