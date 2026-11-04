import React from "react";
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

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      {/* Top Seasonal Announcement */}
      <AnnouncementBar />

      {/* Main Sticky Header */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trust Highlights Strip */}
        <TrustHighlights />

        {/* 3. Services Showcase */}
        <ServicesSection />

        {/* 4. About Prachi */}
        <AboutSection />

        {/* 5. Booking Process (How It Works) */}
        <BookingProcess />

        {/* 6. Curated Gallery with Category Filtering & Lightbox */}
        <GallerySection />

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
