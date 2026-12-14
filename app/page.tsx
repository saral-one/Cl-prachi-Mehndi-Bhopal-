import React from "react";
import { getSiteContent } from "@/lib/content";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustHighlights } from "./components/TrustHighlights";
import { ServicesSection } from "./components/ServicesSection";
import { AboutSection } from "./components/AboutSection";
import { BookingProcess } from "./components/BookingProcess";
import { GallerySection } from "./components/GallerySection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { AftercareGuide } from "./components/AftercareGuide";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FaqSection } from "./components/FaqSection";
import { ContactEnquirySection } from "./components/ContactEnquirySection";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";

// Allow dynamic/runtime content data loading in Next 16 cache components
export const instant = false;

export default async function Home() {
  const content = await getSiteContent();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      {/* Top Seasonal Announcement */}
      <AnnouncementBar />

      {/* Main Sticky Header with Fixed Spacing */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="flex-1">
        {/* 1. Hero Section with Dynamic Image Slider */}
        <Hero slides={content.heroSlides} />

        {/* 2. Trust Highlights Strip */}
        <TrustHighlights />

        {/* 3. Artistry Tailored to Every Celebration (Services Showcase) */}
        <ServicesSection cards={content.celebrationCards} />

        {/* 4. About Prachi */}
        <AboutSection />

        {/* 5. Booking Process (How It Works) */}
        <BookingProcess />

        {/* 6. Curated Mehndi Designs (Gallery with Category Filtering & Lightbox) */}
        <GallerySection
          categories={content.designCategories}
          cards={content.designCards}
        />

        {/* 7. Why Choose Prachi Mehndi Bhopal */}
        <WhyChooseUs />

        {/* 8. Mehndi Aftercare Guide for Dark Stains */}
        <AftercareGuide />

        {/* 9. Verified Bride Testimonials */}
        <TestimonialsSection />

        {/* 10. Frequently Asked Questions */}
        <FaqSection />

        {/* 11. Contact & Booking Enquiry Form */}
        <ContactEnquirySection />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* Quick Floating WhatsApp Conversion Trigger */}
      <WhatsAppFloat />
    </div>
  );
}
