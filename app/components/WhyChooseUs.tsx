import React from "react";
import { SparklesIcon, ShieldCheckIcon, MapPinIcon, HeartIcon } from "./Icons";

export function WhyChooseUs() {
  const reasons = [
    {
      title: "100% Personal Work by Prachi",
      description:
        "Your wedding is once in a lifetime. You book directly with Prachi, ensuring consistent intricate line quality and personal attention from start to finish.",
      icon: <SparklesIcon className="w-6 h-6 text-[#F04438]" />,
    },
    {
      title: "Pure, Skin-Safe Natural Henna",
      description:
        "Made with hand-sifted organic Rajasthani henna cones infused with pure eucalyptus, tea tree, and cajeput essential oils. No harmful chemicals or black dyes.",
      icon: <ShieldCheckIcon className="w-6 h-6 text-[#F04438]" />,
    },
    {
      title: "Customized Storytelling Elements",
      description:
        "Incorporate your love story into your hands: groom's name intricately woven into jaal, wedding date, proposal city landmarks, or customized bridal portraits.",
      icon: <HeartIcon className="w-6 h-6 text-[#F04438]" />,
    },
    {
      title: "Convenient Doorstep & Venue Service",
      description:
        "Enjoy your mehndi sitting comfortably at home or in your bridal suite. Prachi travels promptly to all Bhopal residential areas, banquets, and resorts.",
      icon: <MapPinIcon className="w-6 h-6 text-[#F04438]" />,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Why Choose Us
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Dedicated Care for Your Special Occasion
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            We focus on genuine craftsmanship, patient service, and natural henna safety rather
            than hurried rush work. Here is what you can rely on when booking Prachi.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-start gap-5 p-8 rounded-3xl bg-[#FFFDFC] border border-[rgba(228,54,54,0.18)] hover:border-[#F04438]/50 hover:shadow-lg hover:shadow-red-950/5 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FFF1F1] flex items-center justify-center shrink-0 border border-[rgba(228,54,54,0.2)]">
                {reason.icon}
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-[#111827]">
                  {reason.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

