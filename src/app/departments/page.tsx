import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { DepartmentsSection } from "@/components/DepartmentsSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { AssistanceStrip } from "@/components/AssistanceStrip";

export const metadata: Metadata = {
  title: "Departments & Enquiries",
  description:
    "Browse editable healthcare department reference categories and contact Apexx Hospital Sohna to confirm current medical service availability.",
  alternates: { canonical: "/departments" },
};

export default function DepartmentsPage() {
  return (
    <>
      <PageBanner
        title="Medical Departments"
        description="Explore editable department categories and reach out directly to confirm available services at Apexx Hospital Sohna."
        breadcrumb="Departments"
      />
      <DepartmentsSection showAll />
      <AppointmentSection />
      <AssistanceStrip />
    </>
  );
}
