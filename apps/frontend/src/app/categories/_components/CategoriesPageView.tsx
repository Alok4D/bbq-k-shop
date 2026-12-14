"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  MAIN_CATEGORY_ENTRIES,
  SUB_CATEGORY_ENTRIES,
} from "./categoriesData";
import { CategoriesHeroBanner } from "./CategoriesHeroBanner";
import { MainCategoryGrid } from "./MainCategoryGrid";
import { SubCategoryDirectory } from "./SubCategoryDirectory";

export default function CategoriesPageView() {
  const [query, setQuery] = useState("");

  const filteredMain = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MAIN_CATEGORY_ENTRIES;
    return MAIN_CATEGORY_ENTRIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.highlights.some((h) => h.toLowerCase().includes(q)),
    );
  }, [query]);

  const filteredSub = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUB_CATEGORY_ENTRIES;
    return SUB_CATEGORY_ENTRIES.filter(
      (sub) =>
        sub.name.toLowerCase().includes(q) ||
        sub.description.toLowerCase().includes(q) ||
        sub.stepTag.toLowerCase().includes(q),
    );
  }, [query]);

  const hasNoResults = filteredMain.length === 0 && filteredSub.length === 0;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      <CategoriesHeroBanner
        query={query}
        onQueryChange={setQuery}
        totalMain={MAIN_CATEGORY_ENTRIES.length}
        totalSub={SUB_CATEGORY_ENTRIES.length}
      />

      {hasNoResults ? (
        <div className="my-8 rounded-[20px] border border-[#333333]/15 bg-[#FFF9FC] px-6 py-12 text-center">
          <h2 className="text-[20px] font-semibold text-[#292129]">
            No categories matching &ldquo;{query}&rdquo;
          </h2>
          <p className="mt-2 text-[14px] text-[#52454D]">
            Try searching for Skin Care, Serum, Cleanser, Sunscreen, or Hair Care.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-5 cursor-pointer rounded-full bg-[#FF0080] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#e50073]"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <>
          <MainCategoryGrid categories={filteredMain} />
          <SubCategoryDirectory subCategories={filteredSub} />
        </>
      )}

      {/* Bottom Combo & Glow AI Prompt Strip */}
      <section className="rounded-[20px] bg-[#FDEFF6] px-5 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#FF0080]">
              <Sparkles className="h-4 w-4" />
              Personalised K-Beauty Finder
            </p>
            <h2 className="mt-1 text-[20px] font-semibold text-[#292129] sm:text-[26px]">
              Want Glow AI to pick products for your skin type?
            </h2>
            <p className="mt-1 text-[13.5px] text-[#52454D] sm:text-[15px]">
              Take our 6-question quiz or grab discounted routine combos ready to
              ship.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/glow-ai"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF0080] px-5 py-3 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
            >
              <span>Start Glow AI Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/combo"
              className="inline-flex items-center gap-2 rounded-full border border-[#FF0080]/40 bg-white px-5 py-3 text-[14px] font-medium text-[#FF0080] transition hover:bg-[#FFE6F2]"
            >
              <span>Explore Combo Sets</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
