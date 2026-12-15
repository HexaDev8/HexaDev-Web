"use client";

import { useEffect, useRef } from "react";
import { ALL_NAV_ITEMS, PRIMARY_NAV_LEFT, PRIMARY_NAV_RIGHT } from "@/src/data/navigation";
import { SITE_CONFIG } from "@/src/data/site-config";
import { BrandLogo } from "@/src/components/ui/BrandLogo";
import {
  ArrowUpRightIcon,
  MenuHamburgerIcon,
} from "@/src/components/ui/IconPrimitives";

/**
 * Responsive floating pill navigation bar:
 * - Mobile / Tablet (< lg): Clean 2-slot header with centered/aligned BrandLogo and
 *   circular emerald hamburger icon opening a native top-layer popover menu.
 * - Desktop (lg+): Balanced 3-column grid keeping the HexaDev logo dead-center.
 */
export function Navbar() {
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      import("@oddbird/popover-polyfill").catch(() => {
        // Native anchor navigation remains functional
      });
    }
  }, []);

  const handleMobileLinkClick = () => {
    const menuEl = mobileMenuRef.current;
    if (
      menuEl &&
      menuEl.matches(":popover-open") &&
      typeof menuEl.hidePopover === "function"
    ) {
      menuEl.hidePopover();
    }
  };

  return (
    <header className="site-header mx-auto w-full max-w-6xl">
      <div className="flex items-center justify-between gap-3 rounded-full bg-[#132227] px-4 py-2 text-white shadow-[0_14px_34px_-14px_rgba(19,34,39,0.55)] sm:px-6 sm:py-2.5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left desktop nav group */}
        <ul
          className="hidden items-center gap-1 lg:flex lg:justify-self-start"
          aria-label="Primary left"
        >
          {PRIMARY_NAV_LEFT.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#D5E1DF] transition-colors hover:bg-white/8 hover:text-[#2BE086] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Brand identity: left-aligned on mobile, dead-center on desktop */}
        <a
          href="#top"
          aria-label={`${SITE_CONFIG.legalName} Home`}
          className="inline-flex shrink-0 items-center justify-center rounded-full px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] lg:justify-self-center"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Primary nav landmark: hamburger popover on mobile, inline links on desktop */}
        <nav
          className="flex items-center gap-2 lg:justify-self-end"
          aria-label="Primary"
        >
          {/* Mobile / Tablet hamburger icon trigger */}
          <button
            type="button"
            className="menu-button inline-flex size-11 items-center justify-center rounded-full bg-[#00A859] text-white transition-colors hover:bg-[#00944E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
            popoverTarget="hexadev-mobile-menu"
            popoverTargetAction="toggle"
            aria-controls="hexadev-mobile-menu"
            aria-label="Open navigation menu"
          >
            <MenuHamburgerIcon className="size-5" />
          </button>

          {/* Mobile / Tablet native popover menu */}
          <div
            id="hexadev-mobile-menu"
            ref={mobileMenuRef}
            popover="auto"
            className="site-menu lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {ALL_NAV_ITEMS.map((item) => {
                const isContact = item.id === "contact";
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={handleMobileLinkClick}
                      className={
                        isContact
                          ? "mt-1 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#00A859] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#00944E]"
                          : "inline-flex min-h-11 w-full items-center rounded-xl px-3.5 py-2 text-sm font-medium text-[#E5EFEA] transition-colors hover:bg-[#00A859]/18 hover:text-white"
                      }
                    >
                      <span>{item.label}</span>
                      {isContact && <ArrowUpRightIcon className="size-3.5" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Desktop right nav group */}
          <ul className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV_RIGHT.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#D5E1DF] transition-colors hover:bg-white/8 hover:text-[#2BE086] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#00A859] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#00944E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Contact</span>
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
