"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { HeroSlide } from "@/lib/types";

interface HeroSliderProps {
  slides?: HeroSlide[];
}

export function HeroSlider({ slides = [] }: HeroSliderProps) {
  const enabledSlides = slides.filter((s) => s.enabled);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const total = enabledSlides.length;

  const nextSlide = useCallback(() => {
    if (total > 1) {
      setCurrentIndex((prev) => (prev + 1) % total);
    }
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total > 1) {
      setCurrentIndex((prev) => (prev - 1 + total) % total);
    }
  }, [total]);

  // Autoplay timer (5 seconds), paused on hover
  useEffect(() => {
    if (total <= 1 || isHovered) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [total, isHovered, nextSlide]);

  // Fallback visual if no slides are enabled
  if (total === 0) {
    return (
      <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FFF9F9] flex items-center justify-center">
        <Image
          src="/images/hero-mehndi.svg"
          alt="Intricate bridal mehndi design art by Prachi Mehndi Bhopal"
          fill
          sizes="(max-width: 1024px) 100vw, 448px"
          loading="eager"
          fetchPriority="high"
          className="object-contain p-2 hover:scale-[1.02] transition-transform duration-300"
        />
      </div>
    );
  }

  // Single slide (no navigation controls needed)
  if (total === 1) {
    const slide = enabledSlides[0];
    return (
      <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FFF9F9] flex items-center justify-center group">
        <Image
          src={slide.image}
          alt={slide.altText || "Bridal mehndi artwork by Prachi Mehndi Bhopal"}
          fill
          sizes="(max-width: 1024px) 100vw, 448px"
          loading="eager"
          fetchPriority="high"
          className="object-contain p-2 hover:scale-[1.02] transition-transform duration-300"
        />
        {slide.title && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-[#F04438] border border-[rgba(228,54,54,0.15)] shadow-xs">
            {slide.title}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FFF9F9] flex items-center justify-center select-none group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Featured bridal mehndi gallery slider"
    >
      {/* Slides display */}
      {enabledSlides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
            }`}
            aria-hidden={!isActive}
          >
            <Image
              src={slide.image}
              alt={slide.altText || `Bridal mehndi slide ${index + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 448px"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
            />
            {slide.title && (
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[11px] font-semibold text-[#F04438] border border-[rgba(228,54,54,0.15)] shadow-xs">
                {slide.title}
              </div>
            )}
          </div>
        );
      })}

      {/* Navigation Arrows (accessible buttons) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 text-[#111827] hover:bg-[#F04438] hover:text-white flex items-center justify-center shadow-md transition-all duration-200 opacity-80 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#F04438]"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 text-[#111827] hover:bg-[#F04438] hover:text-white flex items-center justify-center shadow-md transition-all duration-200 opacity-80 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#F04438]"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Indicator dots */}
      <div className="absolute bottom-3 left-1/2 -translate-y-0 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xs">
        {enabledSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? "w-5 h-2 bg-[#F04438]"
                : "w-2 h-2 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

