"use client";

import { useEffect, useRef, useState } from "react";
import {
  ALL_NAV_ITEMS,
  PRIMARY_NAV_LEFT,
} from "@/src/data/navigation";
import { SITE_CONFIG } from "@/src/data/site-config";
import { BrandLogo } from "@/src/components/ui/BrandLogo";
import {
  ArrowUpRightIcon,
  MenuHamburgerIcon,
} from "@/src/components/ui/IconPrimitives";

/**
 * Adaptive pill navigation bar following Modern Web Guidance:
 * - Single <nav> landmark with native Popover API on narrow viewports
 * - ResizeObserver checks natural inline row fit rather than fragile fixed breakpoints
 * - Fallback toggle for browsers without native Popover support
 */
export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [isWide, setIsWide] = useState(true);
  const [isMeasuring, setIsMeasuring] = useState(false);

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      import("@oddbird/popover-polyfill").catch(() => {
        // Native fallback remains operable via anchor scrolling
      });
    }
  }, []);

  useEffect(() => {
    const headerEl = headerRef.current;
    const innerEl = innerRef.current;
    const menuEl = menuRef.current;
    if (!headerEl || !innerEl || !menuEl) return;

    let lastMeasuredWidth = headerEl.clientWidth;
    let rafId = 0;

    const measureLayout = (forceMeasure: boolean) => {
      const currentWidth = headerEl.clientWidth;
      if (!forceMeasure && !isWide && currentWidth <= lastMeasuredWidth) {
        return;
      }
      lastMeasuredWidth = currentWidth;

      const wasOpen = menuEl.matches(":popover-open");
      if (wasOpen && typeof menuEl.hidePopover === "function") {
        menuEl.hidePopover();
      }

      setIsMeasuring(true);
      headerEl.classList.add("is-wide");
      menuEl.removeAttribute("popover");

      const fitsInline = innerEl.scrollWidth <= innerEl.clientWidth + 2;
      setIsWide(fitsInline);

      if (fitsInline) {
        headerEl.classList.add("is-wide");
        menuEl.removeAttribute("popover");
      } else {
        headerEl.classList.remove("is-wide");
        menuEl.setAttribute("popover", "auto");
        if (wasOpen && typeof menuEl.showPopover === "function") {
          menuEl.showPopover();
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setIsMeasuring(false));
    };

    measureLayout(true);

    const observer = new ResizeObserver(() => measureLayout(true));
    observer.observe(headerEl);
    observer.observe(menuEl);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [isWide]);

  const handleMobileLinkClick = () => {
    const menuEl = menuRef.current;
    if (menuEl && menuEl.matches(":popover-open") && typeof menuEl.hidePopover === "function") {
      menuEl.hidePopover();
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header mx-auto w-full max-w-6xl ${isWide ? "is-wide" : ""} ${
        isMeasuring ? "is-measuring" : ""
      }`}
    >
      <div
        ref={innerRef}
        className="header-inner flex items-center justify-between gap-4 rounded-full bg-[#132227] px-4 py-2.5 text-white shadow-[0_14px_34px_-14px_rgba(19,34,39,0.55)] sm:px-6"
      >
        {/* Left desktop nav group */}
        <ul className="hidden items-center gap-1 lg:flex" aria-label="Primary left">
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

        {/* Centered brand identity */}
        <a
          href="#top"
          aria-label={`${SITE_CONFIG.legalName} Home`}
          className="inline-flex shrink-0 items-center rounded-full px-2 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859]"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Primary nav landmark containing adaptive wide list / mobile popover */}
        <nav className="site-nav flex items-center gap-2" aria-label="Primary">
          <button
            type="button"
            className="menu-button inline-flex min-h-11 items-center gap-2 rounded-full bg-[#00A859] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#00944E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            popoverTarget="hexadev-site-menu"
            popoverTargetAction="toggle"
            aria-controls="hexadev-site-menu"
          >
            <MenuHamburgerIcon className="size-4" />
            <span>Menu</span>
          </button>

          <ul
            id="hexadev-site-menu"
            ref={menuRef}
            className="site-menu"
          >
            {/* Mobile-only full link list inside popover; desktop shows right links */}
            {ALL_NAV_ITEMS.map((item) => {
              const isLeftItem = PRIMARY_NAV_LEFT.some((left) => left.id === item.id);
              const isContact = item.id === "contact";

              if (isLeftItem) {
                return (
                  <li key={item.id} className="lg:hidden">
                    <a
                      href={item.href}
                      onClick={handleMobileLinkClick}
                      className="inline-flex min-h-11 w-full items-center rounded-xl px-3.5 py-2 text-sm font-medium text-[#E5EFEA] transition-colors hover:bg-[#00A859]/18 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleMobileLinkClick}
                    className={
                      isContact
                        ? "inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#00A859] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#00944E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:w-auto"
                        : "inline-flex min-h-10 w-full items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#D5E1DF] transition-colors hover:bg-white/8 hover:text-[#2BE086] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A859] lg:w-auto"
                    }
                  >
                    <span>{item.label}</span>
                    {isContact && <ArrowUpRightIcon className="size-3.5" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
