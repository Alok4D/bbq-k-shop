"use client";

import Link from "next/link";
import Image from "next/image";
import { ALL_TOP_CATEGORIES } from "@/app/categories/_components/categoriesData";

interface CategoryMegaMenuProps {
  isOpen: boolean;
  onSelect: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  maxHeightPx?: number | null;
}

export default function CategoryMegaMenu({
  isOpen,
  onSelect,
  onMouseEnter,
  onMouseLeave,
  maxHeightPx,
}: CategoryMegaMenuProps) {
  return (
    <>
      {/* Backdrop below the navbar: clicking anywhere outside closes it */}
      <div
        onClick={onSelect}
        aria-hidden="true"
        className={`absolute inset-x-0 top-full z-40 h-screen bg-[#290D1A]/20 backdrop-blur-[1px] transition-opacity duration-200 ease-out ${isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
          }`}
      />

      <div
        className={`absolute inset-x-0 top-full z-50 transition-[visibility] duration-250 ${isOpen
          ? "pointer-events-auto visible"
          : "pointer-events-none invisible"
          }`}
      >
        <div
          onClick={onSelect}
          className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16"
        >
          <div
            role="region"
            aria-label="Categories"
            aria-hidden={!isOpen}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{
              maxHeight: maxHeightPx
                ? `${maxHeightPx}px`
                : "calc(100dvh - 165px)",
            }}
            className={`origin-top transform-gpu overflow-y-auto overscroll-auto rounded-b-[16px] border border-t-0 border-[#E7DEE3] bg-white p-3.5 shadow-[0_18px_18px_rgba(41,13,26,0.14)] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 lg:p-[22px] ${
              isOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "-translate-y-2.5 scale-[0.985] opacity-0"
            }`}
          >
            {/* Header Strip */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-[14px] font-medium text-[#292129] sm:text-[16px]">
                Shop by <span className="text-[#FF0080]">Category</span>
              </p>
            </div>

            {/* Compact Circular Category Cards (7-8 per row on desktop so all fit neatly) */}
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3 lg:grid-cols-7 xl:grid-cols-8">
              {ALL_TOP_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  onClick={onSelect}
                  tabIndex={isOpen ? 0 : -1}
                  className="group flex flex-col items-center p-[6px] transition-transform duration-200 hover:-translate-y-0.5 sm:p-[8px]"
                >
                  <div className="relative size-[56px] shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4] transition-colors group-hover:border-[#FF0080] sm:size-[64px] lg:size-[70px]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="72px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <span
                    title={category.name}
                    className="mt-2 w-full truncate px-0.5 text-center text-[11.5px] font-medium leading-tight text-[#333333] transition-colors group-hover:text-[#D8006C] sm:text-[12.5px]"
                  >
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
