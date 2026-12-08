import type {
  CapabilityCardItem,
  FaqItem,
  MetricItem,
  ProjectItem,
  TestimonialItem,
} from "@/src/types/agency";

export const HERO_METRICS: readonly MetricItem[] = [
  {
    id: "projects",
    value: "60+",
    label: "Projects Shipped",
    detail: "Web, Mobile & Windows",
  },
  {
    id: "disciplines",
    value: "5+",
    label: "Core Disciplines",
    detail: "Code, Design & Media",
  },
  {
    id: "delivery",
    value: "99%",
    label: "On-Time Delivery",
    detail: "Agile sprint execution",
  },
  {
    id: "support",
    value: "24×7",
    label: "Dedicated Support",
    detail: "Direct engineering care",
  },
];

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "retail-pos-suite",
    category: "Windows Application • Cloud Sync",
    title: "Apex Retail & Inventory Desktop Suite",
    summary:
      "Offline-first Windows desktop POS and multi-branch stock management platform with thermal receipt printing and live cloud analytics.",
    outcome: "3× faster checkout & real-time stock accuracy",
    techStack: ["C# .NET", "SQLite", "REST API", "Windows 11"],
    accentTag: "Windows App",
  },
  {
    id: "commerce-web-app",
    category: "Web Development • SEO & AEO",
    title: "NovaCare Booking & Healthcare Portal",
    summary:
      "High-speed Next.js web application with structured schema markup, accessible appointment booking, and sub-second page transitions.",
    outcome: "98 Lighthouse score & 2.4× organic inquiries",
    techStack: ["Next.js", "TypeScript", "Tailwind", "JSON-LD"],
    accentTag: "Web Platform",
  },
  {
    id: "fleet-mobile-app",
    category: "Mobile Application • Android & iOS",
    title: "SwiftTrack Delivery & Dispatch App",
    summary:
      "Cross-platform courier and customer tracking mobile app featuring live GPS status updates, proof-of-delivery capture, and instant alerts.",
    outcome: "4.9★ user rating across Android & iOS",
    techStack: ["React Native", "Firebase", "Maps SDK", "Push API"],
    accentTag: "Mobile App",
  },
];

export const CAPABILITY_CARDS: readonly CapabilityCardItem[] = [
  {
    id: "cap-web",
    badge: "01 • Engineering",
    title: "Web Development",
    roleOrPillar: "Full-Stack & SEO Architecture",
    description:
      "Modular React, Next.js, and TypeScript builds engineered with SOLID principles, Core Web Vitals speed, and clean semantic HTML.",
    iconKey: "web",
  },
  {
    id: "cap-mobile",
    badge: "02 • Mobility",
    title: "Mobile Applications",
    roleOrPillar: "iOS & Android Experiences",
    description:
      "Responsive cross-platform apps designed for smooth thumb-friendly ergonomics, offline resilience, and secure API integration.",
    iconKey: "mobile",
  },
  {
    id: "cap-windows",
    badge: "03 • Desktop",
    title: "Windows Software",
    roleOrPillar: "Enterprise & POS Systems",
    description:
      "Reliable native Windows applications tailored for operations, billing, hardware peripherals, and high-speed local workflows.",
    iconKey: "windows",
  },
  {
    id: "cap-design",
    badge: "04 • Visual Craft",
    title: "Graphic & UI/UX Design",
    roleOrPillar: "Unique Brand Systems",
    description:
      "Distinctive visual identity systems, flyers, product interfaces, and brand guidelines that make businesses instantly memorable.",
    iconKey: "design",
  },
  {
    id: "cap-video",
    badge: "05 • Storytelling",
    title: "Video Editing & Motion",
    roleOrPillar: "High-Retention Media",
    description:
      "Sharp promotional cuts, animated UI explainers, and motion branding built for launches, social feeds, and investor decks.",
    iconKey: "video",
  },
  {
    id: "cap-support",
    badge: "06 • Reliability",
    title: "24×7 Support & Speed",
    roleOrPillar: "Fast Delivery Guarantee",
    description:
      "Direct communication with builders, transparent sprint milestones, and round-the-clock post-launch technical support.",
    iconKey: "support",
  },
];

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "rev-1",
    author: "Kasun Perera",
    role: "Operations Director",
    company: "LankaFresh Distributors",
    rating: 5,
    quote:
      "HexaDev built both our custom Windows billing software and our customer web portal ahead of schedule. Whenever we needed an adjustment, their 24/7 support team responded within minutes.",
    projectType: "Windows App + Web Portal",
  },
  {
    id: "rev-2",
    author: "Nadia Fernando",
    role: "Founder",
    company: "Velora Studio",
    rating: 5,
    quote:
      "From brand graphics and launch reels to a blazing-fast website, HexaDev truly lives up to 'Create the creativity.' Our online inquiries doubled in the first month.",
    projectType: "Web Design + Brand & Video",
  },
  {
    id: "rev-3",
    author: "Rohan Silva",
    role: "Product Lead",
    company: "QuickMove Logistics",
    rating: 5,
    quote:
      "Their mobile app architecture is rock-solid. Clean code, intuitive mobile UI, and reliable real-time tracking that our drivers picked up on day one.",
    projectType: "Mobile Application (iOS & Android)",
  },
];

export const TICKER_TAGS: readonly string[] = [
  "Web Development",
  "Mobile App Development",
  "Windows Applications",
  "UI/UX & Web Designing",
  "Graphic Designing",
  "Video Editing",
  "SEO & AEO Ready",
  "24×7 Support",
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-services",
    question: "What services does HexaDev Solutions provide?",
    answer:
      "HexaDev Solutions (HexaDev) provides end-to-end digital engineering and creative services: custom web development and web designing, iOS and Android mobile application development, Windows desktop applications, graphic designing, and professional video editing.",
  },
  {
    id: "faq-mobile",
    question: "Does HexaDev build mobile applications for both Android and iOS?",
    answer:
      "Yes. We develop cross-platform mobile applications for Android and iOS using modern frameworks like React Native and Flutter, complete with cloud backends, authentication, push notifications, and store deployment.",
  },
  {
    id: "faq-windows",
    question: "Can HexaDev develop custom Windows applications for businesses?",
    answer:
      "Yes. We engineer custom Windows desktop applications—including point-of-sale (POS), inventory management, billing, and internal enterprise dashboards—designed for fast offline and cloud-synced operation.",
  },
  {
    id: "faq-delivery",
    question: "How fast does HexaDev deliver projects and what support is offered?",
    answer:
      "We work in focused agile sprints for fast delivery—typically 2 to 4 weeks for marketing websites and creative suites, and phased milestones for mobile or Windows apps—backed by 24×7 dedicated technical support.",
  },
  {
    id: "faq-contact",
    question: "How can I contact HexaDev Solutions to start a project?",
    answer:
      "You can reach HexaDev Solutions directly by phone at +94 70 441 7871, by email at hexadevsolutions@gmail.com, or by submitting the project inquiry form in the Contact section of this website.",
  },
];
