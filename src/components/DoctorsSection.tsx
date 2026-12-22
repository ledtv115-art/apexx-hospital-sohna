import React from "react";
import Image from "next/image";
import { CalendarCheck, MessageCircle, Phone, UserCheck } from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  getConfirmedDoctors,
  hospitalConfig,
} from "@/data/hospital";
import { SectionHeading } from "./SectionHeading";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionWrapper";

export function DoctorsSection() {
  const confirmedDoctors = getConfirmedDoctors();

  const doctorEnquiryUrl = buildWhatsAppEnquiryUrl(
    "Hello Apexx Hospital Sohna, I would like to enquire about consulting doctors, their specializations and available consultation timings."
  );

  return (
    <section id="doctors" className="section-padding bg-white">
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Medical Team"
          heading="MEET OUR MEDICAL TEAM"
          description="For verified details about consulting physicians, qualifications and consultation timings, connect directly with Apexx Hospital Sohna."
        />

        {confirmedDoctors.length > 0 ? (
          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {confirmedDoctors.map((doctor) => (
              <StaggerItem key={doctor.id}>
                <article className="card-surface overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[4/3] bg-ice">
                    <Image
                      src={doctor.image}
                      alt={`${doctor.name} - ${doctor.specialization}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6 flex flex-1 flex-col">
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 font-secondary text-xs font-semibold uppercase tracking-wide text-teal-deep">
                      {doctor.qualification}
                    </p>
                    <p className="mt-2 text-sm font-medium text-navy/85">
                      {doctor.specialization}
                    </p>
                    <p className="mt-2 flex-1 text-sm text-slate-muted">
                      {doctor.consultationDetails}
                    </p>
                    <a
                      href={buildWhatsAppEnquiryUrl(
                        `Hello Apexx Hospital Sohna, I would like to enquire about an appointment with ${doctor.name} (${doctor.specialization}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary mt-5 w-full py-3"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      Enquire About Consultation
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        ) : (
          <Reveal className="mt-10">
            <div className="overflow-hidden rounded-3xl border border-navy/10 bg-ice shadow-soft">
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                <div className="relative aspect-[16/10] w-full lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[340px]">
                  <Image
                    src="/images/representative/medical-team.jpg"
                    alt="Representative healthcare professionals in a modern hospital environment"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ice/30"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-secondary text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-deep shadow-sm">
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified Doctor Directory
                  </span>

                  <h3 className="mt-4 font-heading text-2xl sm:text-[28px] font-bold leading-tight text-navy">
                    Enquire for Current Doctor Availability &amp; Timings
                  </h3>

                  <p className="mt-3.5 max-w-2xl text-[15.5px] leading-relaxed text-slate-muted">
                    To ensure accuracy, Apexx Hospital Sohna publishes only
                    verified doctor profiles, qualifications and consultation
                    schedules. Please reach out directly to our desk for the
                    latest information about available doctors.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={doctorEnquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      ENQUIRE ABOUT OUR DOCTORS
                    </a>
                    <a
                      href={hospitalConfig.contact.phoneHref}
                      className="btn-secondary"
                    >
                      <Phone className="h-4 w-4 text-teal-medical" aria-hidden="true" />
                      {hospitalConfig.contact.phoneDisplay}
                    </a>
                  </div>

                  <p className="mt-4 text-xs text-slate-muted/85">
                    Image shown is representative healthcare photography. Verified
                    doctor profiles can be added via{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 text-[11px] text-navy">
                      src/data/hospital.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
