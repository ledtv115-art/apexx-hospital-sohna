import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { Reveal } from "./MotionWrapper";

export function AboutSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  return (
    <section
      id="about"
      className="section-padding bg-ice/65 border-y border-navy/5"
    >
      <div className="container-hospital">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Framed Hospital Visual */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div
                className="pointer-events-none absolute -top-3.5 -left-3.5 hidden h-28 w-28 rounded-3xl bg-mint border border-teal-medical/20 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-elevated border border-navy/5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={hospitalConfig.about.image}
                    alt={hospitalConfig.about.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-secondary text-[11px] font-semibold text-navy shadow-sm border border-navy/5">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-medical" aria-hidden="true" />
                  Baluda, Sohna, Haryana 122103
                </span>
                <span className="text-[11px] text-slate-muted/80">
                  Representative image
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Narrative */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <span className="eyebrow-label">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-medical" aria-hidden="true" />
              {hospitalConfig.about.eyebrow}
            </span>

            <h2 className="mt-4 font-heading text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.18] tracking-tight text-navy">
              {hospitalConfig.about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-[1.75] text-slate-muted">
              {hospitalConfig.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {hospitalConfig.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-medical"
                    aria-hidden="true"
                  />
                  <span className="font-secondary text-[15px] font-semibold text-navy">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {!isStandalonePage && (
              <div className="mt-8">
                <Link href="/about" className="btn-navy">
                  {hospitalConfig.about.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
