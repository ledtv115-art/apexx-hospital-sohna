"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { SectionHeading } from "./SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    hospitalConfig.faqs[0]?.id ?? null
  );

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section-padding bg-ice/60 border-y border-navy/5">
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Patient Information"
          heading="FREQUENTLY ASKED QUESTIONS"
          description="Quick, factual answers to common questions about contacting and visiting Apexx Hospital Sohna."
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-3.5">
          {hospitalConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-teal-medical/35 shadow-card"
                    : "border-navy/10 hover:border-navy/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-panel`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-medical"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen
                          ? "bg-teal-medical text-white"
                          : "bg-ice text-teal-deep"
                      }`}
                    >
                      <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-secondary text-[15px] sm:text-base font-bold text-navy">
                      {faq.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-navy/70 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-teal-deep" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${faq.id}-panel`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-navy/5 px-5 pb-5 pt-3.5 sm:px-6 sm:pl-[68px]">
                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-muted">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
