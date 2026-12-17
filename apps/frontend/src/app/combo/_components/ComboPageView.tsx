"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { Check, Layers, ShoppingBag, Sparkles } from "lucide-react";
import { addCartItem } from "@/store/cartSlice";
import { CATALOG_PRODUCTS } from "@/app/products/_components/productsData";

interface ComboBundle {
  id: string;
  title: string;
  subtitle: string;
  concern:
    | "Acne & Pore Control"
    | "Glass Skin Glow"
    | "Hydration & Barrier"
    | "Sun & Daily Care";
  stepsCount: number;
  comboPrice: number;
  originalPrice: number;
  discountBadge: string;
  tag: string;
  products: typeof CATALOG_PRODUCTS;
}

const COMBO_BUNDLES: ComboBundle[] = [
  {
    id: "acne-clear-duo",
    title: "Acne & Pore Clear 3-Step Combo",
    subtitle:
      "Calm active breakouts, unclog pores, and rebalance excess sebum without stripping.",
    concern: "Acne & Pore Control",
    stepsCount: 3,
    comboPrice: 4350,
    originalPrice: 5490,
    discountBadge: "21% Off",
    tag: "Best for Oily Skin",
    products: [CATALOG_PRODUCTS[4]!, CATALOG_PRODUCTS[3]!, CATALOG_PRODUCTS[2]!],
  },
  {
    id: "glass-skin-glow",
    title: "K-Beauty Glass Skin Glow Trio",
    subtitle:
      "Brighten dull tone, fade post-acne dark spots, and protect daily with Rice + Probiotics SPF.",
    concern: "Glass Skin Glow",
    stepsCount: 3,
    comboPrice: 4290,
    originalPrice: 5400,
    discountBadge: "20% Off",
    tag: "Customer Favorite",
    products: [CATALOG_PRODUCTS[1]!, CATALOG_PRODUCTS[2]!, CATALOG_PRODUCTS[5]!],
  },
  {
    id: "barrier-calm-routine",
    title: "Sensitive Barrier Soothing Set",
    subtitle:
      "Gentle cleansing + Heartleaf 77% calming toner + SPF50+ protection for reactive skin.",
    concern: "Hydration & Barrier",
    stepsCount: 3,
    comboPrice: 3980,
    originalPrice: 5690,
    discountBadge: "30% Off",
    tag: "Fragrance-Gentle",
    products: [CATALOG_PRODUCTS[4]!, CATALOG_PRODUCTS[3]!, CATALOG_PRODUCTS[5]!],
  },
  {
    id: "head-to-toe-luxury",
    title: "Full Body & Glow Routine Pack",
    subtitle:
      "White Musk body hydration paired with Vitamin Niacinamide glow serum and daily sun care.",
    concern: "Hydration & Barrier",
    stepsCount: 3,
    comboPrice: 4590,
    originalPrice: 6400,
    discountBadge: "28% Off",
    tag: "Winter Value Pack",
    products: [CATALOG_PRODUCTS[0]!, CATALOG_PRODUCTS[1]!, CATALOG_PRODUCTS[5]!],
  },
  {
    id: "am-pm-essentials",
    title: "Everyday AM / PM Minimalist Duo",
    subtitle:
      "Two daily non-negotiables: soothing Heartleaf toner plus lightweight Rice sunscreen.",
    concern: "Sun & Daily Care",
    stepsCount: 2,
    comboPrice: 2790,
    originalPrice: 3800,
    discountBadge: "26% Off",
    tag: "Starter Friendly",
    products: [CATALOG_PRODUCTS[3]!, CATALOG_PRODUCTS[5]!],
  },
  {
    id: "complete-4-step-haul",
    title: "Complete 4-Step K-Beauty Haul",
    subtitle:
      "Everything from oil cleanser and toner to brightening serum and broad-spectrum SPF.",
    concern: "Glass Skin Glow",
    stepsCount: 4,
    comboPrice: 5890,
    originalPrice: 8090,
    discountBadge: "27% Off",
    tag: "Biggest Savings",
    products: [
      CATALOG_PRODUCTS[4]!,
      CATALOG_PRODUCTS[3]!,
      CATALOG_PRODUCTS[1]!,
      CATALOG_PRODUCTS[5]!,
    ],
  },
];

const FILTERS = [
  "All Combos",
  "Acne & Pore Control",
  "Glass Skin Glow",
  "Hydration & Barrier",
  "Sun & Daily Care",
] as const;

export default function ComboPageView() {
  const dispatch = useDispatch();
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>(
    "All Combos",
  );
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const visibleCombos =
    activeFilter === "All Combos"
      ? COMBO_BUNDLES
      : COMBO_BUNDLES.filter((combo) => combo.concern === activeFilter);

  function handleAddCombo(id: string) {
    const combo = COMBO_BUNDLES.find((item) => item.id === id);
    if (combo) {
      dispatch(
        addCartItem({
          id: combo.id,
          title: combo.title,
          brand: `${combo.stepsCount}-Step Combo`,
          price: combo.comboPrice,
          originalPrice: combo.originalPrice,
          image: combo.products[0]?.image ?? "/images/best-seller/product-1.png",
          href: "/combo",
          variantName: combo.tag,
        }),
      );
    }
    setAddedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((item) => item !== id));
    }, 1800);
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      {/* Banner Header */}
      <section className="mb-8 rounded-[20px] bg-gradient-to-r from-[#FFE6F2] via-[#FFF5FA] to-[#FDEFF6] px-5 py-7 border border-[#FF0080]/15 sm:rounded-[24px] sm:px-8 sm:py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF0080] px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
              <Layers className="h-3.5 w-3.5" />
              Curated K-Beauty Combos
            </span>
            <h1 className="mt-3 text-[26px] font-semibold leading-tight text-[#292129] sm:text-[38px]">
              Save Up to <span className="text-[#FF0080]">30%</span> on
              Routine Combos
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#52454D] sm:text-[16px]">
              Expert-paired Korean skincare sets designed to work together safely
              without ingredient clashes — always cheaper than buying single
              bottles.
            </p>
          </div>

          <Link
            href="/glow-ai"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#FF0080] shadow-xs transition hover:bg-[#FF0080] hover:text-white"
          >
            <Sparkles className="h-4 w-4" />
            <span>Build Custom Routine with Glow AI</span>
          </Link>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="mb-7 flex flex-wrap items-center gap-2.5">
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition sm:text-[14px] ${
                active
                  ? "border-[#FF0080] bg-[#FF0080] text-white"
                  : "border-[#333333]/18 bg-white text-[#333333] hover:border-[#FF0080]/50 hover:text-[#FF0080]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Combos Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCombos.map((combo) => {
          const saveAmount = combo.originalPrice - combo.comboPrice;
          const isAdded = addedIds.includes(combo.id);

          return (
            <article
              key={combo.id}
              className="flex flex-col justify-between rounded-[18px] border border-[#333333]/16 bg-white p-4 transition-shadow hover:shadow-md sm:p-5"
            >
              <div>
                {/* Stacked Image Preview */}
                <div className="relative flex h-[195px] items-center justify-center overflow-hidden rounded-[12px] bg-[#F2E5EB] px-4">
                  <div className="flex items-center justify-center -space-x-4">
                    {combo.products.map((product, index) => (
                      <div
                        key={`${combo.id}-${product.id}`}
                        className="relative h-[135px] w-[100px] rounded-xl bg-white/75 p-2 shadow-sm backdrop-blur-xs"
                        style={{ zIndex: combo.products.length - index }}
                      >
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="100px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    ))}
                  </div>

                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#FF0080]">
                    {combo.stepsCount}-Step Set · {combo.tag}
                  </span>

                  <span className="absolute right-3 top-3 rounded-full bg-[#FF0080] px-3 py-1 text-[11px] font-semibold text-white">
                    {combo.discountBadge}
                  </span>
                </div>

                {/* Details */}
                <div className="mt-4">
                  <p className="text-[12px] font-medium text-[#FF0080]">
                    {combo.concern}
                  </p>
                  <h2 className="mt-1 text-[18px] font-semibold leading-snug text-[#1E1E1E]">
                    {combo.title}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#52454D]">
                    {combo.subtitle}
                  </p>

                  {/* Included Items */}
                  <ul className="mt-3.5 space-y-1.5 rounded-[10px] bg-[#FFF9FC] p-3 text-[12.5px] text-[#333333] border border-[#FF0080]/10">
                    {combo.products.map((product) => (
                      <li key={`${combo.id}-item-${product.id}`} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#FF0080]" />
                        <Link
                          href={product.href}
                          className="truncate hover:text-[#FF0080] hover:underline"
                        >
                          {product.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & Actions */}
              <div className="mt-5 flex flex-col gap-3.5 border-t border-[#333333]/10 pt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[22px] font-semibold text-[#FF0080]">
                      ৳{combo.comboPrice.toLocaleString()}
                    </span>
                    <span className="text-[14px] text-[#666666] line-through">
                      ৳{combo.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[12px] font-medium text-[#16A34A]">
                    Save ৳{saveAmount.toLocaleString()} in bundle
                  </p>
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Link
                    href={`/checkout?combo=${combo.id}`}
                    className="flex h-[46px] flex-1 items-center justify-center rounded-[40px] bg-[#FF0080] px-4 text-[15px] font-medium text-white transition-colors hover:bg-[#E00874]"
                  >
                    Buy Now
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleAddCombo(combo.id)}
                    className={`flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[40px] border px-4 text-[13.5px] font-medium transition-colors sm:text-[14px] ${
                      isAdded
                        ? "border-[#22A06B] bg-[#22A06B] text-white"
                        : "border-[#FF0080] bg-[#FF0080]/10 text-[#FF0080] hover:bg-[#FF0080]/20"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="size-4 shrink-0" />
                        <span>ADDED!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="size-4 shrink-0" />
                        <span>ADD TO CART</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
