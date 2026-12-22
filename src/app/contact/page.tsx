import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ContactSection } from "@/components/ContactSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Contact & Appointment Enquiry",
  description:
    "Contact Apexx Hospital Sohna at +91 82956 62001 or visit Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Apexx Hospital Sohna"
        description="Call, WhatsApp or send an appointment enquiry to reach our desk at Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103."
        breadcrumb="Contact"
      />
      <ContactSection />
      <AppointmentSection />
      <FaqSection />
    </>
  );
}
