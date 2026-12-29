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
}

export interface LpTemplateOption {
  id: "modern-sales" | "glow-skincare" | "flash-offer";
  name: string;
  badge: string;
  description: string;
  chips: string[];
  extraCount: number;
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
    image: "/images/admin/product-thumb.png",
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
    image: "/images/admin/product-thumb.png",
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
    image: "/images/admin/product-thumb.png",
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
    image: "/images/admin/product-thumb.png",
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
    image: "/images/admin/product-thumb.png",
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
    image: "/images/admin/product-thumb.png",
  },
];

export const LP_TEMPLATES: LpTemplateOption[] = [
  {
    id: "modern-sales",
    name: "Modern Sales",
    badge: "POPULAR",
    description: "Clean hero, bento about, simple steps, one-screen checkout",
    chips: ["Hero", "About", "How to Use"],
    extraCount: 3,
  },
  {
    id: "glow-skincare",
    name: "Glow Skincare",
    badge: "BEAUTY",
    description: "Results first, routine steps, before & after, bundles",
    chips: ["Hero", "Routine", "Before & After"],
    extraCount: 2,
  },
  {
    id: "flash-offer",
    name: "Flash Offer",
    badge: "CAMPAIGN",
    description: "Countdown hero, stock bar, reviews and urgency blocks",
    chips: ["Timer", "Hero", "Reviews"],
    extraCount: 2,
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
    eyebrow: "LIMITED OFFER",
    heading: "Deep moisture, zero stickiness.",
    description: "100% authentic Korean formula with fast nationwide delivery.",
    benefits: ["500 ml value size", "48 hrs hydration", "4.8/5 customer rating"],
  },
  {
    id: "sec-about",
    type: "about",
    title: "About Us",
    subtitle: "Title, text, image & 3 benefits",
    icon: "type",
    enabled: true,
    eyebrow: "WHY YOU'LL LOVE IT",
    heading: "Made for Bangladeshi skin & weather",
    description:
      "Honey & macadamia oil soak in fast, keep skin soft for 48 hours and never feel sticky — even in Dhaka humidity.",
    benefits: [
      "Deep moisture that lasts 48 hours",
      "Non-sticky, fast-absorbing formula",
      "500 ml value size — lasts 2 months",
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
    heading: "Simple 4-step daily glow",
    description: "Apply generously after shower on slightly damp skin.",
    benefits: ["Step 1: Cleanse", "Step 2: Pump", "Step 3: Massage in"],
  },
  {
    id: "sec-scent",
    type: "scent",
    title: "Choose Your Scent",
    subtitle: "4 scents with prices",
    icon: "sparkles",
    enabled: true,
    eyebrow: "VARIANTS",
    heading: "Pick your favorite signature scent",
    description: "All scents share the same deeply moisturizing formula.",
    benefits: ["White Musk", "Cherry Blossom", "Baby Powder"],
  },
  {
    id: "sec-testimonials",
    type: "testimonials",
    title: "Testimonials",
    subtitle: "3 customer reviews",
    icon: "star",
    enabled: true,
    eyebrow: "REVIEWS",
    heading: "Loved by 3,800+ customers",
    description: "Verified buyers across Dhaka, Chattogram and Sylhet.",
    benefits: ["Soft all day", "Zero stickiness", "Long-lasting scent"],
  },
  {
    id: "sec-faqs",
    type: "faqs",
    title: "FAQs",
    subtitle: "5 questions & answers",
    icon: "quote",
    enabled: true,
    eyebrow: "QUESTIONS",
    heading: "Frequently Asked Questions",
    description: "Everything you need to know before ordering.",
    benefits: ["Is it authentic?", "Cash on delivery?", "Delivery time?"],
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
