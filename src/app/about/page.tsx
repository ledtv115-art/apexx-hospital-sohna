import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/AboutSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { AssistanceStrip } from "@/components/AssistanceStrip";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "About Hospital",
  description:
    "Learn about Apexx Hospital Sohna, committed to patient-centred care and accessible hospital enquiries at Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Apexx Hospital Sohna"
        description="Committed to approachable, respectful and patient-centred healthcare enquiries in Baluda, Sohna, Haryana."
        breadcrumb="About Hospital"
      />
      <AboutSection isStandalonePage />
      <WhyChooseSection />
      <AssistanceStrip />
      <ContactSection />
    </>
  );
}
