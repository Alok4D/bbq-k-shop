"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import ProductsFilterSidebar, {
  DEFAULT_FILTERS,
  type FilterState,
} from "./ProductsFilterSidebar";
import ProductsGrid from "./ProductsGrid";
import ProductsToolbar from "./ProductsToolbar";
import {
  CATALOG_PRODUCTS,
  type CatalogProduct,
  type SortOption,
} from "./productsData";

const ITEMS_PER_PAGE = 9;

interface ProductsCatalogViewProps {
  initialMainCategory?: string;
  initialCategory?: string;
  initialSkinConcerns?: string[];
  products?: CatalogProduct[];
}

export default function ProductsCatalogView({
  initialMainCategory,
  initialCategory,
  initialSkinConcerns,
  products = CATALOG_PRODUCTS,
}: ProductsCatalogViewProps) {
  const initialFilters: FilterState = {
    ...DEFAULT_FILTERS,
    mainCategories: initialMainCategory ? [initialMainCategory] : [],
    categories: initialCategory ? [initialCategory] : [],
    skinConcerns: initialSkinConcerns ?? [],
  };

  const [draftFilters, setDraftFilters] = useState<FilterState>(initialFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<FilterState>(initialFilters);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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

  const filteredAndSorted = useMemo(() => {
    const f = appliedFilters;
    const activeBrands = f.brands.filter((b) => b !== "All Brands");

    const filtered = products.filter((item) => {
      if (
        f.mainCategories.length > 0 &&
        !f.mainCategories.includes(item.mainCategory)
      ) {
        return false;
      }
      if (f.categories.length > 0 && !f.categories.includes(item.category)) {
        return false;
      }
      if (activeBrands.length > 0 && !activeBrands.includes(item.brand)) {
        return false;
      }
      if (
        f.skinConcerns.length > 0 &&
        !f.skinConcerns.some((c) => item.skinConcerns.includes(c))
      ) {
        return false;
      }
      if (f.availability.includes("In Stock") && !item.inStock) {
        return false;
      }
      if (f.availability.includes("On Sale") && !item.onSale) {
        return false;
      }
      if (
        item.price < f.priceRange[0] ||
        item.price > f.priceRange[1]
      ) {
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
  }, [appliedFilters, products, sortBy]);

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
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-4 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-start gap-[20px] lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[305px_minmax(0,1fr)] xl:gap-[22px]">
          {/* Desktop Sidebar (Figma node 167:257) */}
          <div className="hidden lg:block">
            <ProductsFilterSidebar
              filters={draftFilters}
              onChange={setDraftFilters}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
            />
          </div>

          {/* Right Column: Toolbar + Grid + Pagination (Figma nodes 167:407 & 167:413) */}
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

            <ProductsGrid
              products={pageProducts}
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              onResetFilters={handleClearFilters}
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product Filters"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-full max-w-[340px] overflow-y-auto bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[16px] font-medium text-[#333333]">
                Filter Products
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex size-8 items-center justify-center rounded-full border border-[#333333]/16 text-[#333333]"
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
    </section>
  );
}
