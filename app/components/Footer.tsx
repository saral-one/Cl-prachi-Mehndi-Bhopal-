import React from "react";
import Image from "next/image";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "./Icons";

export function Footer() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I would like to enquire about your mehndi booking in Bhopal."
  )}`;

  return (
    <footer className="bg-[#111827] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Image
              src="/images/logo.svg"
              alt="Prachi Mehndi Bhopal"
              width={192}
              height={48}
              unoptimized
              loading="lazy"
              className="h-12 w-auto max-w-[192px] object-contain object-left brightness-0 invert"
            />

            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Dedicated bridal and occasion mehndi artist serving Bhopal, Madhya Pradesh. Handcrafted
              motifs, 100% natural organic henna, and doorstep service for your most special days.
            </p>

            <div className="pt-2 flex flex-col gap-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 text-[#F04438]" />
                <span>Serving all residential areas & wedding venues in Bhopal</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 text-[#F04438]" />
                <a href={siteConfig.contact.phoneNumber} className="hover:text-white transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-[#F04438]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Mehndi Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Design Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Prachi
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Booking Process
                </a>
              </li>
              <li>
                <a href="#aftercare" className="hover:text-white transition-colors">
                  Henna Stain Aftercare
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Bhopal Service Coverage */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-[#F04438]">
              Service Localities in Bhopal
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Available for home visits and venue appointments in:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {siteConfig.serviceLocalities.slice(0, 10).map((area) => (
                <span
                  key={area}
                  className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-300"
                >
                  {area}
                </span>
              ))}
              <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-300">
                + more Bhopal areas
              </span>
            </div>

            <div className="pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#F04438] hover:bg-[#d9382d] transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © 2025–2026 {siteConfig.brand.name}. Dedicated Local Mehndi Service.
          </p>
          <p className="text-[11px] text-gray-400">
            Business details and contacts can be updated anytime in{" "}
            <code className="text-gray-300 bg-white/5 px-1.5 py-0.5 rounded">
              app/data/siteConfig.ts
            </code>
          </p>
        </div>
      </div>
    </footer>
  );
}
