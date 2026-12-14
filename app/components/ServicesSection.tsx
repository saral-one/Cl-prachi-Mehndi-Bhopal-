"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon, ClockIcon, CheckCircleIcon, SparklesIcon } from "./Icons";
import { CelebrationCard } from "@/lib/types";

interface ServicesSectionProps {
  cards?: CelebrationCard[];
}

export function ServicesSection({ cards }: ServicesSectionProps) {
  // Use passed cards if provided, otherwise convert siteConfig.services
  const displayCards: CelebrationCard[] = cards
    ? cards.filter((c) => c.enabled)
    : siteConfig.services.map((s, idx) => ({
        id: s.id,
        title: s.title,
        subtitle: s.subtitle,
        description: s.description,
        coverage: s.coverage,
        estimatedTime: s.estimatedTime,
        idealFor: s.idealFor,
        features: s.features,
        images: [s.image],
        category: s.category,
        enabled: true,
        order: idx + 1,
      }));

  const getServiceWhatsAppUrl = (card: CelebrationCard) => {
    const text = `Hello Prachi, I would like to enquire about the pricing and availability for "${card.title}" in Bhopal.`;
    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Mehndi Services in Bhopal
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Artistry Tailored to Every Celebration
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Every occasion calls for its own mood and detail. Explore our specialized mehndi
            categories below, crafted with fresh natural henna and customized to your attire.
          </p>
        </div>

        {/* Services Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayCards.map((card) => (
            <ServiceCardItem
              key={card.id}
              card={card}
              whatsappUrl={getServiceWhatsAppUrl(card)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCardItem({
  card,
  whatsappUrl,
}: {
  card: CelebrationCard;
  whatsappUrl: string;
}) {
  const images = Array.isArray(card.images) && card.images.length > 0
    ? card.images
    : ["/images/bridal-mehndi.svg"];

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="flex flex-col rounded-3xl bg-white border border-[rgba(228,54,54,0.18)] hover:border-[#F04438]/40 hover:shadow-xl hover:shadow-red-950/5 transition-all duration-300 overflow-hidden group">
      {/* Service Preview Image Container with Multi-image navigation */}
      <div className="relative aspect-[16/10] w-full bg-[#FFF9F9] overflow-hidden select-none">
        <Image
          src={images[activeImgIndex] || "/images/bridal-mehndi.svg"}
          alt={`${card.title} preview ${activeImgIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />

        {/* Category Pill Badge */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold uppercase tracking-wider text-[#F04438] border border-[rgba(228,54,54,0.15)] shadow-xs z-10">
          {card.category}
        </div>

        {/* Multi-image indicators and arrows if more than 1 image */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous card image"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/80 hover:bg-[#F04438] hover:text-white text-[#111827] flex items-center justify-center shadow-xs transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next card image"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/80 hover:bg-[#F04438] hover:text-white text-[#111827] flex items-center justify-center shadow-xs transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-xs">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImgIndex(idx);
                  }}
                  aria-label={`View photo ${idx + 1}`}
                  className={`rounded-full transition-all duration-200 ${
                    idx === activeImgIndex
                      ? "w-3 h-1.5 bg-[#F04438]"
                      : "w-1.5 h-1.5 bg-white/70"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-semibold text-[#111827] group-hover:text-[#F04438] transition-colors">
              {card.title}
            </h3>
            {card.subtitle && (
              <p className="text-xs text-[#F04438] font-medium tracking-wide mt-0.5">
                {card.subtitle}
              </p>
            )}
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            {card.description}
          </p>

          {/* Coverage & Time Meta */}
          {(card.coverage || card.estimatedTime) && (
            <div className="pt-2 pb-1 border-y border-[rgba(228,54,54,0.1)] space-y-2 text-xs text-gray-700">
              {card.coverage && (
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#111827]">Coverage:</span>
                  <span className="text-gray-600 truncate">{card.coverage}</span>
                </div>
              )}
              {card.estimatedTime && (
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-3.5 h-3.5 text-[#F04438]" />
                  <span className="font-semibold text-[#111827]">Duration:</span>
                  <span className="text-gray-600">{card.estimatedTime}</span>
                </div>
              )}
            </div>
          )}

          {/* Feature Highlights */}
          {Array.isArray(card.features) && card.features.length > 0 && (
            <ul className="space-y-1.5 pt-1">
              {card.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                  <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Card Action */}
        <div className="pt-4 border-t border-[rgba(228,54,54,0.1)] flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold block">
              Pricing
            </span>
            <span className="text-xs font-bold text-[#111827]">
              Enquire for Pricing
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-xs"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </div>
  );
}
