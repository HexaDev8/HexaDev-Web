/**
 * Segregated domain contracts for the HexaDev Solutions website.
 * Follows the Interface Segregation Principle (ISP) so each UI component
 * depends only on the exact data shape it requires.
 */

export type ActionVariant = "emerald" | "dark" | "outline-dark" | "outline-light" | "white";

export type BrandLogoVariant = "light" | "dark" | "emerald-surface";

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface FooterLink {
  readonly label: string;
  readonly href: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

export interface MetricItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface ServiceHighlight {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly tone: "dark" | "emerald";
}

export interface ServiceItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly stack: readonly string[];
  readonly turnaround: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly outcome: string;
  readonly techStack: readonly string[];
  readonly accentTag: string;
}

export interface CapabilityCardItem {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly roleOrPillar: string;
  readonly description: string;
  readonly iconKey: "web" | "mobile" | "windows" | "design" | "video" | "support";
}

export interface TestimonialItem {
  readonly id: string;
  readonly author: string;
  readonly role: string;
  readonly company: string;
  readonly rating: number;
  readonly quote: string;
  readonly projectType: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface ContactFormPayload {
  readonly fullName: string;
  readonly email: string;
  readonly serviceId: string;
  readonly message: string;
}

export interface ContactSubmissionResult {
  readonly ok: boolean;
  readonly referenceId: string;
  readonly summary: string;
  readonly mailtoHref: string;
}

/**
 * Dependency Inversion (DIP) abstraction for inquiry submission.
 * Allows swapping a client-side mailto/preview gateway for a REST or Server Action backend.
 */
export interface IContactSubmissionGateway {
  submitInquiry(payload: ContactFormPayload): Promise<ContactSubmissionResult>;
}
