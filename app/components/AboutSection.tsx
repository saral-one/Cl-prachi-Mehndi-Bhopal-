import React from "react";
import Image from "next/image";
import { siteConfig } from "../data/siteConfig";
import { HeartIcon, CheckCircleIcon, MapPinIcon, WhatsAppIcon } from "./Icons";

export function AboutSection() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I would like to talk with you about mehndi booking for my upcoming event in Bhopal."
  )}`;

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFFDFC] border-t border-[rgba(228,54,54,0.15)] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Profile / Artistry Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md rounded-3xl bg-white p-4 border border-[rgba(228,54,54,0.2)] shadow-xl shadow-red-950/5">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FFF5F5] flex items-center justify-center">
                <Image
                  src="/images/bridal-mehndi.svg"
                  alt="Prachi Mehndi Bhopal Artist Craftsmanship"
                  fill
                  sizes="(max-width: 1024px) 100vw, 448px"
                  loading="lazy"
                  className="object-contain p-4"
                />
              </div>

              {/* Local Artist Caption */}
              <div className="mt-4 pt-3 border-t border-[rgba(228,54,54,0.12)] text-center">
                <h4 className="text-base font-semibold text-[#111827]">
                  {siteConfig.brand.artistName} • Prachi Mehndi Bhopal
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Dedicated Bridal & Occasion Mehndi Artist
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Text Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
              <HeartIcon className="w-3.5 h-3.5 text-[#F04438]" />
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
                About Prachi Mehndi Bhopal
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
              Artistic Passion, Warmth, and Respect for Tradition
            </h2>

            <p className="text-base text-gray-700 leading-relaxed font-normal">
              Mehndi is more than a pre-wedding custom—it is a deeply personal ritual of celebration,
              love, and adornment. At <strong>Prachi Mehndi Bhopal</strong>, the focus is entirely on
              providing a serene, attentive, and joyous experience for each bride and family.
            </p>

            <p className="text-base text-gray-700 leading-relaxed font-normal">
              Whether you envision royal Rajasthani storytelling motifs filled with peacocks and
              kalash, or modern minimalist cuffs with flowing Arabic bels, every cone is freshly prepared
              with certified organic henna and skin-safe natural essential oils for rich, deep stains.
            </p>

            {/* Core Values Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm text-gray-800">
                <CheckCircleIcon className="w-4 h-4 text-[#F04438] shrink-0" />
                <span>100% Direct Artist Application</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-800">
                <CheckCircleIcon className="w-4 h-4 text-[#F04438] shrink-0" />
                <span>Chemical-Free Natural Paste</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-800">
                <CheckCircleIcon className="w-4 h-4 text-[#F04438] shrink-0" />
                <span>Punctual Venue & Home Travel</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-800">
                <CheckCircleIcon className="w-4 h-4 text-[#F04438] shrink-0" />
                <span>Custom Groom Names & Dates</span>
              </div>
            </div>

            {/* Service Localities Chip Cloud */}
            <div className="pt-4 border-t border-[rgba(228,54,54,0.15)] space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-600">
                <MapPinIcon className="w-3.5 h-3.5 text-[#F04438]" />
                <span>Service Available Across Bhopal Localities:</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {siteConfig.serviceLocalities.map((locality) => (
                  <span
                    key={locality}
                    className="px-2.5 py-1 rounded-full bg-white border border-[rgba(228,54,54,0.15)] text-[11px] font-medium text-gray-700"
                  >
                    {locality}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>Speak with Prachi on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

