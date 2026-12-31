export type LandingTemplateId =
  | "wireframe"
  | "modern-v2"
  | "variant-a"
  | "variant-b"
  | "variant-c"
  | "variant-d";

export type LandingPageStatus = "published" | "draft";

export interface LpProductOption {
  id: string;
  initial: string;
  name: string;
  brand: string;
  variant: string;
  price: number;
  regularPrice: number;
  slug: string;
  image: string;
  heroBanner: string;
}

export interface LpTemplateMeta {
  id: LandingTemplateId;
  name: string;
  badge: string;
  theme: "light" | "dark";
  description: string;
  chips: string[];
  extraCount: number;
  accentSwatch: string;
  bgSwatch: string;
  figmaRef: string;
}

export type LpSectionIcon =
  | "image"
  | "type"
  | "list"
  | "sparkles"
  | "quote"
  | "check"
  | "star";

export interface LpSectionItem {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  icon: LpSectionIcon;
  enabled: boolean;
  eyebrow: string;
  heading: string;
  description: string;
  benefits: string[];
}

export interface LpSectionTypeOption {
  type: string;
  label: string;
  subtitle: string;
  icon: LpSectionIcon;
}

export interface LpVariantItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  regularPrice: number;
  image: string;
  cardBg: string;
}

export interface LpReviewItem {
  initials: string;
  name: string;
  location: string;
  quote: string;
  avatarBg: string;
  avatarText: string;
}

export interface LpFaqItem {
  question: string;
  answer: string;
}

export interface LpStepItem {
  number: string;
  title: string;
  description: string;
}

export interface LpIngredientItem {
  name: string;
  tag: string;
  description: string;
  result: string;
  image: string;
}

export interface LandingPageRecord {
  id: string;
  productId: string;
  title: string;
  slug: string;
  templateId: LandingTemplateId;
  status: LandingPageStatus;
  views: number;
  orders: number;
  updatedAt: string;
  sections: LpSectionItem[];
}

export const LP_ASSETS = {
  heroBanner: "/images/landing-templates/hero-wireframe.png",
  whyWoman: "/images/landing-templates/why-woman.png",
  ingredientHoney: "/images/landing-templates/ingredient-honey.png",
  ingredientMacadamia: "/images/landing-templates/ingredient-macadamia.png",
  ingredientMusk: "/images/landing-templates/ingredient-musk.png",
  ingredientMoisture: "/images/landing-templates/ingredient-moisture.png",
  bottleWhiteMusk: "/images/landing-templates/bottle-white-musk.png",
  bottleCherryBlossom: "/images/landing-templates/bottle-cherry-blossom.png",
  bottleBabyPowder: "/images/landing-templates/bottle-baby-powder.png",
  bottlePinkGrapefruit: "/images/landing-templates/bottle-pink-grapefruit.png",
  bottleCutoutWhiteMusk: "/images/landing-templates/bottle-cutout-white-musk.png",
  bottleCutoutGrapefruit: "/images/landing-templates/bottle-cutout-grapefruit.png",
} as const;

export const LP_PRODUCTS: LpProductOption[] = [
  {
    id: "kundal-body-lotion",
    initial: "K",
    name: "KUNDAL Honey & Macadamia Body Lotion",
    brand: "KUNDAL",
    variant: "White Musk · 500 ml",
    price: 1450,
    regularPrice: 1850,
    slug: "kundal-honey-macadamia-body-lotion",
    image: LP_ASSETS.bottleWhiteMusk,
    heroBanner: LP_ASSETS.heroBanner,
  },
  {
    id: "cosrx-gel-cleanser",
    initial: "C",
    name: "COSRX Low pH Good Morning Gel Cleanser",
    brand: "COSRX",
    variant: "150 ml",
    price: 999,
    regularPrice: 1200,
    slug: "cosrx-low-ph-good-morning-gel-cleanser",
    image: LP_ASSETS.bottleBabyPowder,
    heroBanner: LP_ASSETS.heroBanner,
  },
  {
    id: "laneige-lip-mask",
    initial: "L",
    name: "Laneige Lip Sleeping Mask — Berry",
    brand: "Laneige",
    variant: "Berry · 20 g",
    price: 1710,
    regularPrice: 2100,
    slug: "laneige-lip-sleeping-mask-berry",
    image: LP_ASSETS.bottleCherryBlossom,
    heroBanner: LP_ASSETS.heroBanner,
  },
  {
    id: "cosrx-snail-mucin",
    initial: "C",
    name: "COSRX Advanced Snail 96 Mucin Essence",
    brand: "COSRX",
    variant: "100 ml",
    price: 1900,
    regularPrice: 2300,
    slug: "cosrx-advanced-snail-96-mucin-essence",
    image: LP_ASSETS.bottlePinkGrapefruit,
    heroBanner: LP_ASSETS.heroBanner,
  },
  {
    id: "anua-heartleaf-toner",
    initial: "A",
    name: "Anua Heartleaf 77% Soothing Toner",
    brand: "Anua",
    variant: "250 ml",
    price: 1690,
    regularPrice: 2050,
    slug: "anua-heartleaf-77-soothing-toner",
    image: LP_ASSETS.bottleWhiteMusk,
    heroBanner: LP_ASSETS.heroBanner,
  },
  {
    id: "jumiso-vitamin-serum",
    initial: "J",
    name: "Jumiso All Day Vitamin Brightening Serum",
    brand: "Jumiso",
    variant: "30 ml",
    price: 1300,
    regularPrice: 1600,
    slug: "jumiso-all-day-vitamin-brightening-serum",
    image: LP_ASSETS.bottlePinkGrapefruit,
    heroBanner: LP_ASSETS.heroBanner,
  },
];

export const LP_TEMPLATES: LpTemplateMeta[] = [
  {
    id: "wireframe",
    name: "Wireframe Clean",
    badge: "CLASSIC",
    theme: "light",
    description:
      "Minimal top bar, hero banner, ingredient cards, variants & 2-col checkout",
    chips: ["Hero", "Ingredients", "Reviews"],
    extraCount: 2,
    accentSwatch: "#FF0080",
    bgSwatch: "#FFFFFF",
    figmaRef: "815:1910",
  },
  {
    id: "modern-v2",
    name: "Modern V2",
    badge: "POPULAR",
    theme: "light",
    description:
      "Floating badges hero, stats row, bento benefits with 0% stickiness & 4 steps",
    chips: ["Bento", "Stats", "How to Use"],
    extraCount: 3,
    accentSwatch: "#FF0080",
    bgSwatch: "#FFF6FA",
    figmaRef: "646:1602",
  },
  {
    id: "variant-a",
    name: "Variant A — Split",
    badge: "SPLIT HERO",
    theme: "light",
    description:
      "Left-right hero, blush step band, WhatsApp FAQ split & clean COD checkout",
    chips: ["Split Hero", "FAQs", "WhatsApp"],
    extraCount: 3,
    accentSwatch: "#FF0080",
    bgSwatch: "#FFF0F6",
    figmaRef: "657:1602",
  },
  {
    id: "variant-b",
    name: "Variant B — Editorial",
    badge: "EDITORIAL",
    theme: "light",
    description:
      "Dark announcement, featured quote review, 2×2 scent grid & compact checkout",
    chips: ["Editorial", "Featured Review", "Compact"],
    extraCount: 3,
    accentSwatch: "#260C18",
    bgSwatch: "#FFF5FA",
    figmaRef: "658:1602",
  },
  {
    id: "variant-c",
    name: "Variant C — Dark Luxe",
    badge: "DARK",
    theme: "dark",
    description:
      "Deep plum luxury aesthetic, 3-col bento, glowing pink CTAs & dark checkout",
    chips: ["Dark Mode", "Bento", "Luxury"],
    extraCount: 3,
    accentSwatch: "#FF0080",
    bgSwatch: "#1D0B14",
    figmaRef: "659:1602",
  },
  {
    id: "variant-d",
    name: "Variant D — Product PDP",
    badge: "ECOMMERCE",
    theme: "light",
    description:
      "4-thumbnail gallery hero, trust bar, radio scent list, 2×2 FAQs & reversed COD",
    chips: ["Gallery", "Radio List", "2×2 FAQ"],
    extraCount: 3,
    accentSwatch: "#FF0080",
    bgSwatch: "#FDF7FA",
    figmaRef: "662:1602",
  },
];

export const INITIAL_LP_SECTIONS: LpSectionItem[] = [
  {
    id: "sec-hero",
    type: "hero",
    title: "Hero",
    subtitle: "Headline, price & order button",
    icon: "image",
    enabled: true,
    eyebrow: "KUNDAL · KOREAN BODY CARE",
    heading: "Deep moisture, zero stickiness.",
    description:
      "KUNDAL Honey & Macadamia Body Lotion — White Musk · 500 ml. Pure natural moisture with honey and macadamia oil, and a soft fragrance that stays all day.",
    benefits: [
      "48-hour deep moisture",
      "No sticky or greasy feel",
      "Original Korean product, sealed pack",
    ],
  },
  {
    id: "sec-about",
    type: "about",
    title: "About Us",
    subtitle: "Title, text, image & 3 benefits",
    icon: "type",
    enabled: true,
    eyebrow: "WHY YOU'LL LOVE IT",
    heading: "Skincare your body will thank you for",
    description:
      "A Korean body lotion made for our weather — deep nourishment from honey and macadamia, in a texture that disappears into your skin.",
    benefits: [
      "48-hour deep moisture",
      "A scent that stays with you",
      "Silky, never sticky",
    ],
  },
  {
    id: "sec-howto",
    type: "how-to-use",
    title: "How to Use",
    subtitle: "4 steps",
    icon: "list",
    enabled: true,
    eyebrow: "HOW TO USE",
    heading: "Four steps to softer skin",
    description: "Simple, quick, and easy to keep up every day.",
    benefits: [
      "After your shower",
      "Two to three pumps",
      "Massage till absorbed",
    ],
  },
  {
    id: "sec-scent",
    type: "scent",
    title: "Choose Your Scent",
    subtitle: "4 scents with prices",
    icon: "sparkles",
    enabled: true,
    eyebrow: "CHOOSE YOUR SCENT",
    heading: "One lotion, four moods",
    description:
      "Same deep-moisture formula in four signature fragrances. White Musk is our most loved — warm, soft and clean.",
    benefits: ["White Musk", "Cherry Blossom", "Baby Powder"],
  },
  {
    id: "sec-testimonials",
    type: "testimonials",
    title: "Testimonials",
    subtitle: "3 customer reviews",
    icon: "star",
    enabled: true,
    eyebrow: "LOVED BY CUSTOMERS",
    heading: "Real reviews, real results",
    description:
      "Hundreds of customers across Bangladesh already made it their daily lotion.",
    benefits: ["Soft all day", "Zero stickiness", "Long-lasting scent"],
  },
  {
    id: "sec-faqs",
    type: "faqs",
    title: "FAQs",
    subtitle: "5 questions & answers",
    icon: "quote",
    enabled: true,
    eyebrow: "FAQS",
    heading: "Questions? Answered.",
    description: "Everything you might want to know before ordering.",
    benefits: ["Original KUNDAL?", "Delivery time?", "Return policy?"],
  },
];

export const LP_SECTION_TYPES: LpSectionTypeOption[] = [
  {
    type: "hero",
    label: "Hero Banner",
    subtitle: "Headline, image & order button",
    icon: "image",
  },
  {
    type: "about",
    label: "About Us",
    subtitle: "Story, image & benefits",
    icon: "type",
  },
  {
    type: "how-to-use",
    label: "How to Use",
    subtitle: "Numbered steps",
    icon: "list",
  },
  {
    type: "scent",
    label: "Choose Your Scent",
    subtitle: "Variants with prices",
    icon: "sparkles",
  },
  {
    type: "gallery",
    label: "Image Gallery",
    subtitle: "Product photos in a grid",
    icon: "image",
  },
  {
    type: "testimonials",
    label: "Testimonials",
    subtitle: "Customer reviews",
    icon: "quote",
  },
  {
    type: "faqs",
    label: "FAQs",
    subtitle: "Questions & answers",
    icon: "check",
  },
  {
    type: "cta",
    label: "CTA Band",
    subtitle: "Offer strip with button",
    icon: "star",
  },
];

export const LP_VARIANTS: LpVariantItem[] = [
  {
    id: "white-musk",
    name: "White Musk",
    subtitle: "Most loved · warm & soft",
    price: 1450,
    regularPrice: 1850,
    image: LP_ASSETS.bottleWhiteMusk,
    cardBg: "#FFF0F6",
  },
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    subtitle: "Light · floral & fresh",
    price: 1450,
    regularPrice: 1850,
    image: LP_ASSETS.bottleCherryBlossom,
    cardBg: "#FFF8D8",
  },
  {
    id: "baby-powder",
    name: "Baby Powder",
    subtitle: "Gentle · clean & cozy",
    price: 1450,
    regularPrice: 1850,
    image: LP_ASSETS.bottleBabyPowder,
    cardBg: "#EFF4FA",
  },
  {
    id: "pink-grapefruit",
    name: "Pink Grapefruit",
    subtitle: "Bright · citrus energy",
    price: 1450,
    regularPrice: 1850,
    image: LP_ASSETS.bottlePinkGrapefruit,
    cardBg: "#FFEFF1",
  },
];

export const LP_INGREDIENTS: LpIngredientItem[] = [
  {
    name: "Honey Extract",
    tag: "Natural Moisture",
    description:
      "Pure honey extract locks in moisture and calms dry, irritated skin. Rich in antioxidants, it leaves skin soft, smooth and glowing all day long.",
    result: "Result: soft, calm, glowing skin",
    image: LP_ASSETS.ingredientHoney,
  },
  {
    name: "Macadamia Oil",
    tag: "Deep Nourishment",
    description:
      "Feeds your skin with the same lipids it loses every day — so dry, flaky patches are simply gone with zero greasy feeling.",
    result: "Result: nourished, rich glowing feel",
    image: LP_ASSETS.ingredientMacadamia,
  },
  {
    name: "White Musk",
    tag: "Signature Scent",
    description:
      "The soft signature fragrance of this lotion — warm, clean and gentle. It lingers on your skin for hours, never overpowering.",
    result: "Result: fresh scent that lasts all day",
    image: LP_ASSETS.ingredientMusk,
  },
  {
    name: "48H Moisture Lock",
    tag: "Long-Lasting Care",
    description:
      "One application in the morning keeps skin hydrated all the way next day — no reapplying, no dry patches by evening.",
    result: "Result: hydration for the whole day",
    image: LP_ASSETS.ingredientMoisture,
  },
];

export const LP_STEPS: LpStepItem[] = [
  {
    number: "01",
    title: "After your shower",
    description:
      "Apply right after your shower, while skin is still slightly damp — it locks in far more moisture.",
  },
  {
    number: "02",
    title: "Two to three pumps",
    description:
      "Two to three pumps cover your whole body. A little goes a long way with this rich texture.",
  },
  {
    number: "03",
    title: "Massage till absorbed",
    description:
      "Work it in with slow circular motions until it fully absorbs — about a minute, no white cast.",
  },
  {
    number: "04",
    title: "Twice a day",
    description:
      "Morning and night, every day. Most people see visibly softer skin within the first week.",
  },
];

export const LP_REVIEWS: LpReviewItem[] = [
  {
    initials: "NJ",
    name: "Nusrat Jahan",
    location: "Dhaka · Verified Buyer",
    quote:
      "My skin stays soft the whole day, even in this Dhaka heat. And the white musk smell — I keep getting compliments at the office!",
    avatarBg: "#FF0080",
    avatarText: "#FFFFFF",
  },
  {
    initials: "TR",
    name: "Tanisha Rahman",
    location: "Chattogram · Verified Buyer",
    quote:
      "I get very dry, flaky legs every winter. Two weeks with this lotion and the dry patches are simply gone. Worth every taka.",
    avatarBg: "#7C5CFF",
    avatarText: "#FFFFFF",
  },
  {
    initials: "FA",
    name: "Farhana Ahmed",
    location: "Sylhet · Verified Buyer",
    quote:
      "Ordered on WhatsApp and it arrived the next day. The bottle is huge — I have used it for a month and it is still half full.",
    avatarBg: "#12B5A5",
    avatarText: "#FFFFFF",
  },
];

export const LP_FAQS: LpFaqItem[] = [
  {
    question: "Is this the original KUNDAL product?",
    answer:
      "Yes. Every bottle is imported from Korea and comes with the original sealed packaging. Check the batch code on the bottle when your order arrives.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Inside Dhaka 24–48 hours. Outside Dhaka 3–4 working days. You pay only when the product is in your hands.",
  },
  {
    question: "Which scent should I choose?",
    answer:
      "White Musk is our most loved — warm, soft and clean. Cherry Blossom is light and fresh, Baby Powder is gentle and cozy, and Pink Grapefruit is bright and energizing.",
  },
  {
    question: "Can I return it if I don't like it?",
    answer:
      "If the bottle arrives damaged or you receive the wrong item, just let us know within 7 days and we will replace it or refund you — no questions asked.",
  },
  {
    question: "How do I order?",
    answer:
      "Fill out the Cash on Delivery form below with your name, mobile number, and full address. Our team will call to confirm within a few hours.",
  },
];

export const LP_STATS = [
  { value: "500 ml", label: "Full-size family bottle" },
  { value: "48 hrs", label: "Moisture that lasts" },
  { value: "4.8/5", label: "From 320+ reviews" },
  { value: "64", label: "Districts we deliver to" },
];

export const INITIAL_LANDING_PAGES: LandingPageRecord[] = [
  {
    id: "lp-kundal-modern",
    productId: "kundal-body-lotion",
    title: "KUNDAL Honey & Macadamia — Modern V2",
    slug: "kundal-honey-macadamia-modern",
    templateId: "modern-v2",
    status: "published",
    views: 4280,
    orders: 164,
    updatedAt: "31 Dec 2026",
    sections: INITIAL_LP_SECTIONS,
  },
  {
    id: "lp-kundal-wireframe",
    productId: "kundal-body-lotion",
    title: "KUNDAL Body Lotion — Wireframe Classic",
    slug: "kundal-honey-macadamia-body-lotion",
    templateId: "wireframe",
    status: "published",
    views: 2150,
    orders: 88,
    updatedAt: "30 Dec 2026",
    sections: INITIAL_LP_SECTIONS,
  },
  {
    id: "lp-cosrx-split",
    productId: "cosrx-gel-cleanser",
    title: "COSRX Low pH Gel Cleanser — Split Campaign",
    slug: "cosrx-low-ph-cleanser",
    templateId: "variant-a",
    status: "published",
    views: 1940,
    orders: 72,
    updatedAt: "29 Dec 2026",
    sections: INITIAL_LP_SECTIONS,
  },
  {
    id: "lp-laneige-editorial",
    productId: "laneige-lip-mask",
    title: "Laneige Lip Sleeping Mask — Editorial",
    slug: "laneige-lip-sleeping-mask",
    templateId: "variant-b",
    status: "draft",
    views: 420,
    orders: 14,
    updatedAt: "28 Dec 2026",
    sections: INITIAL_LP_SECTIONS,
  },
  {
    id: "lp-anua-dark",
    productId: "anua-heartleaf-toner",
    title: "Anua Heartleaf Toner — Dark Luxury",
    slug: "anua-heartleaf-dark",
    templateId: "variant-c",
    status: "published",
    views: 1580,
    orders: 53,
    updatedAt: "27 Dec 2026",
    sections: INITIAL_LP_SECTIONS,
  },
  {
    id: "lp-jumiso-pdp",
    productId: "jumiso-vitamin-serum",
    title: "Jumiso Vitamin Serum — Product PDP",
    slug: "jumiso-vitamin-serum",
    templateId: "variant-d",
    status: "draft",
    views: 290,
    orders: 9,
    updatedAt: "26 Dec 2026",
    sections: INITIAL_LP_SECTIONS,
  },
];

const STORAGE_KEY = "bbqk_landing_pages_v1";

export function loadLandingPages(): LandingPageRecord[] {
  if (typeof window === "undefined") return INITIAL_LANDING_PAGES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_LANDING_PAGES;
    const parsed = JSON.parse(raw) as LandingPageRecord[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_LANDING_PAGES;
  } catch {
    return INITIAL_LANDING_PAGES;
  }
}

export function saveLandingPages(pages: LandingPageRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
  } catch {
    // ignore storage quota errors
  }
}

export function getSectionText(
  sections: LpSectionItem[] | undefined,
  type: string
): LpSectionItem | undefined {
  return sections?.find((s) => s.type === type);
}

export function isSectionEnabled(
  sections: LpSectionItem[] | undefined,
  type: string
): boolean {
  const sec = sections?.find((s) => s.type === type);
  return sec ? sec.enabled : true;
}
