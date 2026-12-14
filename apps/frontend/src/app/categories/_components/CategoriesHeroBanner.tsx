"use client";

import Link from "next/link";
import { LayoutGrid, Search, Sparkles, X } from "lucide-react";

interface CategoriesHeroBannerProps {
  query: string;
  onQueryChange: (value: string) => void;
  totalMain: number;
  totalSub: number;
}

export function CategoriesHeroBanner({
  query,
  onQueryChange,
  totalMain,
  totalSub,
}: CategoriesHeroBannerProps) {
  return (
    <section className="mb-8 rounded-[20px] border border-[#FF0080]/15 bg-gradient-to-r from-[#FFE6F2] via-[#FFF5FA] to-[#FDEFF6] px-5 py-7 sm:mb-10 sm:rounded-[24px] sm:px-8 sm:py-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-3 flex items-center gap-2 text-[13px] text-[#666666]"
      >
        <Link href="/" className="transition-colors hover:text-[#FF0080]">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-[#FF0080]">Categories</span>
      </nav>

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-[650px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF0080] px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
            <LayoutGrid className="h-3.5 w-3.5" />
            {totalMain} Main Collections · {totalSub} Routine Steps
          </span>

          <h1 className="mt-3 text-[26px] font-semibold leading-tight text-[#292129] sm:text-[38px]">
            Explore All <span className="text-[#FF0080]">Categories</span>
          </h1>

          <p className="mt-2 text-[14px] leading-relaxed text-[#52454D] sm:text-[16px]">
            Shop by category everything your skin, hair, and body needs — 100%
            authentic Korean skincare delivered nationwide.
          </p>
        </div>

        {/* Search + Glow AI Quick CTA */}
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
          <div className="relative flex w-full items-center rounded-full border border-[#FF0080]/30 bg-white px-4 py-2.5 sm:w-[290px]">
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-[#FF0080]" />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search category (e.g. Serum)..."
              aria-label="Search categories"
              className="w-full bg-transparent text-[13.5px] text-[#1E1E1E] placeholder-[#8A8A8A] outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label="Clear search"
                className="ml-1 cursor-pointer text-[#666666] hover:text-[#FF0080]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <Link
            href="/glow-ai"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF0080] px-5 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-[#e50073]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Need Help? Ask Glow AI</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
