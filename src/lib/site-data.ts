import type { AccentName } from "@/components/site/motion-primitives";

export const NAV_LINKS = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "Approach", href: "#approach" },
  { label: "Services", href: "#services" },
  { label: "Speciality", href: "#speciality" },
  { label: "Work", href: "#accounts" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  "Branding & Creative Consultancy",
  "Website Design & Development",
  "Social Media Marketing",
  "Content Creation",
  "Ecommerce & Online Scaling Strategy",
  "Business Development",
  "Packaging Design",
  "Influencer Marketing & Campaign Management",
  "Performance Marketing",
];

export const MARQUEE_WORDS = [
  "Branding",
  "Strategy",
  "Content",
  "Growth",
  "Social Media",
  "Packaging",
  "Performance",
];

export type AccountGroup = {
  category: string;
  accent: AccentName;
  items: { name: string; note: string }[];
};

export const ACCOUNT_GROUPS: AccountGroup[] = [
  {
    category: "Jewellery",
    accent: "gold",
    items: [
      { name: "Le Marquise", note: "Diamond, Polki & Kundan Jewellery" },
      { name: "Semparia", note: "IGI-Certified Everyday Diamond Jewellery" },
      { name: "Pearl Box", note: "Fine Freshwater Pearls" },
    ],
  },
  {
    category: "Fashion & Apparel",
    accent: "magenta",
    items: [
      { name: "Moh India", note: "Progressive Handmade Clothing" },
      { name: "Eleven-O-Four (11.04)", note: "Everyday Essentials" },
      { name: "Batua India", note: "Handcrafted Leather Accessories" },
    ],
  },
  {
    category: "Events & Hospitality",
    accent: "red",
    items: [
      { name: "Valiant Events", note: "Destination Wedding Planning & Design" },
      { name: "Knotted Up", note: "Destination Wedding Planners, Goa" },
      { name: "Gourmet Foodworks", note: "Bespoke Culinary Experiences, Hyderabad & Dubai" },
      { name: "Shiro", note: "Asian Restaurant & Signature Cocktail Experience" },
    ],
  },
  {
    category: "Beauty, Wellness & Skincare",
    accent: "teal",
    items: [
      { name: "The Chelmer Clinic", note: "Dermatology & Aesthetics, Delhi" },
      { name: "KLYM", note: "AI-Powered Skin Intelligence App" },
    ],
  },
  {
    category: "Home, Retail & Gifting",
    accent: "mustard",
    items: [
      { name: "Walnut and Co.", note: "Luxury Gifting Studio" },
      { name: "House of Quirk", note: "Lifestyle & Travel Essentials" },
      { name: "Designforth", note: "Bespoke Interior Design Studio, Gurugram" },
    ],
  },
  {
    category: "Education & Lifestyle",
    accent: "teal",
    items: [
      { name: "The Wonder Nest", note: "Montessori Play-School, Delhi" },
      { name: "Krishna Vedic Astro", note: "Parashari Vedic & Jaimini Astrology" },
    ],
  },
];

export const WHY_US = [
  "Boutique attention with agency expertise",
  "Visual consistency across campaigns",
  "Deep understanding of jewellery language — from heritage to modern",
  "360° marketing: creative + performance under one roof",
  'We don\u2019t do "generic." Every frame, word, and ad feels handcrafted',
];