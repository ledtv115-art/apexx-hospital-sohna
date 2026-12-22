import React from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { SectionHeading } from "./SectionHeading";
import { StaggerGrid, StaggerItem } from "./MotionWrapper";

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="section-padding bg-soft-grey border-y border-navy/5"
    >
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Hospital Environment"
          heading="A COMFORTABLE HEALTHCARE ENVIRONMENT"
          description="Explore planned facility categories designed around cleanliness, calm interiors and comfortable visitor experiences."
        />

        <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-navy/10 bg-white px-4 py-3 sm:px-5 flex items-start gap-3 shadow-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-muted">
            Visuals below are representative placeholder photographs illustrating
            editable facility categories. Replace them with verified photos of
            Apexx Hospital Sohna before publishing confirmed facilities.
          </p>
        </div>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hospitalConfig.facilities.map((facility) => (
            <StaggerItem key={facility.id}>
              <article className="card-surface group overflow-hidden h-full flex flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ice">
                  <Image
                    src={facility.image}
                    alt={facility.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  {facility.isRepresentative && (
                    <span className="absolute right-3 top-3 rounded-full bg-navy/80 px-2.5 py-1 font-secondary text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      Representative
                    </span>
                  )}
                  <h3 className="absolute bottom-3.5 left-4 right-4 font-heading text-lg font-bold text-white drop-shadow-sm">
                    {facility.title}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm leading-relaxed text-slate-muted">
                    {facility.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
