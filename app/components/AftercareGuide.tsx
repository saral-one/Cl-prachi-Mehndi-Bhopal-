import React from "react";
import { siteConfig } from "../data/siteConfig";
import { SparklesIcon } from "./Icons";

export function AftercareGuide() {
  return (
    <section id="aftercare" className="py-20 bg-[#FFF7F7] border-y border-[rgba(228,54,54,0.18)] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[rgba(228,54,54,0.2)]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Mehndi Care Tips
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-semibold text-[#111827] font-serif-heading">
            How to Get a Rich, Dark Henna Stain
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Natural organic henna oxidizes into its deepest mahogany shade over 24 to 48 hours.
            Follow these essential post-application aftercare rituals recommended by Prachi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.aftercareGuide.map((item) => (
            <div
              key={item.number}
              className="p-6 rounded-3xl bg-white border border-[rgba(228,54,54,0.15)] shadow-xs space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#111827] text-white flex items-center justify-center font-bold text-sm">
                0{item.number}
              </div>
              <h3 className="text-base font-semibold text-[#111827]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {item.tip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

