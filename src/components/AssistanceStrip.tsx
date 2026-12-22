import React from "react";
import { PhoneCall } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { Reveal } from "./MotionWrapper";

export function AssistanceStrip() {
  return (
    <section
      aria-label="Medical assistance contact"
      className="bg-teal-deep text-white"
    >
      <div className="container-hospital py-10 sm:py-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                <PhoneCall className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-2xl sm:text-[26px] font-bold tracking-tight text-white">
                  NEED MEDICAL ASSISTANCE?
                </h2>
                <p className="mt-1 text-sm sm:text-base text-white/85">
                  Contact Apexx Hospital Sohna for enquiries about available
                  healthcare services.
                </p>
              </div>
            </div>

            <a
              href={hospitalConfig.contact.phoneHref}
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-4 font-secondary text-sm sm:text-[15px] font-bold tracking-wide text-navy shadow-elevated transition hover:bg-ice focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-deep"
            >
              <PhoneCall className="h-4 w-4 text-teal-deep" aria-hidden="true" />
              CALL {hospitalConfig.contact.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
