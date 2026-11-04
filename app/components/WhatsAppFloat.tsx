import React from "react";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I am visiting your website and would like to enquire about mehndi services in Bhopal."
  )}`;

  return (
    <aside
      aria-label="Quick contact"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Prachi on WhatsApp"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#111827] text-white hover:bg-[#F04438] transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 border border-white/20"
      >
        <div className="relative">
          <WhatsAppIcon className="w-6 h-6 text-emerald-400" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
        </div>
        <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}

