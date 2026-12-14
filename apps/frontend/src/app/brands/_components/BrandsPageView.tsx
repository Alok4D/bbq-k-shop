"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ALL_BRANDS } from "./brandsData";
import { BrandsHeroBanner } from "./BrandsHeroBanner";
import { BrandDirectoryCard } from "./BrandDirectoryCard";

const ORIGIN_FILTERS = ["All", "K-Beauty", "Derm Care", "Hair & Body"] as const;

export default function BrandsPageView() {
  const [query, setQuery] = useState("");
  const [originFilter, setOriginFilter] =
    useState<(typeof ORIGIN_FILTERS)[number]>("All");

  const visibleBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_BRANDS.filter((brand) => {
      if (originFilter !== "All" && brand.origin !== originFilter) {
        return false;
      }
      if (!q) return true;
      return (
        brand.name.toLowerCase().includes(q) ||
        brand.tagline.toLowerCase().includes(q) ||
        brand.specialties.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, originFilter]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      <BrandsHeroBanner
        query={query}
        onQueryChange={setQuery}
        totalBrands={ALL_BRANDS.length}
      />

      {/* Category Filter Tabs */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {ORIGIN_FILTERS.map((filter) => {
            const active = originFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setOriginFilter(filter)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-[13px] font-medium transition sm:text-[14px] ${
                  active
                    ? "border-[#FF0080] bg-[#FF0080] text-white"
                    : "border-[#333333]/20 bg-white text-[#333333] hover:border-[#FF0080]/50 hover:text-[#FF0080]"
                }`}
              >
                {filter === "All" ? "All Brands" : filter}
              </button>
            );
          })}
        </div>

        <p className="text-[13px] text-[#6B616B]">
          Showing {visibleBrands.length} of {ALL_BRANDS.length} brands
        </p>
      </div>

      {/* Brands Grid */}
      {visibleBrands.length === 0 ? (
        <div className="my-8 rounded-[20px] border border-[#333333]/15 bg-[#FFF9FC] px-6 py-12 text-center">
          <h2 className="text-[20px] font-semibold text-[#292129]">
            No brands matching &ldquo;{query}&rdquo;
          </h2>
          <p className="mt-2 text-[14px] text-[#52454D]">
            Try searching COSRX, ANUA, Beauty of Joseon, SKIN1004, or Laneige.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOriginFilter("All");
            }}
            className="mt-4 cursor-pointer rounded-full bg-[#FF0080] px-5 py-2 text-[14px] font-medium text-white hover:bg-[#e50073]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {visibleBrands.map((brand) => (
            <BrandDirectoryCard key={brand.id} brand={brand} />
          ))}
        </div>
      )}

      {/* Bottom Authenticity / Glow AI CTA */}
      <section className="mt-12 rounded-[20px] bg-[#FDEFF6] px-5 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#FF0080]">
              <Sparkles className="h-4 w-4" />
              Curated Across Top Korean Labels
            </p>
            <h2 className="mt-1 text-[20px] font-semibold text-[#292129] sm:text-[26px]">
              Not sure which brand works best for your skin?
            </h2>
            <p className="mt-1 text-[13.5px] text-[#52454D] sm:text-[15px]">
              Take the 6-step Glow AI quiz to mix &amp; match the ideal cleanser,
              serum, moisturizer, and SPF across our brands.
            </p>
          </div>

          <Link
            href="/glow-ai"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF0080] px-5 py-3 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
          >
            <span>Try Glow AI Quiz</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
