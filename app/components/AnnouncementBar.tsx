import React from "react";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon } from "./Icons";

export function AnnouncementBar() {
  if (!siteConfig.announcement.enabled) return null;

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I would like to check availability for mehndi booking in Bhopal."
  )}`;

  return (
    <aside
      aria-label="Seasonal announcement"
      className="bg-[#111827] text-white py-2 px-4 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F04438] text-white font-semibold text-[11px] tracking-wider uppercase">
          {siteConfig.announcement.badge}
        </span>
        <span className="text-gray-200 text-center font-medium">
          {siteConfig.announcement.text}
        </span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#F04438] hover:text-white transition-colors duration-150 font-semibold underline underline-offset-4 cursor-pointer"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>{siteConfig.announcement.cta}</span>
        </a>
      </div>
    </aside>
  );
}

