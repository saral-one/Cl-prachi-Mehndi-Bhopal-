"use client";

import React, { useState } from "react";
import { siteConfig } from "../data/siteConfig";
import { WhatsAppIcon, PhoneIcon, MapPinIcon, ClockIcon, SparklesIcon, CheckCircleIcon } from "./Icons";

export function ContactEnquirySection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    occasion: "Full Bridal Mehndi",
    date: "",
    location: "Arera Colony",
    stylePreference: "Royal Bridal Traditional",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!formData.phone.trim()) newErrors.phone = "Please enter your phone/WhatsApp number.";
    if (!formData.date.trim()) newErrors.date = "Please select your event date.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Build structured WhatsApp message
    const messageLines = [
      `*New Mehndi Booking Enquiry - Prachi Mehndi Bhopal*`,
      `• *Client Name:* ${formData.name.trim()}`,
      `• *Contact Number:* ${formData.phone.trim()}`,
      `• *Occasion:* ${formData.occasion}`,
      `• *Event Date:* ${formData.date}`,
      `• *Location in Bhopal:* ${formData.location}`,
      `• *Style Preference:* ${formData.stylePreference}`,
      formData.message.trim() ? `• *Special Notes:* ${formData.message.trim()}` : "",
      `\nHello Prachi, please let me know your availability and pricing for this date.`,
    ].filter(Boolean);

    const fullMessage = messageLines.join("\n");
    setSubmitted(true);

    const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      fullMessage
    )}`;

    // Open WhatsApp in new tab
    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF1F1] border border-[rgba(228,54,54,0.2)]">
            <SparklesIcon className="w-3.5 h-3.5 text-[#F04438]" />
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#F04438]">
              Reserve Your Date
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#111827] tracking-tight font-serif-heading">
            Contact & Booking Enquiry
          </h2>

          <p className="text-base text-gray-600 leading-relaxed">
            Ready to plan your mehndi celebration? Fill out the quick details below to share your
            occasion and connect with Prachi instantly on WhatsApp.
          </p>
        </div>

        {/* Two-Column Booking Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Cards & Bhopal Service Notice */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick WhatsApp Action Box */}
            <div className="p-8 rounded-3xl bg-[#FFF7F7] border border-[rgba(228,54,54,0.2)] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#111827] text-emerald-400 flex items-center justify-center">
                  <WhatsAppIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#111827]">Direct WhatsApp Chat</h3>
                  <p className="text-xs text-gray-500">Fastest response for date availability</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                Connect directly with Prachi to share your reference photos, check open slots, and
                discuss bridal packages.
              </p>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Prachi, I would like to enquire about your mehndi booking in Bhopal."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#111827] hover:bg-[#F04438] transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>Chat on {siteConfig.contact.whatsappDisplay}</span>
              </a>
            </div>

            {/* Direct Phone Call Card */}
            <div className="p-7 rounded-3xl bg-white border border-[rgba(228,54,54,0.18)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF1F1] text-[#F04438] flex items-center justify-center">
                  <PhoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#111827]">Prefer Calling?</h4>
                  <p className="text-xs text-gray-500">{siteConfig.contact.phoneDisplay}</p>
                </div>
              </div>

              <a
                href={siteConfig.contact.phoneNumber}
                className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#111827] border border-gray-300 hover:border-[#F04438] hover:text-[#F04438] transition-colors"
              >
                Call Now
              </a>
            </div>

            {/* Operational Meta */}
            <div className="p-7 rounded-3xl bg-white border border-[rgba(228,54,54,0.18)] space-y-4">
              <div className="flex items-start gap-3">
                <ClockIcon className="w-5 h-5 text-[#F04438] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#111827]">Service Hours</h4>
                  <p className="text-xs text-gray-600 mt-0.5">{siteConfig.contact.serviceHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                <MapPinIcon className="w-5 h-5 text-[#F04438] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#111827]">Service Locations</h4>
                  <p className="text-xs text-gray-600 mt-0.5">{siteConfig.contact.studioAddress}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[rgba(228,54,54,0.2)] shadow-xl shadow-red-950/5">
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-[#111827] font-serif-heading">
                  Event Enquiry Form
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Submitting will launch WhatsApp with your pre-filled enquiry details.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3 animate-in fade-in">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">WhatsApp Launched!</p>
                    <p className="mt-0.5 text-emerald-700">
                      Your enquiry message has been prepared. If WhatsApp didn’t open automatically,
                      you can send it manually to <strong>{siteConfig.contact.whatsappDisplay}</strong>.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                    >
                      Your Full Name <span className="text-[#F04438]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Priya Sharma"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438] transition-all ${
                        errors.name ? "border-red-500 bg-red-50/20" : "border-[rgba(16,24,40,0.18)]"
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                    >
                      Phone / WhatsApp Number <span className="text-[#F04438]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 8871335431"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438] transition-all ${
                        errors.phone ? "border-red-500 bg-red-50/20" : "border-[rgba(16,24,40,0.18)]"
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Occasion & Event Date Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="occasion"
                      className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                    >
                      Occasion Type
                    </label>
                    <select
                      id="occasion"
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[rgba(16,24,40,0.18)] text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438]"
                    >
                      <option value="Full Bridal Mehndi">Full Bridal Mehndi</option>
                      <option value="Engagement / Sagan">Engagement / Sagan</option>
                      <option value="Sangeet & Family Squad">Sangeet & Family Squad</option>
                      <option value="Karwa Chauth / Festive">Karwa Chauth / Festive</option>
                      <option value="Baby Shower / Godh Bharai">Baby Shower / Godh Bharai</option>
                      <option value="Other Occasion">Other Special Event</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="date"
                      className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                    >
                      Event Date <span className="text-[#F04438]">*</span>
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438] transition-all ${
                        errors.date ? "border-red-500 bg-red-50/20" : "border-[rgba(16,24,40,0.18)]"
                      }`}
                    />
                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                  </div>
                </div>

                {/* Location in Bhopal & Preferred Style */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                    >
                      Locality in Bhopal
                    </label>
                    <select
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[rgba(16,24,40,0.18)] text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438]"
                    >
                      {siteConfig.serviceLocalities.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                      <option value="Other Bhopal Locality">Other Locality in Bhopal</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="stylePreference"
                      className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                    >
                      Preferred Style
                    </label>
                    <select
                      id="stylePreference"
                      name="stylePreference"
                      value={formData.stylePreference}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[rgba(16,24,40,0.18)] text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438]"
                    >
                      <option value="Royal Bridal Traditional">Royal Bridal Traditional</option>
                      <option value="Indo-Arabic Contemporary">Indo-Arabic Contemporary</option>
                      <option value="Traditional Rajasthani Marwari">Traditional Rajasthani Marwari</option>
                      <option value="Floral Mandala & Lotus">Floral Mandala & Lotus</option>
                      <option value="Minimalist Cuffs & Chains">Minimalist Cuffs & Chains</option>
                      <option value="Undecided / Open to Consultation">Undecided / Need Consultation</option>
                    </select>
                  </div>
                </div>

                {/* Message / Notes */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-wider font-semibold text-[#111827] mb-1.5"
                  >
                    Special Requests or Guest Count (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="e.g. Need hands up to elbow and feet mehndi; also 4 bridesmaids interested."
                    className="w-full px-4 py-3 rounded-xl border border-[rgba(16,24,40,0.18)] text-sm text-[#111827] bg-[#FFFDFC] focus:outline-none focus:ring-2 focus:ring-[#F04438]/20 focus:border-[#F04438]"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-3 py-4 px-8 rounded-full text-sm font-semibold tracking-wide text-white bg-[#111827] hover:bg-[#F04438] transition-all duration-200 shadow-md cursor-pointer"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
                    <span>Send Enquiry on WhatsApp</span>
                  </button>
                  <p className="text-center text-[11px] text-gray-400 mt-2">
                    🔒 No spam. Opens direct 1-on-1 private WhatsApp chat with Prachi.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
