import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { getConfirmedDepartments, hospitalConfig } from "@/data/hospital";
import { ApexxLogo } from "./ApexxLogo";

export function Footer() {
  const confirmedDepartments = getConfirmedDepartments();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container-hospital py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Apexx Hospital Sohna Home">
              <ApexxLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              A patient-focused healthcare institution located in Sohna, Haryana.
              Committed to welcoming patient support, clear communication and
              accessible enquiries for individuals and families.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={hospitalConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-medical px-4 py-2.5 font-secondary text-xs font-semibold text-white transition hover:bg-teal-soft"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {hospitalConfig.contact.phoneDisplay}
              </a>
              <a
                href={hospitalConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 font-secondary text-xs font-semibold text-white transition hover:bg-white/15"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#5ED4CE]" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-secondary text-sm font-bold uppercase tracking-[0.12em] text-[#66DAD4]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {hospitalConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments Column — Only confirmed departments linked */}
          <div className="lg:col-span-3">
            <h3 className="font-secondary text-sm font-bold uppercase tracking-[0.12em] text-[#66DAD4]">
              Departments
            </h3>
            {confirmedDepartments.length > 0 ? (
              <ul className="mt-4 space-y-2.5 text-sm">
                {confirmedDepartments.map((dept) => (
                  <li key={dept.id}>
                    <Link
                      href={`/departments#${dept.slug}`}
                      className="text-white/75 transition hover:text-white"
                    >
                      {dept.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-white/75 leading-relaxed">
                <p>
                  Department availability is confirmed directly by the hospital
                  desk. Contact us to enquire about available medical services.
                </p>
                <Link
                  href="/departments"
                  className="inline-flex items-center gap-1 font-secondary text-xs font-semibold text-[#66DAD4] transition hover:text-white"
                >
                  View Department Enquiry Guide
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-secondary text-sm font-bold uppercase tracking-[0.12em] text-[#66DAD4]">
              Contact & Location
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#66DAD4]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {hospitalConfig.address.full}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#66DAD4]"
                  aria-hidden="true"
                />
                <a
                  href={hospitalConfig.contact.phoneHref}
                  className="transition hover:text-white"
                >
                  {hospitalConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#66DAD4]"
                  aria-hidden="true"
                />
                <a
                  href={hospitalConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  WhatsApp: {hospitalConfig.contact.whatsappDisplay}
                </a>
              </li>
            </ul>

            <a
              href={hospitalConfig.contact.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-secondary text-xs font-semibold text-[#66DAD4] transition hover:text-white"
            >
              Get Directions on Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {hospitalConfig.socialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {hospitalConfig.socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-secondary font-semibold text-white/80 hover:border-white/40 hover:text-white"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-navy-dark">
        <div className="container-hospital flex flex-col gap-3 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {hospitalConfig.name}. All rights reserved.
          </p>
          <p className="text-white/55">
            Information on this website is for general enquiry only; appointments
            and service availability require confirmation from the hospital.
          </p>
        </div>
      </div>
    </footer>
  );
}
