"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  buildWhatsAppEnquiryUrl,
  hospitalConfig,
} from "@/data/hospital";
import { Reveal } from "./MotionWrapper";

interface FormState {
  fullName: string;
  mobile: string;
  preferredDate: string;
  department: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  preferredDate?: string;
  department?: string;
}

function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function AppointmentSection() {
  const todayIso = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  const [form, setForm] = useState<FormState>({
    fullName: "",
    mobile: "",
    preferredDate: "",
    department: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter the patient's full name.";
    }

    const cleanMobile = normalizeIndianMobile(form.mobile);
    if (!cleanMobile) {
      next.mobile = "Please enter your 10-digit Indian mobile number.";
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      next.mobile =
        "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
    }

    if (!form.preferredDate) {
      next.preferredDate = "Please select a preferred appointment date.";
    } else if (form.preferredDate < todayIso) {
      next.preferredDate = "Preferred date cannot be in the past.";
    }

    if (!form.department.trim()) {
      next.department = "Please select or mention a department / general enquiry.";
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const cleanMobile = normalizeIndianMobile(form.mobile);
    const formattedMessage = [
      `Hello *${hospitalConfig.name}*,`,
      ``,
      `I would like to enquire about an appointment:`,
      `• *Patient Name:* ${form.fullName.trim()}`,
      `• *Mobile Number:* +91 ${cleanMobile}`,
      `• *Preferred Date:* ${form.preferredDate}`,
      `• *Department / Concern:* ${form.department.trim()}`,
      form.message.trim()
        ? `• *Additional Message:* ${form.message.trim()}`
        : null,
      ``,
      `Please confirm availability and consultation timings. Thank you.`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppEnquiryUrl(formattedMessage);
    setSubmittedUrl(waUrl);

    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleChange =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (submittedUrl) {
        setSubmittedUrl(null);
      }
    };

  return (
    <section
      id="appointment"
      className="section-padding relative overflow-hidden bg-navy text-white"
    >
      {/* Subtle architectural accent shapes */}
      <div
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-teal-medical/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-deep/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-hospital relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side Content */}
          <Reveal className="lg:col-span-5 lg:pt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-secondary text-[11px] font-semibold uppercase tracking-[0.14em] text-[#66DAD4]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#66DAD4]" aria-hidden="true" />
              Appointment Enquiry
            </span>

            <h2 className="mt-5 font-heading text-3xl sm:text-4xl font-bold leading-[1.15] text-white">
              YOUR HEALTH DESERVES ATTENTION
            </h2>

            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-white/80">
              Connect with Apexx Hospital Sohna to enquire about appointments and
              healthcare services.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-medical/25 text-[#66DAD4]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-secondary text-sm font-bold text-white">
                    Instant WhatsApp Enquiry
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    Submitting this form opens WhatsApp with your enquiry details
                    pre-filled so you can send them directly to our desk.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-medical/25 text-[#66DAD4]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-secondary text-sm font-bold text-white">
                    Privacy &amp; Confirmation Notice
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    Please do not share sensitive medical records here. All
                    appointment requests require confirmation from Apexx Hospital
                    Sohna.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3 text-sm text-white/85">
              <Phone className="h-4 w-4 text-[#66DAD4]" aria-hidden="true" />
              <span>Prefer calling directly?</span>
              <a
                href={hospitalConfig.contact.phoneHref}
                className="font-secondary font-bold text-[#66DAD4] hover:text-white underline underline-offset-4"
              >
                {hospitalConfig.contact.phoneDisplay}
              </a>
            </div>
          </Reveal>

          {/* Right Side Form Card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 sm:p-8 lg:p-9 text-slate-dark shadow-elevated">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-navy/10 pb-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-navy">
                    Request an Appointment
                  </h3>
                  <p className="mt-1 text-xs text-slate-muted">
                    Required fields are marked with *
                  </p>
                </div>
                <span className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-teal-deep">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block font-secondary text-sm font-semibold text-navy"
                    >
                      Patient Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="patient-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.fullName}
                      onChange={handleChange("fullName")}
                      placeholder="e.g. Rajesh Kumar"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "patient-name-error" : undefined
                      }
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy placeholder:text-slate-muted/60 transition focus:outline-none focus:ring-2 focus:ring-teal-medical ${
                        errors.fullName
                          ? "border-red-500 bg-red-50/40"
                          : "border-navy/15 bg-soft-grey/60 focus:bg-white focus:border-teal-medical"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="patient-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="patient-mobile"
                      className="block font-secondary text-sm font-semibold text-navy"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 font-secondary text-sm font-semibold text-slate-muted">
                        +91
                      </span>
                      <input
                        id="patient-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        required
                        value={form.mobile}
                        onChange={handleChange("mobile")}
                        placeholder="98765 43210"
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={
                          errors.mobile ? "patient-mobile-error" : undefined
                        }
                        className={`w-full rounded-xl border pl-12 pr-4 py-3 text-sm text-navy placeholder:text-slate-muted/60 transition focus:outline-none focus:ring-2 focus:ring-teal-medical ${
                          errors.mobile
                            ? "border-red-500 bg-red-50/40"
                            : "border-navy/15 bg-soft-grey/60 focus:bg-white focus:border-teal-medical"
                        }`}
                      />
                    </div>
                    {errors.mobile && (
                      <p
                        id="patient-mobile-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block font-secondary text-sm font-semibold text-navy"
                    >
                      Preferred Appointment Date{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="preferred-date"
                      name="preferredDate"
                      type="date"
                      min={todayIso}
                      required
                      value={form.preferredDate}
                      onChange={handleChange("preferredDate")}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={
                        errors.preferredDate ? "preferred-date-error" : undefined
                      }
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition focus:outline-none focus:ring-2 focus:ring-teal-medical ${
                        errors.preferredDate
                          ? "border-red-500 bg-red-50/40"
                          : "border-navy/15 bg-soft-grey/60 focus:bg-white focus:border-teal-medical"
                      }`}
                    />
                    {errors.preferredDate && (
                      <p
                        id="preferred-date-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  {/* Department / Concern */}
                  <div>
                    <label
                      htmlFor="department-select"
                      className="block font-secondary text-sm font-semibold text-navy"
                    >
                      Department / Medical Concern{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="department-select"
                      name="department"
                      required
                      value={form.department}
                      onChange={handleChange("department")}
                      aria-invalid={Boolean(errors.department)}
                      aria-describedby={
                        errors.department ? "department-error" : undefined
                      }
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy transition focus:outline-none focus:ring-2 focus:ring-teal-medical ${
                        errors.department
                          ? "border-red-500 bg-red-50/40"
                          : "border-navy/15 bg-soft-grey/60 focus:bg-white focus:border-teal-medical"
                      }`}
                    >
                      <option value="">Select department or enquiry</option>
                      <option value="General Hospital Enquiry">
                        General Hospital Enquiry
                      </option>
                      {hospitalConfig.departments.map((dept) => (
                        <option key={dept.id} value={dept.name}>
                          {dept.name} (Enquire availability)
                        </option>
                      ))}
                      <option value="Doctor Availability Enquiry">
                        Doctor Availability Enquiry
                      </option>
                    </select>
                    {errors.department && (
                      <p
                        id="department-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.department}
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="additional-message"
                    className="block font-secondary text-sm font-semibold text-navy"
                  >
                    Additional Message{" "}
                    <span className="font-normal text-slate-muted">
                      (Optional — avoid sensitive medical details)
                    </span>
                  </label>
                  <textarea
                    id="additional-message"
                    name="message"
                    rows={3}
                    maxLength={400}
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder="Share your preferred timing or general enquiry..."
                    className="mt-1.5 w-full rounded-xl border border-navy/15 bg-soft-grey/60 px-4 py-3 text-sm text-navy placeholder:text-slate-muted/60 transition focus:border-teal-medical focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-medical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-4 text-[15px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  REQUEST APPOINTMENT
                </button>

                <p className="text-center text-xs leading-relaxed text-slate-muted">
                  Submitting this form opens WhatsApp with your enquiry details.
                  Appointment requests are not confirmed until verified by Apexx
                  Hospital Sohna.
                </p>

                {submittedUrl && (
                  <div
                    role="status"
                    className="rounded-2xl border border-teal-medical/30 bg-mint p-4 text-sm text-navy"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" />
                      <div>
                        <p className="font-secondary font-bold text-navy">
                          WhatsApp Enquiry Prepared
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-navy/80">
                          If WhatsApp did not open automatically,{" "}
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-teal-deep underline underline-offset-2"
                          >
                            click here to send your appointment enquiry
                          </a>
                          . Remember, your request requires confirmation from the
                          hospital desk.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
