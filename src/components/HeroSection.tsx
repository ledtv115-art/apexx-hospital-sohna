"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, MapPin, Phone, ShieldCheck } from "lucide-react";
import { hospitalConfig } from "@/data/hospital";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeProps = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Hero banner"
      className="relative overflow-hidden bg-white"
    >
      {/* Subtle architectural Ice Blue backdrop accent on the right */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-ice lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-mint/90 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-hospital relative z-10 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side */}
          <div className="lg:col-span-6">
            <motion.div {...fadeProps(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-medical/20 bg-mint px-4 py-1.5 font-secondary text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-deep">
                <span
                  className="h-2 w-2 rounded-full bg-teal-medical"
                  aria-hidden="true"
                />
                {hospitalConfig.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              {...fadeProps(0.08)}
              className="mt-6 font-heading text-[34px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy"
            >
              {hospitalConfig.hero.headlineLines.map((line, idx) => (
                <span
                  key={line}
                  className={`block ${
                    idx === 2 ? "text-teal-deep" : "text-navy"
                  }`}
                >
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              {...fadeProps(0.16)}
              className="mt-5 max-w-xl text-base sm:text-[17.5px] leading-[1.7] text-slate-muted"
            >
              {hospitalConfig.hero.description}
            </motion.p>

            <motion.div
              {...fadeProps(0.24)}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link href="/#appointment" className="btn-primary py-4 px-7">
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {hospitalConfig.hero.primaryCta}
              </Link>
              <a
                href={hospitalConfig.contact.phoneHref}
                className="btn-secondary py-4 px-7"
              >
                <Phone className="h-4 w-4 text-teal-medical" aria-hidden="true" />
                {hospitalConfig.hero.secondaryCta}
              </a>
            </motion.div>

            {/* Verified quick hospital identity strip */}
            <motion.div
              {...fadeProps(0.32)}
              className="mt-9 grid grid-cols-1 gap-3 border-t border-navy/10 pt-6 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ice text-teal-deep">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-xs leading-relaxed">
                  <p className="font-secondary font-bold text-navy">
                    Sohna, Haryana 122103
                  </p>
                  <p className="text-slate-muted">
                    Gahlot Vihar, Baluda
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint text-teal-deep">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-xs leading-relaxed">
                  <p className="font-secondary font-bold text-navy">
                    Direct Hospital Desk
                  </p>
                  <a
                    href={hospitalConfig.contact.phoneHref}
                    className="font-semibold text-teal-deep hover:underline"
                  >
                    {hospitalConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side — Premium Medical Visual Composition */}
          <motion.div
            {...(prefersReduced
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.97 },
                  animate: { opacity: 1, scale: 1 },
                  transition: {
                    duration: 0.7,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  },
                })}
            className="relative lg:col-span-6"
          >
            {/* Clean geometric medical framing */}
            <div
              className="pointer-events-none absolute -bottom-4 -left-4 hidden h-32 w-32 rounded-3xl bg-teal-medical/15 sm:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-4 -right-4 hidden h-24 w-24 rounded-2xl border-2 border-teal-medical/30 sm:block"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-3xl border-[6px] border-white bg-ice shadow-elevated aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/4.2]">
              <Image
                src={hospitalConfig.hero.image}
                alt={hospitalConfig.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              {/* Subtle protective bottom tint for badge legibility */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/55 via-navy/15 to-transparent"
                aria-hidden="true"
              />

              {/* Subtle floating hospital card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-elevated backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                    <Phone className="h-4 w-4 text-[#66DAD4]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-secondary text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Appointment Enquiries
                    </p>
                    <a
                      href={hospitalConfig.contact.phoneHref}
                      className="font-heading text-sm sm:text-base font-bold text-navy hover:text-teal-medical"
                    >
                      {hospitalConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-2.5 text-right text-[11px] text-slate-muted/80">
              Illustrative healthcare photography — replaceable with verified hospital photos
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
