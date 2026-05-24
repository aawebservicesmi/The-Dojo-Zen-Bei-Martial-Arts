// ============================================================
// BUSINESS CONFIG — THE DOJO ZEN BEI MARTIAL ARTS
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "fitness",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "The Dojo Zen Bei Martial Arts",
    shortName: "Dojo Zen Bei",
    tagline: "Building Strength, Discipline, and Community",
    description:
      "The Dojo Zen Bei Martial Arts offers structured training for all ages, focusing on skill development, confidence, and respect through a variety of martial arts disciplines.",
    type: "service",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#8B0000", // dark red
    secondaryColor: "#000000", // black
    accentColor: "#FFD700", // gold
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#fff5f5",
    fontHeading: "Roboto Slab",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "",
    phoneRaw: "",
    email: "",
    address: {
      street: "3978 Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 8:00 PM" },
    { days: "Saturday", time: "10:00 AM – 5:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: { text: "Preparing your training journey...", logoText: "DZB" },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Classes", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Discipline", "Strength", "Focus", "Community"],
    title: "The Dojo Zen Bei Martial Arts",
    titleEmoji: "🥋",
    description:
      "Train with experienced instructors in a supportive environment. From beginners to advanced students, we offer programs that build confidence and skill.",
    stats: [
      { number: 0, label: "Reviews" },
      { number: 0, label: "Rating" },
    ],
    primaryBtn: { label: "Join a Class", href: "#contact" },
    secondaryBtn: { label: "Our Programs", href: "#services" },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Programs",
    heading: "Martial Arts Training for All Levels",
    description:
      "From group classes to private lessons, our curriculum is designed to develop technique, fitness, and personal growth.",
    ctaLabel: "Enroll Now →",
    ctaHref: "#contact",
    items: [
      {
        name: "Group Classes",
        description: "Structured classes for kids and adults.",
        badge: "All Ages",
      },
      {
        name: "Private Lessons",
        description: "One‑on‑one training tailored to your goals.",
        badge: "Personalized",
      },
      {
        name: "Kids Program",
        description: "Fun, safe training for children ages 5‑12.",
        badge: "Start Early",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Approach",
    heading: "Quality Instruction & Community",
    badgeNumber: "01",
    badgeText: "Expert Coaches",
    imageAlt: "Dojo training session",
    features: [
      {
        icon: "👨‍🏫",
        title: "Experienced Instructors",
        description: "Certified masters with years of teaching experience.",
      },
      {
        icon: "🤼",
        title: "Traditional Techniques",
        description: "Respect for classic martial arts forms and discipline.",
      },
      {
        icon: "💪",
        title: "Fitness Focus",
        description: "Improve strength, flexibility, and endurance.",
      },
      {
        icon: "🤝",
        title: "Community Spirit",
        description: "Supportive environment fostering camaraderie.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "From Tradition to Modern Training",
    paragraphs: [
      "Founded to bring high‑quality martial arts instruction to Troy, The Dojo Zen Bei blends traditional discipline with modern training methods.",
      "Our mission is to empower students of all ages to achieve physical fitness, mental focus, and personal confidence through martial arts.",
    ],
    quote: "'The mat is where character is forged.'",
    quoteTranslation: "We build confidence and respect through practice.",
    pullQuote: "We don’t just teach techniques; we shape character.",
    pullQuoteAuthor: "The Dojo Zen Bei Team",
    ctaLabel: "Start Training",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Classes & Programs",
    cards: [
      {
        emoji: "👦",
        title: "Kids Classes",
        body: "Fun, safe martial arts for ages 5‑12.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "🧑",
        title: "Adult Classes",
        body: "Structured curriculum for all skill levels.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "🤝",
        title: "Private Lessons",
        body: "Personalized training to accelerate progress.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "Professional instruction, welcoming atmosphere, and real skill development.",
    source: "Student Review",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      {
        label: "Free Trial Class",
        detail: "First class free for new students",
      },
      {
        label: "Family Discount",
        detail: "10% off for families enrolling together",
      },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "The Dojo Zen Bei — Martial Arts for Life",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Classes", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================
