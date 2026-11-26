"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Download } from "lucide-react";
import { SOCIAL_LINKS, SocialIcon } from "@/components/social";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  bold?: boolean;
  /** When set, the link downloads the file and saves it under this name */
  download?: string;
}

export interface NavbarProps {
  name?: string;
  logoSrc?: string;
  navLinks?: NavItem[];
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

const defaultNavLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "My Products", href: "/products" },
  { label: "About me", href: "/about" },
  {
    label: "Download CV",
    href: "/images/Tenura%20Resume%20.pdf.pdf", // file in public/images
    download: "Tenura-Wijesooriya-CV.pdf", // name the file is saved as
    bold: true,
  },
];

export default function Navbar({
  name = "Tenura Wijesooriya",
  logoSrc = "/images/logo.png",
  navLinks: navLinksProp = defaultNavLinks,
  ctaText = "Let's work together",
  ctaHref = "#contact",
  onCtaClick,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // While the drawer is open: lock page scroll and close on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  // Mark the link for the current page as active (unless set explicitly)
  const navLinks = navLinksProp.map((item) => ({
    ...item,
    active: item.active ?? item.href === pathname,
  }));

  // Downloads (e.g. the CV) use a plain <a download>; page links use Next's <Link>
  const renderNavLink = (
    item: NavItem,
    props: { className: string; children: React.ReactNode; onClick?: () => void; tabIndex?: number }
  ) =>
    item.download ? (
      <a key={item.label} href={item.href} download={item.download} {...props} />
    ) : (
      <Link key={item.label} href={item.href} {...props} />
    );

  const desktopCtaClass =
    "group inline-flex items-center gap-1.5 bg-[#09164f] text-white text-[13px] font-semibold px-4 py-2 rounded-full hover:bg-[#0d1f6e] transition-all duration-200 shadow-sm active:scale-95 whitespace-nowrap";

  const renderCta = (className: string, iconSizeClass: string, onAfterClick?: () => void) =>
    onCtaClick ? (
      <button
        type="button"
        onClick={() => {
          onCtaClick();
          onAfterClick?.();
        }}
        className={`${className} cursor-pointer`}
      >
        <span>{ctaText}</span>
        <ArrowRight className={`${iconSizeClass} transition-transform duration-200 group-hover:translate-x-0.5`} />
      </button>
    ) : (
      <Link href={ctaHref} onClick={onAfterClick} className={className}>
        <span>{ctaText}</span>
        <ArrowRight className={`${iconSizeClass} transition-transform duration-200 group-hover:translate-x-0.5`} />
      </Link>
    );

  return (
    <header className="w-full bg-white text-black font-['Inter',Arial,sans-serif]">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        <div className="flex items-center justify-between gap-3 py-4 sm:py-6 lg:py-8">
          {/* Brand Logo */}
          <div className="flex items-center min-w-0">
            <Link
              href="/"
              className="flex items-center hover:opacity-90 transition-opacity"
            >
              <Image
                src={logoSrc}
                alt={name || "Logo"}
                width={360}
                height={100}
                priority
                className="h-10 sm:h-16 md:h-20 lg:h-24 w-auto max-w-[140px] sm:max-w-none object-contain object-left"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5">
            {navLinks.map((item) =>
              renderNavLink(item, {
                className: `text-[15px] px-4 py-1.5 rounded-full transition-colors ${item.active
                  ? "font-semibold text-black bg-zinc-100"
                  : item.bold
                    ? "font-bold text-black hover:opacity-80"
                    : "font-medium text-zinc-700 hover:text-black"
                  }`,
                children: item.label,
              })
            )}
          </nav>

          {/* Desktop Social Icons + CTA Button */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            <ul className="hidden lg:flex items-center gap-1.5" aria-label="Social links">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} on ${link.label}`}
                    title={link.label}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-zinc-200 text-zinc-700 hover:bg-[#09164f] hover:border-[#09164f] hover:text-white transition-colors"
                  >
                    <SocialIcon name={link.icon} className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
            {renderCta(desktopCtaClass, "w-3.5 h-3.5")}
          </div>

          {/* Mobile Menu Action & Hamburger */}
          <div className="md:hidden flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-black hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

      </div>

      {/* ===================== Mobile Drawer (slides in from the right) ===================== */}
      <div
        className={`md:hidden fixed inset-0 z-[100] overflow-hidden ${mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Blurred backdrop — tap to close */}
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 w-full h-full bg-black/25 backdrop-blur-md transition-opacity duration-300 cursor-default ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 h-[100dvh] w-[84%] max-w-[380px] bg-white shadow-[-20px_0_60px_rgba(0,0,0,0.15)] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 pt-5 pb-4">
            <span className="text-xs font-medium uppercase tracking-[0.1em] text-zinc-400">Menu</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="w-10 h-10 -mr-2 inline-flex items-center justify-center rounded-full text-black hover:bg-zinc-100 transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="flex-1 flex flex-col px-6 pt-4">
            {navLinks.map((item, i) => (
              <li
                key={item.label}
                className="border-b border-zinc-100 transition-all duration-500 ease-out"
                style={{
                  opacity: mobileMenuOpen ? 1 : 0,
                  transform: mobileMenuOpen ? "translateX(0)" : "translateX(24px)",
                  transitionDelay: mobileMenuOpen ? `${120 + i * 50}ms` : "0ms",
                }}
              >
                {renderNavLink(item, {
                  tabIndex: mobileMenuOpen ? 0 : -1,
                  onClick: () => setMobileMenuOpen(false),
                  className: `flex items-center justify-between py-4 text-[26px] tracking-[-0.03em] transition-colors ${
                    item.active || item.bold ? "font-semibold text-black" : "font-medium text-zinc-500 hover:text-black"
                  }`,
                  children: (
                    <>
                      {item.label}
                      {item.active && <span className="w-2 h-2 rounded-full bg-[#09164f]" />}
                      {item.download && <Download className="w-5 h-5 text-zinc-400" />}
                    </>
                  ),
                })}
              </li>
            ))}
          </ul>

          <div className="px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
            <ul className="flex items-center gap-2 mb-5" aria-label="Social links">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    aria-label={`${name} on ${link.label}`}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-200 text-zinc-700 hover:bg-[#09164f] hover:border-[#09164f] hover:text-white transition-colors"
                  >
                    <SocialIcon name={link.icon} className="w-[18px] h-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
            {renderCta(
              "group inline-flex w-full items-center justify-center gap-2 bg-[#09164f] hover:bg-[#0d1f6e] text-white text-sm font-semibold px-4 py-3 rounded-full transition-colors",
              "w-4 h-4",
              () => setMobileMenuOpen(false)
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
