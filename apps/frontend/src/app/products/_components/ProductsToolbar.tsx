"use client";

import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { SORT_LABELS, type SortOption } from "./productsData";

interface ProductsToolbarProps {
  startIndex: number;
  endIndex: number;
  totalCount: number;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}

export default function ProductsToolbar({
  startIndex,
  endIndex,
  totalCount,
  sortBy,
  onSortChange,
  onOpenMobileFilters,
  activeFilterCount,
}: ProductsToolbarProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
      <p className="text-[14px] font-medium leading-normal text-[#333333] sm:text-[18px]">
        {totalCount === 0
          ? "No products found"
          : `Showing ${startIndex}-${endIndex} of ${totalCount} products`}
      </p>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile Filter Trigger */}
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="inline-flex items-center gap-1.5 rounded-[40px] border border-[#333333]/16 bg-white px-[14px] py-[8px] text-[14px] font-normal text-[#333333] transition-colors hover:border-[#FF0080] lg:hidden"
        >
          <SlidersHorizontal className="size-4 text-[#FF0080]" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-[#FF0080] text-[11px] font-medium text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Sort Dropdown (Figma node 167:407) */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-haspopup="listbox"
            className="inline-flex items-center gap-[10px] rounded-[40px] border border-[#333333]/16 bg-white px-[16px] py-[8px] text-[14px] font-normal leading-normal text-[#333333] transition-colors hover:border-[#FF0080] sm:gap-[16px] sm:px-[20px] sm:py-[10px] sm:text-[16px]"
          >
            <span className="whitespace-nowrap">
              Sort by: {SORT_LABELS[sortBy]}
            </span>
            <span className="inline-flex size-[20px] shrink-0 items-center justify-center">
              <img
                src="/images/products/arrow-down.svg"
                alt=""
                width={13}
                height={7}
                className={`h-[7.33px] w-[13.17px] transition-transform duration-200 ${
                  open ? "rotate-180" : "rotate-0"
                }`}
              />
            </span>
          </button>

          {open && (
            <ul
              role="listbox"
              className="absolute right-0 z-30 mt-2 w-52 overflow-hidden rounded-[12px] border border-[#333333]/16 bg-white py-1.5 shadow-lg"
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => {
                const selected = option === sortBy;
                return (
                  <li key={option}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onSortChange(option);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-[14px] transition-colors ${
                        selected
                          ? "bg-[#FF0080]/10 font-medium text-[#FF0080]"
                          : "font-normal text-[#333333] hover:bg-[#F2E5EB]/50"
                      }`}
                    >
                      <span>{SORT_LABELS[option]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
