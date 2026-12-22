"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";
import { SectionHeading } from "./SectionHeading";

export function GallerySection() {
  const items = hospitalConfig.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container-hospital">
        <SectionHeading
          eyebrow="Visual Tour"
          heading="A CLOSER LOOK AT APEXX HOSPITAL"
          description="Representative healthcare environment photography prepared for replacement with verified photographs of Apexx Hospital Sohna."
        />

        {/* Asymmetric Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {items.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-5 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[460px]"
                : idx === 1
                ? "lg:col-span-7 aspect-[16/9] lg:aspect-[16/8.2]"
                : idx === 2
                ? "lg:col-span-4 aspect-[4/3]"
                : idx === 3
                ? "lg:col-span-3 aspect-[4/3]"
                : idx === 4
                ? "lg:col-span-7 aspect-[16/9] lg:aspect-[16/7.5]"
                : "lg:col-span-5 aspect-[4/3] lg:aspect-[16/10.5]";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl bg-ice text-left shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-medical focus-visible:ring-offset-2 ${spanClass}`}
                aria-label={`Open gallery image: ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  aria-hidden="true"
                />
                {item.isRepresentative && (
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-2.5 py-1 font-secondary text-[10px] font-semibold uppercase tracking-wide text-navy backdrop-blur-sm">
                    Representative
                  </span>
                )}
                <span className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-secondary text-[11px] font-semibold uppercase tracking-[0.12em] text-[#66DAD4]">
                    {item.category}
                  </p>
                  <h3 className="mt-0.5 font-heading text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-slate-muted/85">
          All images displayed in this section are replaceable temporary
          healthcare photographs stored under{" "}
          <code className="rounded bg-soft-grey px-1.5 py-0.5 text-[11px] text-navy">
            /public/images/representative/
          </code>{" "}
          separately from verified hospital photography.
        </p>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-elevated"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full bg-navy-dark">
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
                  aria-label="Close gallery preview"
                >
                  <X className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + items.length) % items.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % items.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-secondary text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-deep">
                    {activeItem.category}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {activeItem.title}
                  </h3>
                </div>
                <span className="text-xs text-slate-muted">
                  {activeIndex + 1} / {items.length}{" "}
                  {activeItem.isRepresentative ? "• Representative visual" : ""}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
