"use client";

import { useState, type FormEvent } from "react";
import { FOOTER_COLUMNS } from "@/src/data/navigation";
import { SITE_CONFIG } from "@/src/data/site-config";
import type { FooterColumn } from "@/src/types/agency";
import { BrandLogo } from "@/src/components/ui/BrandLogo";
import { HexagonIcon } from "@/src/components/ui/IconPrimitives";

function FooterLinkColumn({ column }: { column: FooterColumn }) {
  return (
    <div>
      <h3 className="text-xs font-bold tracking-widest text-[#DCFFEB] uppercase">
        {column.title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {column.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-[#132227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterNewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div>
      <h3 className="text-xs font-bold tracking-widest text-[#DCFFEB] uppercase">
        Stay Updated
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/90">
        Receive product engineering tips, launch updates, and creative insights
        from HexaDev.
      </p>
      <form
        onSubmit={handleSubscribe}
        aria-label="Newsletter subscription"
        className="mt-4 flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-newsletter-email"
          name="newsletterEmail"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (subscribed) setSubscribed(false);
          }}
          className="min-h-12 flex-1 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-base text-white placeholder:text-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
        <button
          type="submit"
          className="min-h-12 shrink-0 rounded-full bg-[#132227] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E333A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          Subscribe
        </button>
      </form>
      <p aria-live="polite" className="mt-2 min-h-5 text-xs font-semibold text-white">
        {subscribed ? "Subscribed! Thanks for following HexaDev Solutions." : ""}
      </p>
    </div>
  );
}

/**
 * Full-width rounded emerald footer matching the reference agency footer design
 * using HexaDev's brand green (#00A859) and dark slate accents (#132227).
 */
export function FooterSection() {
  return (
    <footer className="mt-4 rounded-t-[2.25rem] bg-[#00A859] text-white sm:rounded-t-[3.25rem]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/25 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label="Back to top of HexaDev Solutions"
              className="inline-flex items-center"
            >
              <BrandLogo variant="emerald-surface" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/95">
              {SITE_CONFIG.legalName} — {SITE_CONFIG.tagline}. Web development,
              mobile apps, Windows applications, graphic design, and video
              editing with 24×7 support.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SITE_CONFIG.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1 rounded-full bg-[#132227]/20 px-3 py-1 text-xs font-semibold text-white"
                >
                  <HexagonIcon className="size-3" />
                  <span>{pillar}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_COLUMNS.map((col) => (
              <FooterLinkColumn key={col.title} column={col} />
            ))}
          </div>

          <div className="lg:col-span-3">
            <FooterNewsletterForm />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/90 sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p className="font-medium">
            Unique • Fast Delivery • 24×7 Support
          </p>
        </div>
      </div>
    </footer>
  );
}
