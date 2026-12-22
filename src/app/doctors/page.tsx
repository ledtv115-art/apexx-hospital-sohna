import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { DoctorsSection } from "@/components/DoctorsSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { AssistanceStrip } from "@/components/AssistanceStrip";

export const metadata: Metadata = {
  title: "Doctors & Medical Team",
  description:
    "Enquire with Apexx Hospital Sohna for verified doctor profiles, specializations and current consultation schedules.",
  alternates: { canonical: "/doctors" },
};

export default function DoctorsPage() {
  return (
    <>
      <PageBanner
        title="Doctors & Medical Team"
        description="Contact Apexx Hospital Sohna directly for verified details regarding consulting physicians and consultation timings."
        breadcrumb="Doctors"
      />
      <DoctorsSection />
      <AppointmentSection />
      <AssistanceStrip />
    </>
  );
}
