import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { DepartmentsSection } from "@/components/sections/DepartmentsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactLocationSection } from "@/components/sections/ContactLocationSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. About & Institutional Story Section */}
      <AboutSection />

      {/* 3. Departments & Clinical Services Grid */}
      <DepartmentsSection />

      {/* 4. Full-Bleed Dark Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* 5. Doctors & Specialists Roster (Safe Placeholders) */}
      <DoctorsSection />

      {/* 6. Patient Reviews (Direct Real Google Business link) */}
      <ReviewsSection />

      {/* 7. Location, Google Map & Working Contact Form */}
      <ContactLocationSection />

      {/* 8. FAQ Accordion */}
      <FaqSection />

      {/* 9. Emergency Direct Response Banner */}
      <EmergencyBanner />
    </>
  );
}
