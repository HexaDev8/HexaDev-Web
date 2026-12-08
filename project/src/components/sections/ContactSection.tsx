"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { SERVICES_LIST } from "@/src/data/services";
import { SITE_CONFIG } from "@/src/data/site-config";
import { createContactGateway } from "@/src/services/contact-service";
import type {
  ContactSubmissionResult,
  IContactSubmissionGateway,
} from "@/src/types/agency";
import { ActionPillButton } from "@/src/components/ui/ActionPillButton";
import {
  CheckCircleIcon,
  MailIcon,
  PhoneIcon,
} from "@/src/components/ui/IconPrimitives";

interface ContactSectionProps {
  gateway?: IContactSubmissionGateway;
}

const defaultGateway = createContactGateway();

/**
 * "Get in Touch Today!" CTA and accessible project inquiry section.
 * Depends on IContactSubmissionGateway abstraction (DIP).
 */
export function ContactSection({ gateway = defaultGateway }: ContactSectionProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceId, setServiceId] = useState<string>(SERVICES_LIST[0].id);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await gateway.submitInquiry({
        fullName,
        email,
        serviceId,
        message,
      });
      setResult(response);
      setFullName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setResult(null);
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Please check your inquiry details and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto mt-16 w-full max-w-6xl px-4 pb-16 sm:mt-24 sm:px-6 sm:pb-20"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#152429] p-6 sm:rounded-[2.75rem] sm:p-10">
        <div
          className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-[#00A859]/18 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column: Heading, direct contact channels, and accessible form */}
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Get in Touch <span className="text-[#2BE086]">Today!</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A8B9BD] sm:text-base">
              Ready to launch your website, mobile application, Windows desktop
              tool, or brand visuals? Tell us what you are building and get a
              clear roadmap fast.
            </p>

            {/* Direct flyer contact channels */}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-[#0F1C20] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#00A859] hover:text-[#2BE086] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
              >
                <PhoneIcon className="size-4 text-[#00A859]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.emailHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-[#0F1C20] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#00A859] hover:text-[#2BE086] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
              >
                <MailIcon className="size-4 text-[#00A859]" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>

            <form
              onSubmit={handleSubmit}
              aria-labelledby="contact-heading"
              className="mt-6 space-y-4"
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold tracking-wide text-[#D5E3E0] uppercase"
                  >
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="min-h-12 rounded-2xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#6F8287] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold tracking-wide text-[#D5E3E0] uppercase"
                  >
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-12 rounded-2xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#6F8287] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-service"
                  className="text-xs font-semibold tracking-wide text-[#D5E3E0] uppercase"
                >
                  Service needed
                </label>
                <select
                  id="contact-service"
                  name="serviceId"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="min-h-12 rounded-2xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
                >
                  {SERVICES_LIST.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold tracking-wide text-[#D5E3E0] uppercase"
                >
                  Project brief <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Tell us about your website, mobile app, Windows tool, or design goals..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-24 rounded-2xl border border-white/15 bg-[#0F1C20] px-4 py-3 text-base text-white placeholder:text-[#6F8287] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <ActionPillButton
                  type="submit"
                  variant="emerald"
                  withArrowBadge
                  className={isSubmitting ? "opacity-75" : ""}
                >
                  {isSubmitting ? "Preparing Brief..." : "Send Project Inquiry"}
                </ActionPillButton>
                <span className="text-xs text-[#9BB0B4]">
                  24×7 Support • Fast Delivery Estimates
                </span>
              </div>

              {/* Accessible live region for validation errors and confirmation */}
              <div aria-live="polite" className="min-h-6">
                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-2.5 text-sm text-red-200"
                  >
                    {errorMsg}
                  </p>
                )}
                {result && (
                  <div
                    role="status"
                    className="flex flex-col gap-2 rounded-2xl border border-[#00A859]/50 bg-[#00A859]/15 p-4 text-sm text-[#E5FFF0]"
                  >
                    <p className="flex items-start gap-2 font-medium">
                      <CheckCircleIcon className="mt-0.5 size-4 shrink-0 text-[#2BE086]" />
                      <span>{result.summary}</span>
                    </p>
                    <div>
                      <a
                        href={result.mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#00A859] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#00944E]"
                      >
                        Open Pre-Filled Email Client
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Right column: Specialist visual matching reference CTA portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#0F1C20]">
              <Image
                src="/images/contact-specialist.jpg"
                alt="HexaDev Solutions architect ready to discuss your digital project"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-[#0F1C20]/85 p-4 backdrop-blur-md">
                <p className="text-xs font-bold tracking-wider text-[#2BE086] uppercase">
                  Direct Response Line
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Speak directly with a HexaDev engineer—no middlemen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
