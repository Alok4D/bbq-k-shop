"use client";

import { useState } from "react";
import {
  AVAILABILITY_OPTIONS,
  BRAND_OPTIONS,
  MAIN_CATEGORIES,
  SKIN_CONCERNS,
  SUB_CATEGORIES,
} from "./productsData";

export interface FilterState {
  mainCategories: string[];
  categories: string[];
  brands: string[];
  skinConcerns: string[];
  availability: string[];
  priceRange: [number, number];
}

export const DEFAULT_FILTERS: FilterState = {
  mainCategories: [],
  categories: [],
  brands: [],
  skinConcerns: [],
  availability: [],
  priceRange: [0, 5000],
};

interface ProductsFilterSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onApply: () => void;
  onClear: () => void;
}

interface FilterGroupProps {
  title: string;
  items: readonly string[];
  selected: string[];
  searchable?: boolean;
  onToggle: (value: string) => void;
}

function FilterCheckboxGroup({
  title,
  items,
  selected,
  searchable = true,
  onToggle,
}: FilterGroupProps) {
  const [open, setOpen] = useState(true);
  const [query, setQuery] = useState("");

  const filteredItems = query.trim()
    ? items.filter((item) =>
        item.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : items;

  return (
    <div className="border-b border-[#333333]/16 pb-[20px]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-[16px] font-medium leading-normal text-[#333333]">
          {title}
        </span>
        <span className="inline-flex size-[20px] shrink-0 items-center justify-center">
          <img
            src="/images/products/arrow-down.svg"
            alt=""
            width={13}
            height={7}
            className={`h-[7.33px] w-[13.17px] transition-transform duration-200 ${
              open ? "rotate-0" : "-rotate-90"
            }`}
          />
        </span>
      </button>

      {open && (
        <div className="mt-[12px] flex flex-col gap-[16px]">
          {searchable && (
            <div className="flex h-[40px] items-center gap-[6px] rounded-[8px] border border-[#333333]/16 bg-white px-[13px]">
              <span className="inline-flex size-[20px] shrink-0 items-center justify-center">
                <img
                  src="/images/products/search.svg"
                  alt=""
                  width={17}
                  height={18}
                  className="h-[17.52px] w-[17.14px]"
                />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                aria-label={`Search ${title}`}
                className="w-full bg-transparent text-[14px] font-normal text-[#333333] placeholder:text-[#333333]/80 focus:outline-none"
              />
            </div>
          )}

          <div className="flex flex-col gap-[16px]">
            {filteredItems.map((item) => {
              const checked = selected.includes(item);
              return (
                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-[10px] select-none"
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggle(item)}
                    className={`flex size-[20px] shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                      checked
                        ? "border-[#FF0080] bg-[#FF0080]"
                        : "border-[#333333]/80 bg-white hover:border-[#FF0080]"
                    }`}
                  >
                    {checked && (
                      <img
                        src="/images/products/check.svg"
                        alt=""
                        className="size-[14px]"
                      />
                    )}
                  </button>
                  <span
                    onClick={() => onToggle(item)}
                    className="text-[14px] font-normal leading-normal text-[#333333]"
                  >
                    {item}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsFilterSidebar({
  filters,
  onChange,
  onApply,
  onClear,
}: ProductsFilterSidebarProps) {
  const [priceOpen, setPriceOpen] = useState(true);
  const maxLimit = 5000;
  const [minPrice, maxPrice] = filters.priceRange;

  const toggleItem = (
    key:
      | "mainCategories"
      | "categories"
      | "brands"
      | "skinConcerns"
      | "availability",
    value: string,
  ) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  const minPercent = Math.round((minPrice / maxLimit) * 100);
  const maxPercent = Math.round((maxPrice / maxLimit) * 100);

  return (
    <aside className="w-full rounded-[16px] border border-[#333333]/16 bg-white px-[19px] py-[23px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#333333]/16 pb-[12px]">
        <h2 className="text-[20px] font-medium leading-normal text-[#333333]">
          Filters
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="text-[16px] font-normal leading-normal text-[#FF0080] transition-opacity hover:opacity-80"
        >
          Clear All
        </button>
      </div>

      {/* Filter Sections */}
      <div className="mt-[20px] flex flex-col gap-[20px]">
        <FilterCheckboxGroup
          title="Main Category"
          items={MAIN_CATEGORIES}
          selected={filters.mainCategories}
          onToggle={(val) => toggleItem("mainCategories", val)}
        />

        <FilterCheckboxGroup
          title="Category"
          items={SUB_CATEGORIES}
          selected={filters.categories}
          onToggle={(val) => toggleItem("categories", val)}
        />

        {/* Price Range */}
        <div className="border-b border-[#333333]/16 pb-[20px]">
          <button
            type="button"
            onClick={() => setPriceOpen((prev) => !prev)}
            className="flex w-full items-center justify-between text-left"
          >
            <span className="text-[16px] font-medium leading-normal text-[#333333]">
              Price Range
            </span>
            <span className="inline-flex size-[20px] shrink-0 items-center justify-center">
              <img
                src="/images/products/arrow-down.svg"
                alt=""
                width={13}
                height={7}
                className={`h-[7.33px] w-[13.17px] transition-transform duration-200 ${
                  priceOpen ? "rotate-0" : "-rotate-90"
                }`}
              />
            </span>
          </button>

          {priceOpen && (
            <div className="mt-[16px] flex flex-col gap-3">
              <div className="relative flex h-[16px] items-center">
                {/* Base Track */}
                <div className="h-[5px] w-full rounded-[40px] bg-[#FF0080]/16" />
                {/* Active Track */}
                <div
                  className="absolute h-[5px] rounded-[30px] bg-[#FF0080]"
                  style={{
                    left: `${minPercent}%`,
                    width: `${Math.max(0, maxPercent - minPercent)}%`,
                  }}
                />
                {/* Min Range Input */}
                <input
                  type="range"
                  min={0}
                  max={maxLimit}
                  step={100}
                  value={minPrice}
                  aria-label="Minimum price"
                  onChange={(e) => {
                    const val = Math.min(Number(e.target.value), maxPrice - 200);
                    onChange({ ...filters, priceRange: [val, maxPrice] });
                  }}
                  className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-[16px] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#FF0080] [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[16px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#FF0080] [&::-webkit-slider-thumb]:bg-white"
                />
                {/* Max Range Input */}
                <input
                  type="range"
                  min={0}
                  max={maxLimit}
                  step={100}
                  value={maxPrice}
                  aria-label="Maximum price"
                  onChange={(e) => {
                    const val = Math.max(Number(e.target.value), minPrice + 200);
                    onChange({ ...filters, priceRange: [minPrice, val] });
                  }}
                  className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-[16px] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#FF0080] [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-[16px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#FF0080] [&::-webkit-slider-thumb]:bg-white"
                />
              </div>

              <div className="flex items-center justify-between text-[13px] font-normal text-[#333333]/80">
                <span>৳{minPrice}</span>
                <span>৳{maxPrice}</span>
              </div>
            </div>
          )}
        </div>

        <FilterCheckboxGroup
          title="Brand"
          items={BRAND_OPTIONS}
          selected={filters.brands}
          onToggle={(val) => toggleItem("brands", val)}
        />

        <FilterCheckboxGroup
          title="Skin Concern"
          items={SKIN_CONCERNS}
          selected={filters.skinConcerns}
          onToggle={(val) => toggleItem("skinConcerns", val)}
        />

        <FilterCheckboxGroup
          title="Availability"
          items={AVAILABILITY_OPTIONS}
          selected={filters.availability}
          searchable={false}
          onToggle={(val) => toggleItem("availability", val)}
        />
      </div>

      {/* Apply Button */}
      <button
        type="button"
        onClick={onApply}
        className="mt-[24px] flex w-full items-center justify-center rounded-[50px] bg-[#FF0080] py-[12px] text-[16px] font-medium leading-normal text-white transition-colors hover:bg-[#E00874]"
      >
        Apply Filters
      </button>
    </aside>
  );
}
