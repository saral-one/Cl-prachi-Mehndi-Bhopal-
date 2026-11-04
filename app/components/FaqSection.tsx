"use client";

import React, { useState } from "react";
import { siteConfig } from "../data/siteConfig";
import { ChevronDownIcon, SparklesIcon, WhatsAppIcon } from "./Icons";

export function FaqSection() {
  // Open the first FAQ by default
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I have a specific question about mehndi booking in Bhopal."
  )}`;

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-[#FFFDFC] border-t border-[rgba(228,54,54,0.15)] scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Got Questions?
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Frequently Asked Questions
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Everything you need to know about booking, design customization, organic henna, and
            doorstep service in Bhopal.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {siteConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-[rgba(228,54,54,0.18)] bg-white overflow-hidden transition-all duration-200 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer hover:bg-[#FFF9F9] transition-colors"
                >
                  <span className="text-base font-semibold text-[#111827] pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#FFF1F1] flex items-center justify-center shrink-0 text-[#F04438] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    className="px-5 pb-6 sm:px-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 animate-in fade-in duration-150"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unanswered Question Prompt */}
        <div className="mt-12 p-6 rounded-3xl bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)] text-center sm:flex sm:items-center sm:justify-between gap-4">
          <div className="text-left mb-4 sm:mb-0">
            <h4 className="text-sm font-semibold text-[#111827]">
              Have a question not listed here?
            </h4>
            <p className="text-xs text-gray-600 mt-0.5">
              Chat directly with Prachi to discuss your specific event requirements.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

