import React from "react";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./MotionWrapper";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-padding bg-soft-grey border-t border-navy/5"
    >
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Location & Enquiries"
          heading="VISIT APEXX HOSPITAL SOHNA"
          description="Reach out directly by phone or WhatsApp, or open Google Maps directions for our address in Baluda, Sohna."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Verified Contact Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-navy/10 bg-white p-7 sm:p-9 shadow-soft">
              <div>
                <h3 className="font-heading text-xl font-bold text-navy">
                  {hospitalConfig.name}
                </h3>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice text-teal-deep">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-secondary text-xs font-bold uppercase tracking-[0.12em] text-slate-muted">
                        Hospital Address
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-navy font-medium">
                        {hospitalConfig.address.full}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-teal-deep">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-secondary text-xs font-bold uppercase tracking-[0.12em] text-slate-muted">
                        Phone
                      </p>
                      <a
                        href={hospitalConfig.contact.phoneHref}
                        className="mt-1 block font-heading text-lg font-bold text-navy transition hover:text-teal-medical"
                      >
                        {hospitalConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#128C7E]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-secondary text-xs font-bold uppercase tracking-[0.12em] text-slate-muted">
                        WhatsApp
                      </p>
                      <a
                        href={hospitalConfig.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block font-heading text-lg font-bold text-navy transition hover:text-teal-medical"
                      >
                        {hospitalConfig.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a
                  href={hospitalConfig.contact.phoneHref}
                  className="btn-navy px-4 py-3 text-xs"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  CALL NOW
                </a>
                <a
                  href={hospitalConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-4 py-3 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WHATSAPP US
                </a>
                <a
                  href={hospitalConfig.contact.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-4 py-3 text-xs"
                >
                  <Navigation className="h-3.5 w-3.5 text-teal-medical" aria-hidden="true" />
                  GET DIRECTIONS
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Google Maps Search & Directions Card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl border border-navy/10 bg-navy p-7 sm:p-10 text-white shadow-soft">
              {/* Subtle architectural map grid pattern */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
                  backgroundSize: "38px 38px",
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-teal-medical/25 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-secondary text-[11px] font-semibold uppercase tracking-[0.12em] text-[#66DAD4]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Sohna • Haryana 122103
                </span>
                <a
                  href={hospitalConfig.contact.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-secondary text-xs font-semibold text-white/80 hover:text-[#66DAD4]"
                >
                  Open Map
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="relative z-10 my-10 flex flex-col items-start">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-medical text-white shadow-elevated">
                  <MapPin className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-2xl sm:text-3xl font-bold text-white">
                  Gurjar Pratihar Marg, Gahlot Vihar
                </h3>
                <p className="mt-1.5 font-secondary text-base text-white/80">
                  Baluda, Sohna, Haryana 122103
                </p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70">
                  To ensure accurate navigation, open Google Maps directly using
                  the verified street address above. An embedded map pin can be
                  enabled once the exact hospital coordinate pin is verified.
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href={hospitalConfig.contact.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-teal-medical hover:bg-teal-soft"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Launch Google Maps Directions
                </a>
                <a
                  href={hospitalConfig.contact.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-secondary text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Search Address on Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
