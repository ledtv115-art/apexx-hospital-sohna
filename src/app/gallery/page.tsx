import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { GallerySection } from "@/components/GallerySection";
import { AssistanceStrip } from "@/components/AssistanceStrip";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Hospital Gallery",
  description:
    "Browse representative healthcare environment visuals prepared for Apexx Hospital Sohna, located in Baluda, Sohna, Haryana.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="Hospital Gallery"
        description="Representative healthcare photographs showcasing clean interiors and patient-focused environments."
        breadcrumb="Gallery"
      />
      <GallerySection />
      <AssistanceStrip />
      <ContactSection />
    </>
  );
}
