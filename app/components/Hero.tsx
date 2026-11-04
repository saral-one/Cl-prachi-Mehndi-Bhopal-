import React from "react";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon, SparklesIcon, MapPinIcon, ShieldCheckIcon } from "./Icons";
import { HeroSlider } from "./HeroSlider";
import { HeroSlide } from "@/lib/types";

interface HeroProps {
  slides?: HeroSlide[];
}

export function Hero({ slides }: HeroProps) {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I would like to enquire about your bridal/occasion mehndi services in Bhopal."
  )}`;

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-[#FFF7F7]/60 via-white to-white">
      {/* Delicate background decorative watermarks */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FFF1F1] to-transparent -z-10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-10 right-0 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FFF1F1] to-transparent -z-10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline, Warm Copy, Conversion CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Local Trust Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.18)] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#F04438] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-[#F04438]">
                Bhopal’s Dedicated Mehndi Artist • Direct Booking
              </span>
            </div>

            {/* Display Headline in Playfair Serif */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] leading-[1.12] font-semibold text-[#111827] tracking-tight font-serif-heading">
              Intricate Mehndi Art for Your Most Cherished{" "}
              <span className="italic text-[#F04438] font-normal">Celebrations</span> in Bhopal
            </h1>

            {/* Warm, natural supportive copy */}
            <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              From bespoke bridal portraits and royal Marwari jaal to modern Indo-Arabic cuffs.
              Prachi brings patience, chemical-free Rajasthani henna, and artistic perfection
              straight to your home or wedding venue across Bhopal.
            </p>

            {/* Conversion CTA Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wide text-white bg-[#111827] hover:bg-[#F04438] transition-all duration-200 shadow-md hover:shadow-lg h-[54px]"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href="#gallery"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-wide text-[#111827] bg-white border border-[rgba(16,24,40,0.25)] hover:border-[#F04438] hover:text-[#F04438] transition-all duration-200 shadow-xs h-[54px]"
              >
                <span>View Design Gallery</span>
              </a>
            </div>

            {/* Micro-trust indicators */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-gray-600 font-medium">
              <div className="flex items-center gap-1.5">
                <MapPinIcon className="w-4 h-4 text-[#F04438]" />
                <span>Serving All Localities in Bhopal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-[#F04438]" />
                <span>100% Skin-Friendly Natural Henna</span>
              </div>
              <div className="flex items-center gap-1.5">
                <SparklesIcon className="w-4 h-4 text-[#F04438]" />
                <span>Bespoke Story & Portrait Motifs</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Artwork Showcase Card with Responsive Slider */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Card wrapper */}
            <div className="relative w-full max-w-md lg:max-w-none rounded-3xl bg-white p-3 sm:p-5 border border-[rgba(228,54,54,0.18)] shadow-lg shadow-red-950/5">
              {/* Responsive Hero Slider */}
              <HeroSlider slides={slides} />

              {/* Bottom Quick-Info Bar */}
              <div className="mt-4 pt-3 border-t border-[rgba(228,54,54,0.12)] flex items-center justify-between px-2 text-xs">
                <div>
                  <p className="font-semibold text-[#111827]">Prachi Mehndi Bhopal</p>
                  <p className="text-gray-500 text-[11px]">Personal Bridal & Occasion Art</p>
                </div>
                <a
                  href="#contact"
                  className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold text-[#F04438] bg-[#FFF1F1] hover:bg-[#F04438] hover:text-white transition-colors"
                >
                  Book Date →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
