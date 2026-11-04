import React from "react";
import { siteConfig } from "../data/siteConfig";
import { CalendarIcon, WhatsAppIcon } from "./Icons";

export function BookingProcess() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I would like to check availability and start my mehndi booking process."
  )}`;

  return (
    <section id="process" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <CalendarIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              How Booking Works
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Simple, Transparent, and Stress-Free
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Planning a wedding or celebration should feel effortless. Follow these straightforward
            steps to consult directly with Prachi and reserve your celebration date.
          </p>
        </div>

        {/* 4-Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.bookingProcess.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col justify-between p-7 rounded-3xl bg-[#FFFDFC] border border-[rgba(228,54,54,0.18)] hover:border-[#F04438]/50 hover:shadow-lg hover:shadow-red-950/5 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-2xl font-bold font-serif-heading text-[#F04438]">
                    {item.step}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#FFF1F1] text-[#F04438] flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-[#111827] mb-2.5">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-[rgba(228,54,54,0.1)] text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Step {index + 1} of 4
              </div>
            </div>
          ))}
        </div>

        {/* Direct CTA under Process */}
        <div className="mt-14 text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wide text-white bg-[#111827] hover:bg-[#F04438] transition-all duration-200 shadow-md"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
            <span>Start Your Booking on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

