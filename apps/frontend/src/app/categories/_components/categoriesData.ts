import { CATALOG_PRODUCTS } from "@/app/products/_components/productsData";

export interface MainCategoryEntry {
  id: string;
  name: string;
  slug: string;
  href: string;
  image: string;
  description: string;
  highlights: string[];
  productCount: number;
}

export interface SubCategoryEntry {
  id: string;
  name: string;
  slug: string;
  href: string;
  stepTag: string;
  description: string;
  productCount: number;
}

function countByMainCategory(label: string, fallback: number): number {
  const matched = CATALOG_PRODUCTS.filter(
    (p) => p.mainCategory.toLowerCase() === label.toLowerCase(),
  ).length;
  return matched > 0 ? matched : fallback;
}

function countBySubCategory(label: string, fallback: number): number {
  const matched = CATALOG_PRODUCTS.filter(
    (p) => p.category.toLowerCase() === label.toLowerCase(),
  ).length;
  return matched > 0 ? matched : fallback;
}

export const MAIN_CATEGORY_ENTRIES: MainCategoryEntry[] = [
  {
    id: "skin-care",
    name: "Skin Care",
    slug: "skin-care",
    href: "/category/skin-care",
    image: "/images/categories/skin-care.jpg",
    description:
      "Cleansers, hydrating toners, targeted serums, barrier creams, and broad-spectrum Korean sunscreens.",
    highlights: ["Cleansers", "Serums", "Sunscreens", "Moisturizers"],
    productCount: countByMainCategory("Skin care", 20),
  },
  {
    id: "make-up",
    name: "Make Up",
    slug: "make-up",
    href: "/category/make-up",
    image: "/images/categories/make-up.jpg",
    description:
      "Lightweight K-beauty cushions, dewy lip tints, BB creams, and breathable colour essentials.",
    highlights: ["Lip Tints", "Cushion Foundations", "BB Creams", "Blush"],
    productCount: countByMainCategory("Make Up", 12),
  },
  {
    id: "hair-care",
    name: "Hair Care",
    slug: "hair-care",
    href: "/category/hair-care",
    image: "/images/categories/hair-care.jpg",
    description:
      "Nourishing botanical shampoos, protein treatments, scalp tonics, and silky hair serums.",
    highlights: ["Shampoos", "Conditioners", "Scalp Care", "Hair Masks"],
    productCount: countByMainCategory("Hair Care", 10),
  },
  {
    id: "bath-and-body",
    name: "Bath & Body Care",
    slug: "bath-and-body",
    href: "/category/bath-and-body",
    image: "/images/categories/bath-body.jpg",
    description:
      "White musk body lotions, gentle exfoliating scrubs, shower gels, and hand creams.",
    highlights: ["Body Lotions", "Body Wash", "Hand Care", "Scrubs"],
    productCount: countByMainCategory("Bath & Body Care", 8),
  },
  {
    id: "mom-and-baby",
    name: "Mom & Baby Care",
    slug: "mom-and-baby",
    href: "/category/mom-and-baby",
    image: "/images/categories/mom-baby.jpg",
    description:
      "Dermatologist-tested, ultra-mild cleansers and fragrance-free barrier balms for delicate skin.",
    highlights: ["Baby Wash", "Soothing Lotions", "Gentle Balms"],
    productCount: countByMainCategory("Mom & Baby Care", 6),
  },
  {
    id: "accessories",
    name: "Accessories",
    slug: "accessories",
    href: "/category/accessories",
    image: "/images/categories/accessories.jpg",
    description:
      "Silky cotton pads, pimple patches, gua sha rollers, travel bottles, and skincare headbands.",
    highlights: ["Pimple Patches", "Cotton Pads", "Jade Rollers", "Tools"],
    productCount: countByMainCategory("Accessories", 9),
  },
];

export const SUB_CATEGORY_ENTRIES: SubCategoryEntry[] = [
  {
    id: "cleansers",
    name: "Cleansers",
    slug: "cleansers",
    href: "/category/cleansers",
    stepTag: "Step 01 · Cleanse",
    description: "Oil cleansers and pH-balanced foams for fresh, clear pores.",
    productCount: countBySubCategory("Cleanser", 4),
  },
  {
    id: "toners",
    name: "Toners & Mists",
    slug: "toners",
    href: "/category/toners",
    stepTag: "Step 02 · Balance",
    description: "Soothing Heartleaf, Centella, and hydrating watery essences.",
    productCount: countBySubCategory("Toner", 4),
  },
  {
    id: "serums",
    name: "Serums & Ampoules",
    slug: "serums",
    href: "/category/serums",
    stepTag: "Step 03 · Treat",
    description: "Niacinamide, Vitamin C, Snail Mucin, and anti-blemish actives.",
    productCount: countBySubCategory("Serum", 8),
  },
  {
    id: "moisturizers",
    name: "Moisturizers",
    slug: "moisturizers",
    href: "/category/moisturizers",
    stepTag: "Step 04 · Lock In",
    description: "Ceramide creams, gel-creams, and rich overnight barriers.",
    productCount: countBySubCategory("Moisturizer", 4),
  },
  {
    id: "sunscreens",
    name: "Sunscreens",
    slug: "sunscreens",
    href: "/category/sunscreens",
    stepTag: "Step 05 · Protect",
    description: "No-white-cast SPF 50+ PA++++ sunscreens built for BD weather.",
    productCount: countBySubCategory("Sunscreen", 4),
  },
  {
    id: "eye-cream",
    name: "Eye & Lip Care",
    slug: "eye-cream",
    href: "/category/eye-cream",
    stepTag: "Step 06 · Target",
    description: "Retinal eye creams and peptide overnight lip masks.",
    productCount: countBySubCategory("Eye Cream", 4),
  },
];
