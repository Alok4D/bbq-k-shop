import { CATALOG_PRODUCTS } from "@/app/products/_components/productsData";

export interface CustomerReviewEntry {
  id: string;
  initials: string;
  name: string;
  location: string;
  rating: number;
  skinType: string;
  category: string;
  dateLabel: string;
  quote: string;
  productName: string;
  productImage: string;
  productHref: string;
  helpfulCount: number;
}

export const INITIAL_CUSTOMER_REVIEWS: CustomerReviewEntry[] = [
  {
    id: "rev-1",
    initials: "NJ",
    name: "Nusrat Jahan",
    location: "Verified Buyer · Dhaka",
    rating: 5,
    skinType: "Oily Skin",
    category: "Cleanser",
    dateLabel: "2 days ago",
    quote:
      "“The Centella Cleansing Oil I ordered is 100% authentic. My pores feel cleaner and my skin barrier feels softer in just two weeks!”",
    productName: CATALOG_PRODUCTS[4]!.title,
    productImage: CATALOG_PRODUCTS[4]!.image,
    productHref: CATALOG_PRODUCTS[4]!.href,
    helpfulCount: 34,
  },
  {
    id: "rev-2",
    initials: "FA",
    name: "Farhana Akter",
    location: "Verified Buyer · Chattogram",
    rating: 5,
    skinType: "Combination",
    category: "Serum",
    dateLabel: "5 days ago",
    quote:
      "“Jumiso Vitamin Glow Niacinamide Serum faded my stubborn post-acne marks faster than anything else I have tried. Fast Cash on Delivery!”",
    productName: CATALOG_PRODUCTS[1]!.title,
    productImage: CATALOG_PRODUCTS[1]!.image,
    productHref: CATALOG_PRODUCTS[1]!.href,
    helpfulCount: 28,
  },
  {
    id: "rev-3",
    initials: "TS",
    name: "Tasnim Sultana",
    location: "Verified Buyer · Sylhet",
    rating: 5,
    skinType: "Sensitive",
    category: "Toner",
    dateLabel: "1 week ago",
    quote:
      "“Anua Heartleaf 77% Toner calmed down my redness almost overnight. Packaging was sealed with original Korean barcode verification.”",
    productName: CATALOG_PRODUCTS[3]!.title,
    productImage: CATALOG_PRODUCTS[3]!.image,
    productHref: CATALOG_PRODUCTS[3]!.href,
    helpfulCount: 41,
  },
  {
    id: "rev-4",
    initials: "MR",
    name: "Maliha Rahman",
    location: "Verified Buyer · Banani, Dhaka",
    rating: 5,
    skinType: "Dry Skin",
    category: "Sunscreen",
    dateLabel: "1 week ago",
    quote:
      "“Beauty of Joseon Relief Sun leaves zero white cast even in humid Dhaka heat. Feels just like a lightweight daily moisturizer.”",
    productName: CATALOG_PRODUCTS[5]!.title,
    productImage: CATALOG_PRODUCTS[5]!.image,
    productHref: CATALOG_PRODUCTS[5]!.href,
    helpfulCount: 52,
  },
  {
    id: "rev-5",
    initials: "SN",
    name: "Sadia Nawar",
    location: "Verified Buyer · Rajshahi",
    rating: 5,
    skinType: "Acne-Prone",
    category: "Serum",
    dateLabel: "2 weeks ago",
    quote:
      "“Used the Glow AI quiz and picked the Medicube Kojic Turmeric serum. My uneven texture looks noticeably brighter already.”",
    productName: CATALOG_PRODUCTS[2]!.title,
    productImage: CATALOG_PRODUCTS[2]!.image,
    productHref: CATALOG_PRODUCTS[2]!.href,
    helpfulCount: 19,
  },
  {
    id: "rev-6",
    initials: "ZT",
    name: "Zarin Tasnim",
    location: "Verified Buyer · Uttara, Dhaka",
    rating: 5,
    skinType: "Dry Skin",
    category: "Moisturizer",
    dateLabel: "2 weeks ago",
    quote:
      "“Kundal White Musk body lotion smells divine and keeps skin hydrated all day in winter without feeling sticky.”",
    productName: CATALOG_PRODUCTS[0]!.title,
    productImage: CATALOG_PRODUCTS[0]!.image,
    productHref: CATALOG_PRODUCTS[0]!.href,
    helpfulCount: 23,
  },
  {
    id: "rev-7",
    initials: "AH",
    name: "Anika Haque",
    location: "Verified Buyer · Khulna",
    rating: 4,
    skinType: "Combination",
    category: "Sunscreen",
    dateLabel: "3 weeks ago",
    quote:
      "“Super lightweight sunscreen and genuine Korean batch code. Delivery reached Khulna in 3 days neatly bubble-wrapped.”",
    productName: CATALOG_PRODUCTS[5]!.title,
    productImage: CATALOG_PRODUCTS[5]!.image,
    productHref: CATALOG_PRODUCTS[5]!.href,
    helpfulCount: 14,
  },
  {
    id: "rev-8",
    initials: "RK",
    name: "Raisa Karim",
    location: "Verified Buyer · Dhanmondi, Dhaka",
    rating: 5,
    skinType: "Oily Skin",
    category: "Toner",
    dateLabel: "1 month ago",
    quote:
      "“BBQ K Shop has become my go-to for authentic K-beauty. Their support team even helped confirm which toner layers safely with vitamin C.”",
    productName: CATALOG_PRODUCTS[3]!.title,
    productImage: CATALOG_PRODUCTS[3]!.image,
    productHref: CATALOG_PRODUCTS[3]!.href,
    helpfulCount: 31,
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 86 },
  { stars: 4, percent: 11 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
];
