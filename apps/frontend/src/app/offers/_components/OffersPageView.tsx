"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Clock, Copy, Sparkles, Tag, X, Zap } from "lucide-react";
import ProductCard from "@/app/products/_components/ProductCard";
import ProductsFilterSidebar, {
  DEFAULT_FILTERS,
  type FilterState,
} from "@/app/products/_components/ProductsFilterSidebar";
import ProductsPagination from "@/app/products/_components/ProductsPagination";
import ProductsToolbar from "@/app/products/_components/ProductsToolbar";
import {
  CATALOG_PRODUCTS,
  type SortOption,
} from "@/app/products/_components/productsData";

interface VoucherCode {
  code: string;
  discount: string;
  minSpend: string;
  description: string;
}

const VOUCHERS: VoucherCode[] = [
  {
    code: "GLOW50",
    discount: "৳50 OFF",
    minSpend: "Min. order ৳1,000",
    description: "Valid on all cleansers, toners, and sunscreens.",
  },
  {
    code: "WINTER18",
    discount: "18% OFF",
    minSpend: "Winter Mega Sale",
    description: "Extra seasonal markdown on featured serums & body care.",
  },
  {
    code: "BBQNEW100",
    discount: "৳100 OFF",
    minSpend: "Min. order ৳1,800",
    description: "Welcome offer on your first authentic K-beauty order.",
  },
];

type OfferTab = "all" | "mega-sale" | "under-1700" | "combo-picks";

const OFFER_TABS: { id: OfferTab; label: string }[] = [
  { id: "all", label: "All Deals" },
  { id: "mega-sale", label: "Winter Mega Sale" },
  { id: "under-1700", label: "Under ৳1,700" },
  { id: "combo-picks", label: "Top Markdowns" },
];

const ITEMS_PER_PAGE = 9;

export default function OffersPageView() {
  const [activeTab, setActiveTab] = useState<OfferTab>("all");
  const [draftFilters, setDraftFilters] =
    useState<FilterState>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    useState<FilterState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(21 * 3600 + 57 * 60 + 19);
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const activeFilterCount = useMemo(() => {
    const f = appliedFilters;
    return (
      f.mainCategories.length +
      f.categories.length +
      f.brands.filter((b) => b !== "All Brands").length +
      f.skinConcerns.length +
      f.availability.length +
      (f.priceRange[0] > 0 || f.priceRange[1] < 5000 ? 1 : 0)
    );
  }, [appliedFilters]);

  const activeChips = useMemo(() => {
    const f = appliedFilters;
    const chips: { key: string; label: string; onRemove: () => void }[] = [];

    const removeArrayValue = (
      field:
        | "mainCategories"
        | "categories"
        | "brands"
        | "skinConcerns"
        | "availability",
      value: string,
    ) => {
      const next = {
        ...appliedFilters,
        [field]: appliedFilters[field].filter((item) => item !== value),
      };
      setDraftFilters(next);
      setAppliedFilters(next);
      setCurrentPage(1);
    };

    f.mainCategories.forEach((v) =>
      chips.push({
        key: `main-${v}`,
        label: v,
        onRemove: () => removeArrayValue("mainCategories", v),
      }),
    );
    f.categories.forEach((v) =>
      chips.push({
        key: `cat-${v}`,
        label: v,
        onRemove: () => removeArrayValue("categories", v),
      }),
    );
    f.brands
      .filter((b) => b !== "All Brands")
      .forEach((v) =>
        chips.push({
          key: `brand-${v}`,
          label: v,
          onRemove: () => removeArrayValue("brands", v),
        }),
      );
    f.skinConcerns.forEach((v) =>
      chips.push({
        key: `concern-${v}`,
        label: v,
        onRemove: () => removeArrayValue("skinConcerns", v),
      }),
    );
    f.availability.forEach((v) =>
      chips.push({
        key: `avail-${v}`,
        label: v,
        onRemove: () => removeArrayValue("availability", v),
      }),
    );
    if (f.priceRange[0] > 0 || f.priceRange[1] < 5000) {
      chips.push({
        key: "price-range",
        label: `৳${f.priceRange[0]} - ৳${f.priceRange[1]}`,
        onRemove: () => {
          const next: FilterState = {
            ...appliedFilters,
            priceRange: [0, 5000],
          };
          setDraftFilters(next);
          setAppliedFilters(next);
          setCurrentPage(1);
        },
      });
    }

    return chips;
  }, [appliedFilters]);

  const filteredAndSorted = useMemo(() => {
    const f = appliedFilters;
    const activeBrands = f.brands.filter((b) => b !== "All Brands");

    const filtered = CATALOG_PRODUCTS.filter((p) => {
      // Only discounted offer products
      if (p.originalPrice <= p.price) return false;

      // Offer quick tab filter
      if (activeTab === "mega-sale" && !p.hasMegaSaleBadge) return false;
      if (activeTab === "under-1700" && p.price > 1700) return false;
      if (activeTab === "combo-picks" && !p.onSale) return false;

      // Sidebar filters
      if (
        f.mainCategories.length > 0 &&
        !f.mainCategories.includes(p.mainCategory)
      ) {
        return false;
      }
      if (f.categories.length > 0 && !f.categories.includes(p.category)) {
        return false;
      }
      if (activeBrands.length > 0 && !activeBrands.includes(p.brand)) {
        return false;
      }
      if (
        f.skinConcerns.length > 0 &&
        !f.skinConcerns.some((c) => p.skinConcerns.includes(c))
      ) {
        return false;
      }
      if (f.availability.includes("In Stock") && !p.inStock) {
        return false;
      }
      if (f.availability.includes("On Sale") && !p.onSale) {
        return false;
      }
      if (p.price < f.priceRange[0] || p.price > f.priceRange[1]) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        sorted.reverse();
        break;
      default:
        break;
    }

    return sorted;
  }, [activeTab, appliedFilters, sortBy]);

  const totalCount = filteredAndSorted.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const pageProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAndSorted.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSorted, safePage]);

  const handleApplyFilters = () => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  const handleClearFilters = () => {
    setActiveTab("all");
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      document
        .getElementById("offers-catalog")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  function handleCopyVoucher(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      {/* Winter Mega Sale Hero */}
      <section className="relative mb-8 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#FF0080] via-[#E50073] to-[#C80064] p-6 text-white shadow-[0_14px_36px_rgba(229,0,115,0.18)] sm:p-10">
        {/* Beauty Parlor / Skincare Salon Background Image (alpha-masked for zero seam) */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[70%] lg:right-[200px] lg:w-[580px] xl:right-[210px] xl:w-[620px]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 28%, #000 72%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 28%, #000 72%, transparent 100%)",
          }}
          aria-hidden="true"
        >
          <Image
            src="/images/categories/make-up.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 620px"
            className="object-cover object-[center_18%] opacity-90"
          />
          <div className="absolute inset-0 bg-[#E50073]/15 mix-blend-multiply" />
        </div>

        {/* Left Gradient Guard for Mobile Text Contrast */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FF0080] via-[#E50073]/80 to-transparent lg:hidden"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[540px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/18 px-3.5 py-1 text-[12px] font-medium backdrop-blur-xs">
              <Zap className="h-3.5 w-3.5 fill-current" />
              Winter Mega Sale · Limited Time
            </span>
            <h1 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.01em] sm:text-[38px] lg:text-[40px]">
              Flat Deals &amp; Mega Savings Up to 50% Off
            </h1>
            <p className="mt-2.5 max-w-[480px] text-[13.5px] leading-relaxed text-white/92 sm:text-[15.5px]">
              Claim an instant voucher code below or grab marked-down authentic
              Korean skincare before stock sells out.
            </p>
          </div>

          {/* Clean High-Contrast Countdown Card */}
          <div className="w-full shrink-0 rounded-[20px] bg-white p-4 text-[#292129] shadow-[0_16px_38px_rgba(110,0,52,0.24)] sm:w-auto sm:p-5">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF0080]">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>Offer ends in</span>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2">
              {[
                { value: hrs, label: "HRS" },
                { value: mins, label: "MIN" },
                { value: secs, label: "SEC" },
              ].map((unit, idx) => (
                <div key={unit.label} className="flex items-center gap-2">
                  <div className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-[14px] border border-[#FF0080]/15 bg-[#FFF5FA] sm:h-[68px] sm:w-[68px]">
                    <span className="font-mono text-[24px] font-extrabold leading-none tabular-nums text-[#FF0080] sm:text-[26px]">
                      {unit.value}
                    </span>
                    <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#7A3558]">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <span
                      className="text-[20px] font-bold leading-none text-[#FF0080]/55"
                      aria-hidden="true"
                    >
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5 border-t border-[#F3ECF0] pt-2.5 text-[11px] font-medium text-[#6B5A64]">
              <Sparkles className="h-3 w-3 shrink-0 text-[#FF0080]" />
              <span>Limited stock · Hurry before it&apos;s gone</span>
            </div>
          </div>
        </div>
      </section>

      {/* Voucher Codes */}
      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[20px] font-semibold text-[#1E1E1E] sm:text-[24px]">
            Active <span className="text-[#FF0080]">Promo Vouchers</span>
          </h2>
          <Link
            href="/checkout"
            className="text-[13.5px] font-medium text-[#FF0080] hover:underline"
          >
            Apply at Checkout →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {VOUCHERS.map((voucher) => {
            const copied = copiedCode === voucher.code;
            return (
              <div
                key={voucher.code}
                className="flex flex-col justify-between rounded-[16px] border border-dashed border-[#FF0080]/45 bg-[#FFF9FC] p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF0080] px-3 py-1 text-[12px] font-semibold text-white">
                      <Tag className="h-3 w-3" />
                      {voucher.discount}
                    </span>
                    <span className="text-[12px] font-medium text-[#52454D]">
                      {voucher.minSpend}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] text-[#333333]">
                    {voucher.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-[10px] border border-[#FF0080]/20 bg-white px-3.5 py-2">
                  <span className="font-mono text-[15px] font-semibold tracking-wider text-[#292129]">
                    {voucher.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyVoucher(voucher.code)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FFE6F2] px-3 py-1 text-[12px] font-medium text-[#FF0080] transition hover:bg-[#FF0080] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Offers Catalog with Project Filter Sidebar + Toolbar + Pagination */}
      <section id="offers-catalog" className="scroll-mt-6">
        {/* Quick Offer Filter Tabs + Toast */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {OFFER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setCurrentPage(1);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition sm:text-[14px] ${
                  activeTab === tab.id
                    ? "border-[#FF0080] bg-[#FF0080] text-white"
                    : "border-[#333333]/20 bg-white text-[#333333] hover:border-[#FF0080]/50 hover:text-[#FF0080]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {cartNotice ? (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-4 py-1.5 text-[13px] font-medium text-[#15803D]">
              <Sparkles className="h-4 w-4" />
              <span>{cartNotice} added to cart!</span>
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-1 items-start gap-[20px] lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[305px_minmax(0,1fr)] xl:gap-[22px]">
          {/* Desktop Filter Sidebar (reusing project sidebar) */}
          <div className="hidden lg:block">
            <ProductsFilterSidebar
              filters={draftFilters}
              onChange={setDraftFilters}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
            />
          </div>

          {/* Right Column: Toolbar + Active Filter Chips + Grid + Pagination */}
          <div className="min-w-0">
            <ProductsToolbar
              startIndex={startIdx}
              endIndex={endIdx}
              totalCount={totalCount}
              sortBy={sortBy}
              onSortChange={(next) => {
                setSortBy(next);
                setCurrentPage(1);
              }}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
              activeFilterCount={activeFilterCount}
            />

            {/* Active Filter Chips */}
            {activeChips.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FF0080]/25 bg-[#FFF5FA] px-3 py-1 text-[12.5px] font-medium text-[#FF0080] transition hover:border-[#FF0080] hover:bg-[#FFE6F2]"
                  >
                    <span>{chip.label}</span>
                    <X className="size-3.5" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="cursor-pointer px-1 text-[12.5px] font-medium text-[#52454D] underline underline-offset-2 hover:text-[#FF0080]"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Discounted Products Grid / Empty State */}
            {pageProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#333333]/16 bg-white px-6 py-16 text-center">
                <p className="text-[18px] font-medium text-[#333333]">
                  No offer products match your selected filters
                </p>
                <p className="mt-2 text-[14px] font-normal text-[#333333]/70">
                  Try adjusting or clearing your filters to explore more Winter
                  Mega Sale deals.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 cursor-pointer rounded-[50px] bg-[#FF0080] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-2 gap-[12px] sm:gap-4 lg:grid-cols-3 lg:gap-[20px]">
                  {pageProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={(p) => {
                        setCartNotice(p.title);
                        setTimeout(() => setCartNotice(null), 2000);
                      }}
                    />
                  ))}
                </div>

                <ProductsPagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer (matching ProductsCatalogView) */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Offer Filters"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-full max-w-[340px] overflow-y-auto bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[16px] font-medium text-[#333333]">
                Filter Offers
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#333333]/16 text-[#333333]"
              >
                <X className="size-4" />
              </button>
            </div>
            <ProductsFilterSidebar
              filters={draftFilters}
              onChange={setDraftFilters}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
}
