import React from "react";
import { siteConfig } from "../data/siteConfig";
import { SparklesIcon, ShieldCheckIcon, MapPinIcon, HeartIcon } from "./Icons";

export function TrustHighlights() {
  const iconMap: Record<string, React.ReactNode> = {
    palette: <SparklesIcon className="w-5 h-5 text-[#F04438]" />,
    leaf: <ShieldCheckIcon className="w-5 h-5 text-[#F04438]" />,
    "map-pin": <MapPinIcon className="w-5 h-5 text-[#F04438]" />,
    "heart-handshake": <HeartIcon className="w-5 h-5 text-[#F04438]" />,
  };

  return (
    <section className="py-10 border-y border-[rgba(228,54,54,0.15)] bg-[#FFFDFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.highlights.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[rgba(228,54,54,0.12)] hover:border-[rgba(228,54,54,0.3)] transition-all duration-200 shadow-xs"
            >
              <div className="w-10 h-10 rounded-full bg-[#FFF1F1] flex items-center justify-center shrink-0">
                {iconMap[item.icon] || <SparklesIcon className="w-5 h-5 text-[#F04438]" />}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#111827]">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

