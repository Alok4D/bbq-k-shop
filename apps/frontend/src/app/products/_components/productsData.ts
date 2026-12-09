import type { ProductCardItem } from "@/app/(landing)/_components/ProductGridSection";

export interface CatalogProduct extends ProductCardItem {
  mainCategory: string;
  category: string;
  skinConcerns: string[];
  inStock: boolean;
  onSale: boolean;
}

export const MAIN_CATEGORIES = [
  "Skin care",
  "Make Up",
  "Hair Care",
  "Bath & Body Care",
  "Mom & Baby Care",
  "Accessories",
] as const;

export const SUB_CATEGORIES = [
  "Cleanser",
  "Toner",
  "Serum",
  "Moisturizer",
  "Sunscreen",
  "Eye Cream",
] as const;

export const BRAND_OPTIONS = [
  "All Brands",
  "COSRX",
  "ANUA",
  "SKIN1004",
  "Beauty of Joseon",
  "Kundal",
  "Jumiso",
] as const;

export const SKIN_CONCERNS = [
  "Acne & Blemishes",
  "Dark Spots",
  "Dullness",
  "Fine Lines & Wrinkles",
  "Oiliness",
] as const;

export const AVAILABILITY_OPTIONS = ["In Stock", "On Sale"] as const;

export type SortOption =
  | "popular"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating";

export const SORT_LABELS: Record<SortOption, string> = {
  popular: "Popular",
  newest: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Top Rated",
};

const BASE_TEMPLATES: Omit<CatalogProduct, "id" | "href">[] = [
  {
    brand: "Kundal",
    title: "Honey & Macadamia Pure Body Lotion White Musk",
    price: 2080,
    originalPrice: 2400,
    discountLabel: "18%",
    rating: 4.5,
    reviewCount: 120,
    image: "/images/best-seller/product-1.png",
    imageBgClass: "bg-[#F2E5EB]",
    hasMegaSaleBadge: true,
    mainCategory: "Bath & Body Care",
    category: "Moisturizer",
    skinConcerns: ["Dullness"],
    inStock: true,
    onSale: true,
  },
  {
    brand: "Jumiso",
    title: "Jumiso All Day Vitamin Glow Niacinamide Serum",
    price: 1850,
    originalPrice: 2250,
    discountLabel: "18%",
    rating: 4.8,
    reviewCount: 142,
    image: "/images/best-seller/product-2.png",
    imageBgClass: "bg-[#74376B]/16",
    hasMegaSaleBadge: false,
    mainCategory: "Skin care",
    category: "Serum",
    skinConcerns: ["Dark Spots", "Dullness"],
    inStock: true,
    onSale: true,
  },
  {
    brand: "COSRX",
    title: "Medicube Kojic Acid Turmeric Night Wrapping Serum",
    price: 2080,
    originalPrice: 2400,
    discountLabel: "18%",
    rating: 4.6,
    reviewCount: 98,
    image: "/images/best-seller/product-3.png",
    imageBgClass: "bg-[#DEAF00]/16",
    hasMegaSaleBadge: true,
    mainCategory: "Skin care",
    category: "Serum",
    skinConcerns: ["Acne & Blemishes", "Dark Spots"],
    inStock: true,
    onSale: true,
  },
  {
    brand: "ANUA",
    title: "Anua Heartleaf 77% Soothing Toner Daily Care",
    price: 1690,
    originalPrice: 2050,
    discountLabel: "18%",
    rating: 4.9,
    reviewCount: 210,
    image: "/images/best-seller/product-4.png",
    imageBgClass: "bg-[#F5E0CE]/65",
    hasMegaSaleBadge: false,
    mainCategory: "Skin care",
    category: "Toner",
    skinConcerns: ["Acne & Blemishes", "Oiliness"],
    inStock: true,
    onSale: false,
  },
  {
    brand: "SKIN1004",
    title: "Madagascar Centella Light Cleansing Oil 200ml",
    price: 1550,
    originalPrice: 1890,
    discountLabel: "18%",
    rating: 4.7,
    reviewCount: 165,
    image: "/images/best-seller/product-1.png",
    imageBgClass: "bg-[#F2E5EB]",
    hasMegaSaleBadge: true,
    mainCategory: "Skin care",
    category: "Cleanser",
    skinConcerns: ["Acne & Blemishes", "Oiliness"],
    inStock: true,
    onSale: true,
  },
  {
    brand: "Beauty of Joseon",
    title: "Relief Sun Rice + Probiotics SPF50+ PA++++",
    price: 1420,
    originalPrice: 1750,
    discountLabel: "18%",
    rating: 4.9,
    reviewCount: 320,
    image: "/images/best-seller/product-2.png",
    imageBgClass: "bg-[#74376B]/16",
    hasMegaSaleBadge: false,
    mainCategory: "Skin care",
    category: "Sunscreen",
    skinConcerns: ["Fine Lines & Wrinkles", "Dullness"],
    inStock: true,
    onSale: false,
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = Array.from(
  { length: 24 },
  (_, index) => {
    const template = BASE_TEMPLATES[index % BASE_TEMPLATES.length]!;
    const id = `${template.brand.toLowerCase().replace(/\s+/g, "-")}-${index + 1}`;
    return {
      ...template,
      id,
      href: `/products/${id}`,
    };
  },
);
