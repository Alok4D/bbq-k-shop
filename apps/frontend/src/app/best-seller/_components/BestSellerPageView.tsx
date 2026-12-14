"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Award, Check, Flame, Star } from "lucide-react";
import BestSellerBanner from "@/app/(landing)/_components/BestSellerBanner";
import ProductCard from "@/app/products/_components/ProductCard";
import {
  CATALOG_PRODUCTS,
  SUB_CATEGORIES,
} from "@/app/products/_components/productsData";

type SortKey = "reviews" | "rating" | "price-asc" | "price-desc";

export default function BestSellerPageView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortKey>("reviews");
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const rankedProducts = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? CATALOG_PRODUCTS
        : CATALOG_PRODUCTS.filter((p) => p.category === selectedCategory);

    return [...filtered]
      .sort((a, b) => {
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return b.reviewCount - a.reviewCount;
      })
      .slice(0, 12);
  }, [selectedCategory, sortBy]);

  return (
    <div className="pb-12">
      {/* Existing Best Seller Promo Banner from Landing */}
      <BestSellerBanner href="/products" />

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Title & Summary */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#333333]/12 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE6F2] px-3.5 py-1 text-[12px] font-medium text-[#FF0080]">
              <Flame className="h-3.5 w-3.5 fill-current" />
              Customer Favorites · 4.5★+ Rated
            </span>
            <h1 className="mt-2.5 text-[26px] font-semibold leading-tight text-[#1E1E1E] sm:text-[36px]">
              Best <span className="text-[#FF0080]">Sellers</span>
            </h1>
            <p className="mt-1 text-[14px] text-[#52454D] sm:text-[15.5px]">
              Most reordered cleansers, serums, toners, and sunscreens trusted by
              thousands across Bangladesh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-[#333333]/20 bg-white px-4 py-2 text-[13px] text-[#333333]">
              <Award className="h-4 w-4 text-[#FF0080]" />
              <span>Showing top {rankedProducts.length} picks</span>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort best sellers"
              className="cursor-pointer rounded-full border border-[#333333]/20 bg-white px-4 py-2 text-[13.5px] text-[#1E1E1E] outline-none focus:border-[#FF0080]"
            >
              <option value="reviews">Most Reviewed</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Bar + Toast */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {["All", ...SUB_CATEGORIES].map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[13px] font-medium transition sm:text-[14px] ${
                    active
                      ? "border-[#FF0080] bg-[#FF0080] text-white"
                      : "border-[#333333]/18 bg-white text-[#333333] hover:border-[#FF0080]/50 hover:text-[#FF0080]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {addedNotice ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-4 py-1.5 text-[13px] font-medium text-[#15803D]">
              <Check className="h-4 w-4" />
              {addedNotice} added to bag!
            </span>
          ) : null}
        </div>

        {/* Grid with Rank Pill */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {rankedProducts.map((product, index) => (
            <div key={product.id} className="relative">
              {index < 3 && (
                <span className="pointer-events-none absolute -top-2.5 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#292129] px-2.5 py-0.5 text-[10.5px] font-semibold text-white shadow-xs">
                  <Star className="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
                  #{index + 1} Best Seller
                </span>
              )}
              <ProductCard
                product={product}
                onAddToCart={(p) => {
                  setAddedNotice(p.title);
                  setTimeout(() => setAddedNotice(null), 2000);
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-[#FFF5FA] p-5 border border-[#FF0080]/15 sm:px-7">
          <div>
            <p className="text-[16px] font-semibold text-[#292129] sm:text-[18px]">
              Not sure which bestseller fits your skin type?
            </p>
            <p className="mt-0.5 text-[13.5px] text-[#52454D]">
              Answer 6 quick questions in Glow AI for a matched morning &amp; night
              routine.
            </p>
          </div>
          <Link
            href="/glow-ai"
            className="inline-flex items-center rounded-full bg-[#FF0080] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
          >
            Try Glow AI Quiz →
          </Link>
        </div>
      </div>
    </div>
  );
}
