import { CATALOG_PRODUCTS } from "@/app/products/_components/productsData";

export interface BrandDirectoryEntry {
  id: string;
  slug: string;
  name: string;
  origin: "K-Beauty" | "Derm Care" | "Hair & Body";
  tagline: string;
  specialties: string[];
  href: string;
  singleSrc?: string;
  singleClass?: string;
  boxClass?: string;
  logomarkSrc?: string;
  logomarkClass?: string;
  logotypeSrc?: string;
  logotypeClass?: string;
  productCount: number;
}

function getBrandProductCount(name: string): number {
  const count = CATALOG_PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === name.toLowerCase(),
  ).length;
  return count > 0 ? count : 4;
}

export const ALL_BRANDS: BrandDirectoryEntry[] = [
  {
    id: "cosrx",
    slug: "cosrx",
    name: "COSRX",
    origin: "K-Beauty",
    tagline:
      "Science-backed Korean essentials powered by Snail Mucin, Salicylic Acid, and BHA actives.",
    specialties: ["Acne Care", "Snail Mucin", "Low pH Cleansers"],
    href: "/brands/cosrx",
    singleSrc: "/images/brands/53217.svg",
    singleClass: "h-[30px] w-[169px]",
    productCount: getBrandProductCount("COSRX"),
  },
  {
    id: "anua",
    slug: "anua",
    name: "ANUA",
    origin: "K-Beauty",
    tagline:
      "Minimalist formulations featuring soothing 77% Heartleaf extract for calm, balanced skin.",
    specialties: ["Heartleaf 77%", "Redness Relief", "Pore Care"],
    href: "/brands/anua",
    boxClass: "h-[35px] w-[200px]",
    logomarkSrc: "/images/brands/6c6d7.svg",
    logomarkClass: "inset-[0_84.44%_11.11%_0]",
    logotypeSrc: "/images/brands/39857.svg",
    logotypeClass: "inset-[9.6%_0_1.51%_21.01%]",
    productCount: getBrandProductCount("ANUA"),
  },
  {
    id: "beauty-of-joseon",
    slug: "beauty-of-joseon",
    name: "Beauty of Joseon",
    origin: "K-Beauty",
    tagline:
      "Modern Hanbang skincare combining traditional rice water, ginseng, and feather-light SPF.",
    specialties: ["Relief Sun SPF50+", "Glow Serums", "Hanbang"],
    href: "/brands/beauty-of-joseon",
    boxClass: "h-[39px] w-[191px]",
    logomarkSrc: "/images/brands/f798d.svg",
    logomarkClass: "inset-[0_77.08%_18.37%_0]",
    logotypeSrc: "/images/brands/5d8e7.svg",
    logotypeClass: "inset-[29.06%_0.08%_1.49%_26.25%]",
    productCount: getBrandProductCount("Beauty of Joseon"),
  },
  {
    id: "skin1004",
    slug: "skin1004",
    name: "SKIN1004",
    origin: "K-Beauty",
    tagline:
      "Pure Madagascar Centella Asiatica harvested untouched to restore sensitive skin barriers.",
    specialties: ["Centella Ampoule", "Cleansing Oil", "Calming"],
    href: "/brands/skin1004",
    boxClass: "h-[30px] w-[163px]",
    logomarkSrc: "/images/brands/cb938.svg",
    logomarkClass: "inset-[0_81.65%_0_0]",
    logotypeSrc: "/images/brands/f0afe.svg",
    logotypeClass: "inset-[17.5%_0_4.2%_22.75%]",
    productCount: getBrandProductCount("SKIN1004"),
  },
  {
    id: "medicube",
    slug: "medicube",
    name: "Medicube",
    origin: "Derm Care",
    tagline:
      "Clinically tested derm-cosmetic formulas targeting pores, pigmentation, and glass-skin glow.",
    specialties: ["Kojic Turmeric", "Zero Pore Pads", "Collagen"],
    href: "/brands/medicube",
    boxClass: "h-[30px] w-[162px]",
    logomarkSrc: "/images/brands/cd971.svg",
    logomarkClass: "inset-[0_81.48%_0_0]",
    logotypeSrc: "/images/brands/bdf5b.svg",
    logotypeClass: "inset-[17.5%_0_0_24.07%]",
    productCount: 4,
  },
  {
    id: "jumiso",
    slug: "jumiso",
    name: "Jumiso",
    origin: "K-Beauty",
    tagline:
      "Brightening vitamin serums and gentle everyday treatments engineered for radiant tone.",
    specialties: ["Vitamin Glow", "Niacinamide", "All Day Care"],
    href: "/brands/jumiso",
    boxClass: "h-[30px] w-[161px]",
    logomarkSrc: "/images/brands/72418.svg",
    logomarkClass: "inset-[0_81.4%_0_0]",
    logotypeSrc: "/images/brands/8fe37.svg",
    logotypeClass: "inset-[12.5%_0.13%_9.2%_24.19%]",
    productCount: getBrandProductCount("Jumiso"),
  },
  {
    id: "kundal",
    slug: "kundal",
    name: "Kundal",
    origin: "Hair & Body",
    tagline:
      "Natural honey and macadamia botanical blends for fragrant, silky hair and deep body hydration.",
    specialties: ["Body Lotion", "Protein Shampoo", "White Musk"],
    href: "/brands/kundal",
    boxClass: "h-[30px] w-[164px]",
    logomarkSrc: "/images/brands/4cac6.svg",
    logomarkClass: "inset-[0_81.84%_0_0]",
    logotypeSrc: "/images/brands/a37cf.svg",
    logotypeClass: "inset-[10%_0_5%_25.11%]",
    productCount: getBrandProductCount("Kundal"),
  },
  {
    id: "cerave",
    slug: "cerave",
    name: "CeraVe",
    origin: "Derm Care",
    tagline:
      "Dermatologist-developed moisturizers and cleansers enriched with 3 essential ceramides.",
    specialties: ["Ceramides", "Barrier Repair", "Fragrance-Free"],
    href: "/brands/cerave",
    boxClass: "h-[25px] w-[189px]",
    logomarkSrc: "/images/brands/4ebd4.svg",
    logomarkClass: "inset-[0_81.3%_0_0]",
    logotypeSrc: "/images/brands/6e70f.svg",
    logotypeClass: "inset-[20.59%_0.27%_24.56%_22.59%]",
    productCount: 4,
  },
  {
    id: "the-ordinary",
    slug: "the-ordinary",
    name: "The Ordinary",
    origin: "Derm Care",
    tagline:
      "Clinical formulations with transparent active percentages including Niacinamide 10% and AHA/BHA.",
    specialties: ["Niacinamide 10%", "Glycolic Acid", "Hyaluronic"],
    href: "/brands/the-ordinary",
    boxClass: "h-[28px] w-[155px]",
    logomarkSrc: "/images/brands/ea3f0.svg",
    logomarkClass: "inset-[0_81.98%_0_0]",
    logotypeSrc: "/images/brands/34a8a.svg",
    logotypeClass: "inset-[10%_0_2.5%_23.42%]",
    productCount: 4,
  },
  {
    id: "ryo",
    slug: "ryo",
    name: "Ryo",
    origin: "Hair & Body",
    tagline:
      "Korean herbal scalp therapy crafted with ginseng and botanical extracts for stronger hair roots.",
    specialties: ["Hair Loss Care", "Scalp Tonic", "Herbal"],
    href: "/brands/ryo",
    boxClass: "h-[35px] w-[181px]",
    logomarkSrc: "/images/brands/117ea.svg",
    logomarkClass: "inset-[0_85.51%_0_0]",
    logotypeSrc: "/images/brands/c7eb0.svg",
    logotypeClass: "inset-[15%_0_2.5%_21.26%]",
    productCount: 4,
  },
  {
    id: "mary-may",
    slug: "mary-may",
    name: "Mary & May",
    origin: "K-Beauty",
    tagline:
      "Clean, transparent Korean skincare concentrated with Tranexamic Acid and Glutathione.",
    specialties: ["Tranexamic Eye Cream", "Idebenone", "Clean Beauty"],
    href: "/brands/mary-may",
    boxClass: "h-[28px] w-[182px]",
    logomarkSrc: "/images/brands/0c91a.svg",
    logomarkClass: "inset-[0_84.62%_0_0]",
    logotypeSrc: "/images/brands/619f7.svg",
    logotypeClass: "inset-[17.32%_0.21%_17.32%_20.06%]",
    productCount: 4,
  },
  {
    id: "laneige",
    slug: "laneige",
    name: "Laneige",
    origin: "K-Beauty",
    tagline:
      "Global leader in hydration science, famous for Lip Sleeping Masks and Water Bank creams.",
    specialties: ["Lip Sleeping Mask", "Water Bank", "Overnight Glow"],
    href: "/brands/laneige",
    singleSrc: "/images/brands/0fd44.svg",
    singleClass: "h-[28px] w-[212px]",
    productCount: 4,
  },
];

export function findBrandBySlug(slug: string): BrandDirectoryEntry | undefined {
  return ALL_BRANDS.find(
    (b) => b.slug.toLowerCase() === slug.toLowerCase(),
  );
}
