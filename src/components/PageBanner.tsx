import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageBanner({ title, description, breadcrumb }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-medical/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-hospital relative z-10 py-14 sm:py-16 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 font-secondary text-xs font-semibold text-white/70"
        >
          <Link href="/" className="transition hover:text-[#66DAD4]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[#66DAD4]">{breadcrumb}</span>
        </nav>

        <h1 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-tight text-white">
          {title}
        </h1>
        <p className="mt-3.5 max-w-2xl text-base sm:text-[17px] leading-relaxed text-white/80">
          {description}
        </p>
      </div>
    </section>
  );
}
