import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, MessageCircle } from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  hospitalConfig,
} from "@/data/hospital";
import { DepartmentIcon } from "./DepartmentIcon";
import { SectionHeading } from "./SectionHeading";
import { StaggerGrid, StaggerItem } from "./MotionWrapper";

export function DepartmentsSection({
  showAll = true,
  limit,
}: {
  showAll?: boolean;
  limit?: number;
}) {
  const items = limit
    ? hospitalConfig.departments.slice(0, limit)
    : hospitalConfig.departments;

  return (
    <section id="departments" className="section-padding bg-white">
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Healthcare Guide"
          heading="OUR MEDICAL DEPARTMENTS"
          description="Explore our healthcare departments and available medical services."
        />

        {/* Transparent verification notice */}
        <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-teal-medical/20 bg-mint/70 px-4 py-3 sm:px-5 flex items-start gap-3">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-[13px] leading-relaxed text-navy/85">
            The categories below are editable reference department guides. Please{" "}
            <a
              href={hospitalConfig.contact.phoneHref}
              className="font-semibold text-teal-deep underline underline-offset-2"
            >
              call {hospitalConfig.contact.phoneDisplay}
            </a>{" "}
            or enquire on WhatsApp to confirm which departments and services are
            currently available at Apexx Hospital Sohna.
          </p>
        </div>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((dept) => {
            const enquiryHref = buildWhatsAppEnquiryUrl(
              `Hello Apexx Hospital Sohna, I would like to enquire about the availability of ${dept.name} services and consultation timings.`
            );

            return (
              <StaggerItem key={dept.id}>
                <article
                  id={dept.slug}
                  className="card-surface group flex h-full flex-col overflow-hidden"
                >
                  {/* Visual header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ice">
                    <Image
                      src={dept.image}
                      alt={dept.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-teal-deep shadow-card">
                      <DepartmentIcon name={dept.icon} className="h-5 w-5" />
                    </span>
                    {!dept.confirmed && (
                      <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-secondary text-[10px] font-semibold uppercase tracking-wide text-navy shadow-sm">
                        Enquire
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-secondary text-[17px] font-bold text-navy group-hover:text-teal-deep transition-colors">
                      {dept.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-muted">
                      {dept.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-navy/5 pt-4">
                      <Link
                        href={`/departments#${dept.slug}`}
                        className="inline-flex items-center gap-1.5 font-secondary text-[13px] font-semibold text-teal-deep transition hover:text-navy"
                      >
                        Learn More
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                      <a
                        href={enquiryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-ice px-2.5 py-1.5 font-secondary text-[11px] font-semibold text-navy transition hover:bg-teal-medical hover:text-white"
                        aria-label={`Enquire about ${dept.name} on WhatsApp`}
                      >
                        <MessageCircle className="h-3 w-3" aria-hidden="true" />
                        Ask
                      </a>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {!showAll && limit && limit < hospitalConfig.departments.length && (
          <div className="mt-10 text-center">
            <Link href="/departments" className="btn-secondary">
              Explore All Department Categories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
