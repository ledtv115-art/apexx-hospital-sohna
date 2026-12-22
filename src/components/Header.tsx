"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { ApexxLogo } from "./ApexxLogo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_6px_28px_-10px_rgba(23,52,92,0.12)] border-b border-navy/5"
          : "bg-white border-b border-navy/5"
      }`}
    >
      {/* Top Info Strip (Desktop) */}
      <div className="hidden lg:block bg-navy text-white/90">
        <div className="container-hospital flex h-9 items-center justify-between text-xs font-secondary">
          <p className="truncate text-white/80">
            {hospitalConfig.address.full}
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={hospitalConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#66DAD4]"
            >
              <Phone className="h-3.5 w-3.5 text-[#66DAD4]" aria-hidden="true" />
              <span>{hospitalConfig.contact.phoneDisplay}</span>
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <a
              href={hospitalConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#66DAD4] transition hover:text-white"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="container-hospital flex h-[74px] sm:h-[82px] items-center justify-between gap-4">
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-medical rounded-lg"
          aria-label="Apexx Hospital Sohna Home"
        >
          <ApexxLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {hospitalConfig.navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3 py-2 font-secondary text-[13.5px] font-semibold transition-colors ${
                  active
                    ? "text-teal-deep bg-mint/80"
                    : "text-navy hover:text-teal-medical hover:bg-ice"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={hospitalConfig.contact.phoneHref}
            className="hidden 2xl:inline-flex items-center gap-2 rounded-xl border border-navy/10 bg-ice px-3.5 py-2.5 font-secondary text-sm font-semibold text-navy transition hover:border-teal-medical hover:text-teal-deep"
          >
            <Phone className="h-4 w-4 text-teal-medical" aria-hidden="true" />
            <span>{hospitalConfig.contact.phoneDisplay}</span>
          </a>
          <Link
            href="/#appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-medical px-4 sm:px-5 py-2.5 font-secondary text-[13px] font-semibold tracking-wide text-white shadow-soft transition-all hover:bg-teal-deep hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-medical focus-visible:ring-offset-2"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>BOOK APPOINTMENT</span>
          </Link>
        </div>

        {/* Tablet/Mobile Quick Actions */}
        <div className="flex items-center gap-2 xl:hidden">
          <a
            href={hospitalConfig.contact.phoneHref}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-mint px-3 font-secondary text-xs font-semibold text-teal-deep transition hover:bg-teal-medical hover:text-white lg:hidden"
            aria-label={`Call ${hospitalConfig.contact.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/15 text-navy transition hover:bg-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-medical"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy/10 bg-white shadow-elevated xl:hidden"
          >
            <div className="container-hospital py-5 flex flex-col gap-1">
              {hospitalConfig.navigation.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 font-secondary text-[15px] font-semibold transition-colors ${
                      active
                        ? "bg-mint text-teal-deep"
                        : "text-navy hover:bg-ice"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-4 pt-4 border-t border-navy/10 flex flex-col gap-2.5">
                <a
                  href={hospitalConfig.contact.phoneHref}
                  className="btn-secondary w-full"
                >
                  <Phone className="h-4 w-4 text-teal-medical" aria-hidden="true" />
                  Call {hospitalConfig.contact.phoneDisplay}
                </a>
                <Link
                  href="/#appointment"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  BOOK APPOINTMENT
                </Link>
              </div>
              <p className="mt-3 px-1 text-xs leading-relaxed text-slate-muted">
                {hospitalConfig.address.full}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
