import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { AssistanceStrip } from "@/components/AssistanceStrip";

export const metadata: Metadata = {
  title: "Hospital Facilities",
  description:
    "View planned healthcare environment and facility categories at Apexx Hospital Sohna. Contact us to confirm available facilities.",
  alternates: { canonical: "/facilities" },
};

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        title="Hospital Facilities"
        description="A calm, clean healthcare environment designed with visitor comfort and clear enquiries in mind."
        breadcrumb="Facilities"
      />
      <FacilitiesSection />
      <WhyChooseSection />
      <AssistanceStrip />
    </>
  );
}
