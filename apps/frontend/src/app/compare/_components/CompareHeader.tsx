"use client";

import { useState, type RefObject } from "react";
import Image from "next/image";
import type { ComparableProduct } from "./compareData";

interface CompareHeaderProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  selectedIds: string[];
  allProducts: ComparableProduct[];
  showDifferencesOnly: boolean;
  onToggleDifferences: () => void;
  onClearAll: () => void;
  onAddProduct: (product: ComparableProduct) => void;
}

export default function CompareHeader({
  searchInputRef,
  selectedIds,
  allProducts,
  showDifferencesOnly,
  onToggleDifferences,
  onClearAll,
  onAddProduct,
}: CompareHeaderProps) {
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const availableMatches = allProducts.filter((product) => {
    if (selectedIds.includes(product.id)) return false;
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      product.title.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-[20px]">
      {/* Top Heading + Search Row */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-[48px]">
        <div className="flex max-w-[670px] flex-col gap-[10px] sm:gap-[12px]">
          <h1 className="text-[26px] font-medium leading-[1.3] text-[#333333] sm:text-[32px]">
            Compare <span className="text-[#FF0080]">products</span>
          </h1>
          <p className="text-[14px] font-normal leading-[1.6] text-[#333333]/80 sm:text-[16px]">
            Put up to 4 products side by side — price, skin type, ingredients
            and more — then add your pick straight to the cart.
          </p>
        </div>

        {/* Search Input & Counter */}
        <div className="flex w-full flex-col items-end gap-[10px] lg:max-w-[504px]">
          <div className="relative w-full">
            <div className="flex h-[48px] w-full items-center rounded-[24px] border border-[#333333]/16 bg-white pl-[19px] pr-[4px] transition-colors focus-within:border-[#FF0080]">
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onBlur={() => setTimeout(() => setDropdownOpen(false), 180)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="Search a product to add, e.g. Anua serum"
                aria-label="Search a product to add"
                disabled={selectedIds.length >= 4}
                className="w-full bg-transparent pr-2 text-[14px] font-normal text-[#333333] placeholder:text-[#736B73] outline-none disabled:opacity-60"
              />
              <button
                type="button"
                aria-label="Search products"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] transition-colors hover:bg-[#E00874]"
              >
                <img
                  src="/images/compare/search.svg"
                  alt=""
                  width={17}
                  height={18}
                  className="h-[17.52px] w-[17.14px]"
                />
              </button>
            </div>

            {dropdownOpen && selectedIds.length < 4 && (
              <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-[12px] border border-[#333333]/16 bg-white p-1.5 shadow-lg">
                {availableMatches.length === 0 ? (
                  <p className="px-3 py-2 text-[13px] text-[#736B73]">
                    No matching products available to add.
                  </p>
                ) : (
                  availableMatches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onAddProduct(item);
                        setQuery("");
                        setDropdownOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-[#FDEEF3]"
                    >
                      <div className="relative size-9 shrink-0 overflow-hidden rounded-[6px] bg-[#F2E5EB]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="36px"
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-[#333333]">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-[#FF0080]">
                          {item.brand} · ৳{item.price}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <p className="text-right text-[14px] font-normal text-[#333333] sm:text-[16px]">
            {selectedIds.length} Of 4 selected
          </p>
        </div>
      </div>

      {/* Toggle & Clear All Row */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={showDifferencesOnly}
          onClick={onToggleDifferences}
          className="inline-flex items-center gap-[12px]"
        >
          <span
            className={`relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors ${
              showDifferencesOnly ? "bg-[#FF0080]" : "bg-[#D9D9D9]"
            }`}
          >
            <span
              className={`size-[16px] rounded-full bg-[#333333] transition-transform ${
                showDifferencesOnly
                  ? "translate-x-[21px] bg-white"
                  : "translate-x-[3px]"
              }`}
            />
          </span>
          <span className="text-[14px] font-medium text-[#333333]">
            Show only differences
          </span>
        </button>

        <button
          type="button"
          onClick={onClearAll}
          className="text-[14px] font-medium text-[#FF0080] transition-opacity hover:opacity-80"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}
