export type ProductStatus =
  | "Published"
  | "Out of Stock"
  | "Low Stock"
  | "Draft";

export interface AdminProductRow {
  id: string;
  name: string;
  sku: string;
  brand: string;
  productType: string;
  category: string;
  subCategory: string;
  salePrice: number;
  regularPrice: number;
  stock: number;
  status: ProductStatus;
  image: string;
  deletedAt?: string;
  referralPoints?: number;
  isRedeemable?: boolean;
  redeemPointsCost?: number;
}

export interface TaxonomyBrandRow {
  id: string;
  name: string;
  slug: string;
  products: number;
  image: string;
  description?: string;
}

export interface TaxonomyTypeRow {
  id: string;
  letter: string;
  name: string;
  slug: string;
  products: number;
  description?: string;
}

export interface VariantOptionGroupRow {
  id: string;
  name: string;
  values: string[];
  extraCount: number;
  products: number;
}

export interface TaxonomyCategoryRow {
  id: string;
  name: string;
  slug: string;
  subCount: number;
  products: number;
  image: string;
  description?: string;
}

export interface TaxonomySubCategoryRow {
  id: string;
  letter: string;
  name: string;
  parent: string;
  slug: string;
  products: number;
}

export interface ProductReviewRow {
  id: string;
  product: string;
  image: string;
  customer: string;
  rating: number;
  review: string;
  status: "Pending" | "Approved" | "Spam";
}

export const ALL_PRODUCTS: AdminProductRow[] = [
  {
    id: "cosrx-salicylic-cleanser",
    name: "COSRX Salicylic Acid Daily Gentle Cleanser 150ml",
    sku: "GMK-P0211",
    brand: "COSRX",
    productType: "Cleanser",
    category: "Skin Care",
    subCategory: "Cleanser",
    salePrice: 999,
    regularPrice: 1100,
    stock: 142,
    status: "Published",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "kundal-honey-shampoo",
    name: "KUNDAL Honey & Macadamia Shampoo Cherry Blossom 500ml",
    sku: "GMK-P0330",
    brand: "KUNDAL",
    productType: "Shampoo",
    category: "Hair Care",
    subCategory: "Shampoo",
    salePrice: 2070,
    regularPrice: 2500,
    stock: 68,
    status: "Published",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "aplb-body-lotion",
    name: "APLB Glutathione Niacinamide Body Lotion 300ml",
    sku: "GMK-P0659",
    brand: "APLB",
    productType: "Body Lotion",
    category: "Body Care",
    subCategory: "Body Lotion",
    salePrice: 1349,
    regularPrice: 1700,
    stock: 0,
    status: "Out of Stock",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "boj-relief-sun",
    name: "Beauty of Joseon Relief Sun SPF50+ PA++++ 50ml",
    sku: "GMK-P0412",
    brand: "Beauty of Joseon",
    productType: "Sunscreen",
    category: "Skin Care",
    subCategory: "Sunscreen",
    salePrice: 1350,
    regularPrice: 1700,
    stock: 215,
    status: "Published",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "anua-heartleaf-toner",
    name: "ANUA Heartleaf 77 Soothing Toner 250ml",
    sku: "GMK-P0188",
    brand: "ANUA",
    productType: "Toner",
    category: "Skin Care",
    subCategory: "Toner",
    salePrice: 1850,
    regularPrice: 2400,
    stock: 12,
    status: "Low Stock",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "skin1004-centella-ampoule",
    name: "SKIN1004 Madagascar Centella Ampoule 100ml",
    sku: "GMK-P0527",
    brand: "SKIN1004",
    productType: "Ampoule",
    category: "Skin Care",
    subCategory: "Ampoule",
    salePrice: 859,
    regularPrice: 1100,
    stock: 96,
    status: "Published",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "laneige-lip-mask",
    name: "Laneige Lip Sleeping Mask Gummy Bear 20g",
    sku: "GMK-P0760",
    brand: "Laneige",
    productType: "Lip Balm",
    category: "Skin Care",
    subCategory: "Lip Balm",
    salePrice: 1710,
    regularPrice: 2100,
    stock: 54,
    status: "Published",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "medicube-relief-cream",
    name: "MEDICUBE 3H Daily Relief Cream 30ml",
    sku: "GMK-P0891",
    brand: "MEDICUBE",
    productType: "Moisturizer",
    category: "Skin Care",
    subCategory: "Moisturizer",
    salePrice: 800,
    regularPrice: 900,
    stock: 0,
    status: "Draft",
    image: "/images/admin/product-thumb.png",
  },
];

export const TRASH_PRODUCTS: AdminProductRow[] = [
  {
    ...ALL_PRODUCTS[0]!,
    deletedAt: "28 Nov 2026",
  },
  {
    ...ALL_PRODUCTS[1]!,
    deletedAt: "25 Nov 2026",
  },
  {
    ...ALL_PRODUCTS[2]!,
    deletedAt: "19 Nov 2026",
  },
  {
    ...ALL_PRODUCTS[3]!,
    deletedAt: "12 Nov 2026",
  },
];

export const BRANDS_DATA: TaxonomyBrandRow[] = [
  { id: "cosrx", name: "COSRX", slug: "cosrx", products: 214, image: "/images/admin/product-thumb.png" },
  { id: "kundal", name: "KUNDAL", slug: "kundal", products: 96, image: "/images/admin/product-thumb.png" },
  { id: "aplb", name: "APLB", slug: "aplb", products: 132, image: "/images/admin/product-thumb.png" },
  { id: "boj", name: "Beauty of Joseon", slug: "beauty-of-joseon", products: 88, image: "/images/admin/product-thumb.png" },
  { id: "anua", name: "ANUA", slug: "anua", products: 74, image: "/images/admin/product-thumb.png" },
  { id: "skin1004", name: "SKIN1004", slug: "skin1004", products: 61, image: "/images/admin/product-thumb.png" },
  { id: "laneige", name: "Laneige", slug: "laneige", products: 45, image: "/images/admin/product-thumb.png" },
  { id: "medicube", name: "MEDICUBE", slug: "medicube", products: 38, image: "/images/admin/product-thumb.png" },
];

export const PRODUCT_TYPES_DATA: TaxonomyTypeRow[] = [
  { id: "cleanser", letter: "C", name: "Cleanser", slug: "cleanser", products: 186 },
  { id: "toner", letter: "T", name: "Toner", slug: "toner", products: 154 },
  { id: "serum", letter: "S", name: "Serum", slug: "serum", products: 201 },
  { id: "sunscreen", letter: "S", name: "Sunscreen", slug: "sunscreen", products: 132 },
  { id: "moisturizer", letter: "M", name: "Moisturizer", slug: "moisturizer", products: 148 },
  { id: "ampoule", letter: "A", name: "Ampoule", slug: "ampoule", products: 76 },
  { id: "shampoo", letter: "S", name: "Shampoo", slug: "shampoo", products: 88 },
  { id: "lip-balm", letter: "L", name: "Lip Balm", slug: "lip-balm", products: 34 },
];

export const VARIANT_OPTIONS_DATA: VariantOptionGroupRow[] = [
  { id: "size", name: "Size", values: ["3g", "20g", "30ml", "50ml"], extraCount: 5, products: 1240 },
  { id: "flavor", name: "Flavor", values: ["Gummy Bear", "Berry", "Vanilla"], extraCount: 4, products: 86 },
  { id: "shade", name: "Shade", values: ["21C", "23N", "25W"], extraCount: 0, products: 42 },
  { id: "pack", name: "Pack", values: ["Single", "Pack of 2", "Pack of 3"], extraCount: 0, products: 210 },
];

export const CATEGORIES_DATA: TaxonomyCategoryRow[] = [
  { id: "skin-care", name: "Skin Care", slug: "skin-care", subCount: 12, products: 1240, image: "/images/admin/product-thumb.png" },
  { id: "hair-care", name: "Hair Care", slug: "hair-care", subCount: 4, products: 386, image: "/images/admin/product-thumb.png" },
  { id: "make-up", name: "Make Up", slug: "make-up", subCount: 5, products: 298, image: "/images/admin/product-thumb.png" },
  { id: "body-care", name: "Body Care", slug: "body-care", subCount: 3, products: 214, image: "/images/admin/product-thumb.png" },
  { id: "mom-baby", name: "Mom & Baby Care", slug: "mom-baby-care", subCount: 2, products: 96, image: "/images/admin/product-thumb.png" },
  { id: "accessories", name: "Accessories", slug: "accessories", subCount: 2, products: 114, image: "/images/admin/product-thumb.png" },
];

export const SUB_CATEGORIES_DATA: TaxonomySubCategoryRow[] = [
  { id: "cleanser", letter: "C", name: "Cleanser", parent: "Skin Care", slug: "cleanser", products: 186 },
  { id: "toner", letter: "T", name: "Toner", parent: "Skin Care", slug: "toner", products: 154 },
  { id: "serum", letter: "S", name: "Serum", parent: "Skin Care", slug: "serum", products: 201 },
  { id: "sunscreen", letter: "S", name: "Sunscreen", parent: "Skin Care", slug: "sunscreen", products: 132 },
  { id: "lip-balm", letter: "L", name: "Lip Balm", parent: "Skin Care", slug: "lip-balm", products: 34 },
  { id: "shampoo", letter: "S", name: "Shampoo", parent: "Hair Care", slug: "shampoo", products: 88 },
  { id: "conditioner", letter: "C", name: "Conditioner", parent: "Hair Care", slug: "conditioner", products: 64 },
  { id: "eye-cream", letter: "E", name: "Eye Cream", parent: "Skin Care", slug: "eye-cream", products: 58 },
];

export const PRODUCT_REVIEWS_DATA: ProductReviewRow[] = [
  {
    id: "r1",
    product: "COSRX Salicylic Cleanser 150ml",
    image: "/images/admin/product-thumb.png",
    customer: "Nusrat Jahan",
    rating: 5,
    review: "Best cleanser I have used – my acne reduced in two weeks!",
    status: "Pending",
  },
  {
    id: "r2",
    product: "KUNDAL Shampoo Cherry Blossom",
    image: "/images/admin/product-thumb.png",
    customer: "Tanvir Hasan",
    rating: 5,
    review: "Smells amazing and my hair feels so soft now.",
    status: "Approved",
  },
  {
    id: "r3",
    product: "Laneige Lip Sleeping Mask 20g",
    image: "/images/admin/product-thumb.png",
    customer: "Farhana Ahmed",
    rating: 4,
    review: "Good – lips feel soft in the morning. A bit sticky.",
    status: "Pending",
  },
  {
    id: "r4",
    product: "Beauty of Joseon Relief Sun",
    image: "/images/admin/product-thumb.png",
    customer: "Sharmin Akter",
    rating: 5,
    review: "No white cast at all, perfect under makeup.",
    status: "Approved",
  },
  {
    id: "r5",
    product: "APLB Glutathione Body Lotion",
    image: "/images/admin/product-thumb.png",
    customer: "Rakibul Islam",
    rating: 3,
    review: "Average. Expected more brightening from it.",
    status: "Pending",
  },
  {
    id: "r6",
    product: "SKIN1004 Centella Ampoule 100ml",
    image: "/images/admin/product-thumb.png",
    customer: "Sumaiya Rahman",
    rating: 5,
    review: "Calmed my redness within a week. Highly recommend!",
    status: "Approved",
  },
];

export const PRODUCT_STATUS_STYLE: Record<
  ProductStatus,
  { wrap: string; dot: string; text: string }
> = {
  Published: {
    wrap: "bg-[#ECFDF3]",
    dot: "bg-[#2FA84F]",
    text: "text-[#15803D]",
  },
  "Out of Stock": {
    wrap: "bg-[#FDECEC]",
    dot: "bg-[#F04438]",
    text: "text-[#DC2626]",
  },
  "Low Stock": {
    wrap: "bg-[#FFF8E8]",
    dot: "bg-[#F59E0B]",
    text: "text-[#B45309]",
  },
  Draft: {
    wrap: "bg-[#F2E9EE]",
    dot: "bg-[#9E8C99]",
    text: "text-[#6B616B]",
  },
};

export const SKIN_CONCERNS = [
  "Acne & Blemishes",
  "Dark Spots",
  "Dullness",
  "Fine Lines & Wrinkles",
  "Oiliness",
] as const;

export const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
