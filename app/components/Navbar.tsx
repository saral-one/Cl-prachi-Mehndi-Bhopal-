"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon, PhoneIcon, MenuIcon, CloseIcon } from "./Icons";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Prachi, I would like to enquire about your mehndi booking in Bhopal."
  )}`;

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Booking Process", href: "#process" },
    { label: "Aftercare", href: "#aftercare" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[rgba(228,54,54,0.15)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand / Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-48 h-12">
              <Image
                src="/images/logo.svg"
                alt="Prachi Mehndi Bhopal Logo"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.08em] font-semibold text-[#111827] hover:text-[#F04438] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={siteConfig.contact.phoneNumber}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.05em] text-[#111827] border border-[rgba(16,24,40,0.2)] hover:border-[#F04438] hover:text-[#F04438] transition-all duration-150"
              title="Call Prachi directly"
            >
              <PhoneIcon className="w-3.5 h-3.5" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-[0.08em] font-semibold text-white bg-[#111827] hover:bg-[#F04438] transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>Book on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#111827] hover:text-[#F04438] focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[rgba(228,54,54,0.15)] bg-white px-4 pt-4 pb-6 space-y-4 shadow-lg animate-in fade-in duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-semibold tracking-wider uppercase text-[#111827] hover:bg-[#FFF1F1] hover:text-[#F04438] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-sm font-semibold tracking-wide text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>Book on WhatsApp</span>
            </a>

            <a
              href={siteConfig.contact.phoneNumber}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-semibold text-[#111827] border border-gray-300 hover:border-[#F04438] hover:text-[#F04438] transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>Call: {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

