import React from "react";
import { siteConfig } from "../data/siteConfig";
import { StarIcon, HeartIcon } from "./Icons";

export function TestimonialsSection() {
  if (!siteConfig.testimonials || siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <HeartIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Client Words
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Celebrated by Brides in Bhopal
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Real feedback from brides and families across Bhopal who trusted Prachi Mehndi for
            their wedding and milestone celebrations.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between p-8 rounded-3xl bg-[#FFFDFC] border border-[rgba(228,54,54,0.18)] hover:border-[#F04438]/50 hover:shadow-lg hover:shadow-red-950/5 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* 5 Stars Rating */}
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: t.ratingStars }).map((_, idx) => (
                    <StarIcon key={idx} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                <p className="text-sm text-gray-700 leading-relaxed italic">
                  &ldquo;{t.feedback}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-[rgba(228,54,54,0.12)]">
                <p className="font-semibold text-sm text-[#111827]">{t.clientName}</p>
                <p className="text-xs text-[#F04438] font-medium mt-0.5">
                  {t.occasion} • {t.locality}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">{t.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

