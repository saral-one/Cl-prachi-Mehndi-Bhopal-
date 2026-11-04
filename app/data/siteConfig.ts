/**
 * PRACHI MEHNDI BHOPAL - SITE CONFIGURATION & CONTENT SOURCE OF TRUTH
 * 
 * Update your contact details, service descriptions, gallery items,
 * and FAQs here. All components dynamically consume this data.
 */

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverage: string;
  estimatedTime: string;
  idealFor: string;
  features: string[];
  image: string;
  category: "bridal" | "engagement" | "festive" | "family" | "arabic" | "rajasthani";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "all" | "bridal" | "arabic" | "traditional" | "floral" | "minimal";
  categoryLabel: string;
  description: string;
  image: string;
  accentColor?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  locality: string;
  occasion: string;
  feedback: string;
  date: string;
  ratingStars: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "booking" | "service" | "henna" | "pricing";
}

export const siteConfig = {
  brand: {
    name: "Prachi Mehndi Bhopal",
    shortName: "Prachi Mehndi",
    artistName: "Prachi",
    tagline: "Dedicated Bridal & Occasion Mehndi Artistry in Bhopal",
    city: "Bhopal",
    state: "Madhya Pradesh",
    serviceRegion: "Bhopal & Surrounding Venues",
    experienceBio:
      "Prachi is a dedicated Bhopal-based mehndi artist known for detailed bridal craftsmanship, intricate figures, clean symmetry, and rich natural henna stains. Serving brides and families across Bhopal with patience, artistic passion, and personalized care.",
  },

  // =========================================================================
  // CONTACT DETAILS
  // =========================================================================
  contact: {
    // International format without '+' or spaces for WhatsApp link
    whatsappNumber: "918871335431",
    whatsappDisplay: "+91 88713 35431",
    phoneDisplay: "+91 88713 35431",
    phoneNumber: "tel:+918871335431",
    email: "enquiry@prachimehndibhopal.in",
    serviceHours: "9:00 AM – 9:00 PM (Everyday by Appointment)",
    studioAddress: "Available for home & venue appointments across Bhopal, Madhya Pradesh",
  },

  serviceLocalities: [
    "Arera Colony",
    "MP Nagar",
    "Kolar Road",
    "TT Nagar",
    "Gulmohar",
    "Hoshangabad Road",
    "Koh-e-Fiza",
    "Ayodhya Bypass",
    "Bawadiya Kalan",
    "Bairagarh",
    "Chuna Bhatti",
    "Indrapuri",
    "Shahpura",
    "Saket Nagar",
    "Airport Road",
  ],

  announcement: {
    enabled: true,
    badge: "Wedding Season",
    text: "Now accepting Bridal & Occasion Mehndi reservations across Bhopal for 2025–2026 dates.",
    cta: "Check Date Availability",
  },

  highlights: [
    {
      title: "100% Bespoke Artistry",
      description: "Custom bridal figures, portraits, groom names, and unique story motifs.",
      icon: "palette",
    },
    {
      title: "Pure & Natural Henna",
      description: "Chemical-free organic paste with eucalyptus and tea tree oil for deep dark stains.",
      icon: "leaf",
    },
    {
      title: "At Your Doorstep / Venue",
      description: "Punctual travel to your home, banquet, or resort anywhere across Bhopal.",
      icon: "map-pin",
    },
    {
      title: "Direct Artist Consultation",
      description: "One-on-one design discussion with Prachi—no third-party agent or middleman.",
      icon: "heart-handshake",
    },
  ],

  services: [
    {
      id: "full-bridal",
      title: "Full Bridal Mehndi",
      subtitle: "Intricate, bespoke royal artistry for your wedding day",
      description:
        "Comprehensive bridal henna tailored to your personal love story. Includes custom dulha-dulhan portraits, dhol-shehnai motifs, jaali details, hastamelap, and rich wrist-to-elbow patterns.",
      coverage: "Both arms up to elbows + Feet up to mid-calf",
      estimatedTime: "4.5 to 6 hours",
      idealFor: "Weddings, Sangeet & Main Bridal Ceremonies",
      features: [
        "Personalized couple portraits and groom name hidden elegantly",
        "Dense Rajasthani/Marwari jaali and floral lace detailing",
        "Symmetrical feet mehndi matching hand motifs",
        "Includes complimentary post-application lemon-sugar sealant spray",
      ],
      image: "/images/bridal-mehndi.svg",
      category: "bridal",
    },
    {
      id: "engagement-sagan",
      title: "Engagement & Sagan Mehndi",
      subtitle: "Graceful elegance with contemporary balance",
      description:
        "Semi-heavy designs tailored for roka, ring ceremonies, and sagan. Balanced between traditional density and modern negative space for a photogenic, classy statement.",
      coverage: "Palms to mid-forearm (front & back) + Optional feet motifs",
      estimatedTime: "2 to 3 hours",
      idealFor: "Engagements, Roka, Tilak, and Pre-Wedding Parties",
      features: [
        "Modern cuffs and intricate bracelet bands",
        "Fine floral mandalas with shaded petal work",
        "Clean finger jewelry accents",
        "Designed to complement rings and engagement attire",
      ],
      image: "/images/engagement-mehndi.svg",
      category: "engagement",
    },
    {
      id: "arabic-fusion",
      title: "Indo-Arabic & Contemporary Fusion",
      subtitle: "Bold strokes, fluid trails, and breathable elegance",
      description:
        "Featuring fluid diagonal floral bel (creepers), shaded leaves, bold leafy borders, and chic negative space. An eye-catching contemporary style that dries faster and looks striking in photos.",
      coverage: "Palms to wrist or mid-arm with flowing bels",
      estimatedTime: "1 to 2 hours",
      idealFor: "Cocktails, Bridesmaids, Receptions, and Modern Brides",
      features: [
        "High-contrast thick-and-thin line work",
        "Shaded rose and lotus elements",
        "Quick drying and elegant photo aesthetic",
        "Can be applied on front or back hands",
      ],
      image: "/images/arabic-mehndi.svg",
      category: "arabic",
    },
    {
      id: "traditional-marwari",
      title: "Traditional Rajasthani & Marwari",
      subtitle: "Timeless cultural motifs with high pattern density",
      description:
        "Classical heritage patterns featuring peacocks (mor), kalash, elephants (haathi), fine checks (jaali), and detailed borders reflecting rich Indian wedding traditions.",
      coverage: "Full hands, wrists, and feet with continuous intricate fill",
      estimatedTime: "3.5 to 5 hours",
      idealFor: "Traditional Weddings, Godh Bharai, and Cultural Milestones",
      features: [
        "Authentic royal Rajasthani heritage patterns",
        "Dense mesh and lattice (jaali) filling",
        "Traditional auspicious wedding symbols",
        "Dark-staining natural henna paste",
      ],
      image: "/images/traditional-rajasthani.svg",
      category: "rajasthani",
    },
    {
      id: "festive-karwachauth",
      title: "Festive & Occasion Mehndi",
      subtitle: "Celebratory henna for joyous cultural festivals",
      description:
        "Designed for festive occasions such as Karwa Chauth, Teej, Eid, Diwali, Raksha Bandhan, and Chhath Puja. Quick, gorgeous motifs that bring traditional charm.",
      coverage: "Front and back hands up to wrist or forearm",
      estimatedTime: "45 mins to 1.5 hours",
      idealFor: "Karwa Chauth, Haryali Teej, Eid, Diwali, Bhai Dooj",
      features: [
        "Auspicious moon and floral mandalas for Karwa Chauth",
        "Speedy yet neat and intricate application",
        "Special home visit slots available in Bhopal for festival dates",
        "Natural stain that blooms rich within 24–48 hours",
      ],
      image: "/images/festive-mehndi.svg",
      category: "festive",
    },
    {
      id: "guest-family-group",
      title: "Guest & Family Group Mehndi",
      subtitle: "Smooth, coordinated mehndi service for wedding gatherings",
      description:
        "Dedicated group mehndi sessions for sangeet nights, mehendi parties, and bridal squads. Prachi coordinates clean, beautiful designs so all your guests feel pampered on time.",
      coverage: "1 or 2 side hands per guest (customizable packages)",
      estimatedTime: "Custom schedule based on guest count",
      idealFor: "Bridal squad, mother of the bride, sisters & guests",
      features: [
        "Consistent speed and fine finish per guest",
        "Choice of quick modern Arabic bels or traditional round mandalas",
        "Organized pacing to avoid guest waiting queues",
        "Clear per-hand or per-hour group packages available upon enquiry",
      ],
      image: "/images/guest-mehndi.svg",
      category: "family",
    },
  ] as ServiceItem[],

  bookingProcess: [
    {
      step: "01",
      title: "Share Your Event Details",
      description:
        "Connect with Prachi on WhatsApp or phone. Share your celebration date, venue locality in Bhopal, occasion type, and approximate number of hands.",
    },
    {
      step: "02",
      title: "Consult on Design & Get Quote",
      description:
        "Discuss your design vision, coverage level (wrist, mid-arm, or full elbow), custom elements (portraits/names), and receive transparent pricing.",
    },
    {
      step: "03",
      title: "Confirm Your Reservation",
      description:
        "Lock in your preferred date and time slot in Prachi’s calendar. Relax knowing your mehndi artist is reserved exclusively for your big day.",
    },
    {
      step: "04",
      title: "Enjoy Your Celebrations",
      description:
        "Prachi arrives at your venue or home on time with fresh organic henna cones and aftercare sealant for a stress-free, beautiful experience.",
    },
  ],

  gallery: [
    {
      id: "gal-1",
      title: "Royal Bridal Portrait & Jaali Hands",
      category: "bridal",
      categoryLabel: "Bridal",
      description: "Intricate royal wedding motifs with custom bride & groom silhouettes and fine mesh jaal.",
      image: "/images/gallery-1.svg",
    },
    {
      id: "gal-2",
      title: "Graceful Indo-Arabic Floral Trail",
      category: "arabic",
      categoryLabel: "Arabic Fusion",
      description: "Flowing diagonal bel with bold shaded petals and negative space bracelet cuff.",
      image: "/images/gallery-2.svg",
    },
    {
      id: "gal-3",
      title: "Traditional Marwari Peacock & Kalash",
      category: "traditional",
      categoryLabel: "Traditional",
      description: "Heritage Rajasthani density featuring auspicious peacocks, paisleys, and lotus buds.",
      image: "/images/gallery-3.svg",
    },
    {
      id: "gal-4",
      title: "Symmetrical Bridal Feet Henna",
      category: "bridal",
      categoryLabel: "Bridal",
      description: "Delicate payal border, ankle cuffs, and intricate toe caps designed for wedding sandals.",
      image: "/images/gallery-4.svg",
    },
    {
      id: "gal-5",
      title: "Contemporary Minimalist Wrist Cuff",
      category: "minimal",
      categoryLabel: "Minimal",
      description: "Chic geometric and vine wristband with minimalist finger chains for modern occasions.",
      image: "/images/gallery-5.svg",
    },
    {
      id: "gal-6",
      title: "Festive Circular Mandala & Lotus Palms",
      category: "floral",
      categoryLabel: "Floral",
      description: "Classic round central mandala with surrounded concentric rings and lotus accents.",
      image: "/images/gallery-6.svg",
    },
    {
      id: "gal-7",
      title: "Dense Forearm Bridal Glove Design",
      category: "bridal",
      categoryLabel: "Bridal",
      description: "Full coverage from fingertips to mid-elbow with multi-layered checks and lace.",
      image: "/images/gallery-7.svg",
    },
    {
      id: "gal-8",
      title: "Backhand Hanging Garland Bel",
      category: "arabic",
      categoryLabel: "Arabic Fusion",
      description: "Graceful hanging chain motif with leaf accents framing the back of the hand.",
      image: "/images/gallery-8.svg",
    },
  ] as GalleryItem[],

  aftercareGuide: [
    {
      number: "1",
      title: "Keep Paste On For 6–8 Hours",
      tip: "Let the natural henna dry naturally and rest on the skin. The longer it stays, the deeper the dye penetrates the skin layers.",
    },
    {
      number: "2",
      title: "Apply Lemon & Sugar Mist",
      tip: "Once semi-dry, dab a light warm mixture of lemon juice and sugar to seal the paste and prevent premature flaking.",
    },
    {
      number: "3",
      title: "Warm Clove Fume (Laung Bhap)",
      tip: "Gently hold your hands over the warm fumes of roasted cloves on a pan. The heat encourages rich dark mahogany oxidation.",
    },
    {
      number: "4",
      title: "Avoid Water for 12–24 Hours",
      tip: "Scrape paste off gently with oil (mustard or coconut); do not wash with soap and water immediately. Color matures to deepest dark over 48 hours.",
    },
  ],

  faqs: [
    {
      id: "faq-1",
      category: "booking",
      question: "How far in advance should I book my bridal mehndi in Bhopal?",
      answer:
        "For wedding season (October to March and May to July), we recommend booking 1 to 3 months in advance to guarantee your preferred date and time slot. For engagements and festival dates, 1 to 2 weeks advance notice is typically sufficient.",
    },
    {
      id: "faq-2",
      category: "service",
      question: "Do you travel to my home or hotel venue in Bhopal?",
      answer:
        "Yes! Prachi provides doorstep service across all localities of Bhopal, including Arera Colony, MP Nagar, Kolar, TT Nagar, Hoshangabad Road, Koh-e-Fiza, and wedding resorts on the outskirts. Travel logistics are coordinated transparently during booking.",
    },
    {
      id: "faq-3",
      category: "henna",
      question: "Is the henna paste 100% natural and skin-safe?",
      answer:
        "Absolutely. Only fresh, hand-sifted natural Rajasthani henna powder mixed with pure essential oils (eucalyptus, tea tree, and cajeput) is used. No harsh chemicals, PPD, or black dye additives are ever used, making it completely gentle on sensitive skin.",
    },
    {
      id: "faq-4",
      category: "booking",
      question: "Can I customize the bridal motifs (groom name, portraits, wedding dates)?",
      answer:
        "Yes! Every bridal order is bespoke. You can share your wedding hashtags, groom’s name, save-the-date numbers, couple silhouettes, or any special personal symbol you wish to incorporate into your palms or forearms.",
    },
    {
      id: "faq-5",
      category: "service",
      question: "Can you accommodate mehndi for the bridal squad and family guests?",
      answer:
        "Yes. We offer dedicated family and sangeet packages for sisters, mothers, and wedding guests. Please mention the estimated count of guests when enquiring so we can schedule appropriate time intervals.",
    },
    {
      id: "faq-6",
      category: "pricing",
      question: "How is the pricing determined and how can I get a quote?",
      answer:
        "Pricing is based on design complexity, forearm coverage length (wrist, mid-arm, or elbow), whether feet mehndi is included, and guest count. Contact Prachi directly via WhatsApp or phone with your requirements to receive a fast, transparent quote.",
    },
    {
      id: "faq-7",
      category: "service",
      question: "How long does a bridal mehndi session usually take?",
      answer:
        "A full bridal mehndi (both hands front and back up to elbows, plus feet up to mid-calf) usually takes between 4.5 to 6 hours. Prachi ensures a patient, calm, and relaxed pace so the bride feels comfortable throughout.",
    },
  ],

  testimonials: [
    {
      id: "t-1",
      clientName: "Neha Sharma",
      locality: "Arera Colony, Bhopal",
      occasion: "Bridal Mehndi",
      feedback:
        "Prachi made my bridal mehndi experience so calm and special. The intricate portrait and jaali work was admired by all our wedding guests, and the stain turned a deep, dark brown. Highly recommend her for every Bhopal bride!",
      date: "Wedding Season 2024",
      ratingStars: 5,
    },
    {
      id: "t-2",
      clientName: "Pooja Verma",
      locality: "Gulmohar, Bhopal",
      occasion: "Engagement Ceremony",
      feedback:
        "Loved the neatness and symmetry of the cuffs and floral bel. Prachi arrived right on time at our home and was so polite and patient. The natural henna smelled wonderful.",
      date: "December 2024",
      ratingStars: 5,
    },
    {
      id: "t-3",
      clientName: "Anjali Jain",
      locality: "Kolar Road, Bhopal",
      occasion: "Sangeet & Family Mehndi",
      feedback:
        "Booked Prachi for my sister's wedding and all our bridesmaids were thrilled. Fast, clean designs and everyone received personal attention. The aftercare tips really helped!",
      date: "January 2025",
      ratingStars: 5,
    },
  ],
};
