import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { DepartmentsSection } from "@/components/DepartmentsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { DoctorsSection } from "@/components/DoctorsSection";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { AssistanceStrip } from "@/components/AssistanceStrip";
import { FaqSection } from "@/components/FaqSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <DepartmentsSection showAll={true} />
      <WhyChooseSection />
      <DoctorsSection />
      <FacilitiesSection />
      <AppointmentSection />
      <AssistanceStrip />
      <FaqSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
