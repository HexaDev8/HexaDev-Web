import { SITE_CONFIG } from "@/src/data/site-config";
import type {
  ContactFormPayload,
  ContactSubmissionResult,
  IContactSubmissionGateway,
} from "@/src/types/agency";

/**
 * Pure validation helper for project inquiry payloads.
 */
export function validateInquiryPayload(payload: ContactFormPayload): string | null {
  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    return "Please enter your name (at least 2 characters).";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(payload.email.trim())) {
    return "Please enter a valid email address.";
  }
  if (!payload.message.trim() || payload.message.trim().length < 10) {
    return "Please share a brief overview of your project (at least 10 characters).";
  }
  return null;
}

/**
 * Client-side inquiry gateway generating a deterministic reference code
 * and pre-filled mailto fallback while remaining swappable for an API gateway.
 */
export class ClientInquiryGateway implements IContactSubmissionGateway {
  async submitInquiry(payload: ContactFormPayload): Promise<ContactSubmissionResult> {
    const validationError = validateInquiryPayload(payload);
    if (validationError) {
      throw new Error(validationError);
    }

    const referenceId = `HD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const subject = encodeURIComponent(
      `[HexaDev Inquiry ${referenceId}] ${payload.serviceId} — ${payload.fullName.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${payload.fullName.trim()}\nEmail: ${payload.email.trim()}\nService: ${payload.serviceId}\n\nProject Brief:\n${payload.message.trim()}`
    );

    return {
      ok: true,
      referenceId,
      summary: `Thank you, ${payload.fullName.trim()}. Inquiry ${referenceId} is ready—our team will respond via ${SITE_CONFIG.email} or ${SITE_CONFIG.phoneDisplay}.`,
      mailtoHref: `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`,
    };
  }
}

export function createContactGateway(): IContactSubmissionGateway {
  return new ClientInquiryGateway();
}
