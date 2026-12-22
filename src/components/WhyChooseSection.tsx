import React from "react";
import { HeartHandshake, MapPin, ShieldCheck, Smile } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { SectionHeading } from "./SectionHeading";
import { StaggerGrid, StaggerItem } from "./MotionWrapper";

function FeatureIcon({
  icon,
}: {
  icon: (typeof hospitalConfig.whyChoose)[number]["icon"];
}) {
  switch (icon) {
    case "heartHandshake":
      return <HeartHandshake className="h-6 w-6" aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className="h-6 w-6" aria-hidden="true" />;
    case "smile":
      return <Smile className="h-6 w-6" aria-hidden="true" />;
    case "mapPin":
      return <MapPin className="h-6 w-6" aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="section-padding bg-mint/65 border-y border-teal-medical/10">
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Our Commitment"
          heading="CARE THAT PUTS PATIENTS FIRST"
          description="Thoughtfully built around clear communication, respectful assistance and convenient access for patients visiting Sohna."
        />

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hospitalConfig.whyChoose.map((item, idx) => (
            <StaggerItem key={item.title}>
              <div className="flex h-full flex-col rounded-2xl border border-teal-medical/15 bg-white p-6 sm:p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal-deep">
                    <FeatureIcon icon={item.icon} />
                  </span>
                  <span className="font-heading text-sm font-bold text-navy/25">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-secondary text-lg font-bold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
