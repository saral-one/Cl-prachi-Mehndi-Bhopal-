"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig } from "../data/siteConfig";
import { SparklesIcon, WhatsAppIcon, CloseIcon } from "./Icons";
import { DesignCategory, DesignCard } from "@/lib/types";

interface GallerySectionProps {
  categories?: DesignCategory[];
  cards?: DesignCard[];
}

export function GallerySection({ categories, cards }: GallerySectionProps) {
  // Enabled categories from props or default
  const enabledCategories: DesignCategory[] = categories
    ? categories.filter((c) => c.enabled)
    : [
        { id: "bridal", name: "Bridal", enabled: true, order: 1 },
        { id: "arabic", name: "Arabic Fusion", enabled: true, order: 2 },
        { id: "traditional", name: "Traditional Marwari", enabled: true, order: 3 },
        { id: "floral", name: "Floral & Mandala", enabled: true, order: 4 },
        { id: "minimal", name: "Minimalist Cuffs", enabled: true, order: 5 },
      ];

  // Enabled cards from props or default
  const enabledCards: DesignCard[] = cards
    ? cards.filter((c) => c.enabled)
    : siteConfig.gallery.map((g, idx) => ({
        id: g.id,
        title: g.title,
        category: g.category,
        description: g.description,
        image: g.image,
        enabled: true,
        order: idx + 1,
      }));

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<DesignCard | null>(null);

  // Category lookup helper for badge label
  const categoryMap = new Map<string, string>();
  enabledCategories.forEach((cat) => {
    categoryMap.set(cat.id, cat.name);
  });

  const filterTabs = [
    { key: "all", label: "All Designs" },
    ...enabledCategories.map((cat) => ({ key: cat.id, label: cat.name })),
  ];

  const filteredItems =
    activeCategory === "all"
      ? enabledCards
      : enabledCards.filter((item) => item.category === activeCategory);

  const getEnquiryWhatsAppUrl = (item: DesignCard) => {
    const text = `Hello Prachi, I really liked the "${item.title}" design from your gallery. Could you let me know details and availability in Bhopal?`;
    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFFDFC] border-y border-[rgba(228,54,54,0.15)] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Design Portfolio
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Curated Mehndi Designs
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Browse our signature patterns across bridal, heritage Marwari, contemporary Arabic, and
            delicate mandalas. Filter by your preferred style and click any design to enlarge.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCategory(tab.key)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#111827] text-white shadow-sm"
                    : "bg-white text-gray-700 border border-[rgba(228,54,54,0.18)] hover:border-[#F04438] hover:text-[#F04438]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const categoryLabel = categoryMap.get(item.category) || item.category;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer rounded-3xl bg-white border border-[rgba(228,54,54,0.18)] hover:border-[#F04438]/60 hover:shadow-xl hover:shadow-red-950/5 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Image Frame */}
                <div className="relative aspect-[4/5] w-full bg-[#FFF7F7] overflow-hidden">
                  <Image
                    src={item.image || "/images/bridal-mehndi.svg"}
                    alt={`${item.title} by Prachi Mehndi Bhopal`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[11px] font-semibold uppercase tracking-wider text-[#F04438] border border-[rgba(228,54,54,0.15)] shadow-xs">
                    {categoryLabel}
                  </div>
                </div>

                {/* Info Snippet */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#111827] group-hover:text-[#F04438] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[rgba(228,54,54,0.1)] flex items-center justify-between text-xs text-[#F04438] font-semibold">
                    <span>Click to view details</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lightbox / Detail Modal */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-[rgba(228,54,54,0.2)] shadow-2xl space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
                aria-label="Close modal"
              >
                <CloseIcon className="w-5 h-5" />
              </button>

              {/* Large Image Preview */}
              <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#FFF7F7] overflow-hidden border border-[rgba(228,54,54,0.15)]">
                <Image
                  src={selectedItem.image || "/images/bridal-mehndi.svg"}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 576px"
                  className="object-contain p-4"
                />
              </div>

              {/* Modal Body */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full bg-[#FFF1F1] text-[11px] font-semibold uppercase tracking-wider text-[#F04438]">
                    {categoryMap.get(selectedItem.category) || selectedItem.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-[#111827] font-serif-heading">
                  {selectedItem.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={getEnquiryWhatsAppUrl(selectedItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  <span>Enquire About This Design</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
