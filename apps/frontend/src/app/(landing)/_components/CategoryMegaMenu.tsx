"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ALL_TOP_CATEGORIES } from "@/app/categories/_components/categoriesData";

interface CategoryMegaMenuProps {
  isOpen: boolean;
  onSelect: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const FEATURED_CATEGORIES = ALL_TOP_CATEGORIES.slice(0, 12);

export default function CategoryMegaMenu({
  isOpen,
  onSelect,
  onMouseEnter,
  onMouseLeave,
}: CategoryMegaMenuProps) {
  return (
    <>
      {/* Backdrop below the navbar: clicking anywhere outside closes it */}
      <div
        onClick={onSelect}
        aria-hidden="true"
        className={`absolute inset-x-0 top-full z-40 h-screen bg-[#290D1A]/20 backdrop-blur-[1px] transition-opacity duration-200 ease-out ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`absolute inset-x-0 top-full z-50 transition-[visibility] duration-250 ${
          isOpen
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
            className={`max-h-[72vh] origin-top transform-gpu overflow-y-auto rounded-b-[16px] border border-t-0 border-[#E7DEE3] bg-white p-4 shadow-[0_18px_18px_rgba(41,13,26,0.14)] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 lg:max-h-[78vh] lg:p-[24px] ${
              isOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "-translate-y-2.5 scale-[0.985] opacity-0"
            }`}
          >
            {/* Header Strip */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-[15px] font-medium text-[#292129] sm:text-[18px]">
                Shop by <span className="text-[#FF0080]">Category</span>
              </p>
              <Link
                href="/categories"
                onClick={onSelect}
                tabIndex={isOpen ? 0 : -1}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF0080]/30 bg-[#FFE6F2]/70 px-3.5 py-1.5 text-[12.5px] font-medium text-[#FF0080] transition-colors hover:bg-[#FFE6F2] sm:text-[13.5px]"
              >
                <span>View all</span>
                <ArrowRight className="size-3.5" strokeWidth={2} />
              </Link>
            </div>

            {/* Circular Category Cards (6 per row on desktop, 4 on tablet, 3 on mobile) */}
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3.5 md:grid-cols-6 lg:gap-4">
              {FEATURED_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  onClick={onSelect}
                  tabIndex={isOpen ? 0 : -1}
                  className="group flex flex-col items-center rounded-t-[200px] rounded-b-[10px] bg-[#F2E5EB] p-[8px] pb-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECD9E3] hover:shadow-sm sm:p-[12px] sm:pb-[14px]"
                >
                  <div className="relative aspect-square w-full max-w-[116px] overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 28vw, 130px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <span
                    title={category.name}
                    className="mt-2.5 w-full truncate px-1 text-center text-[12.5px] font-medium leading-tight text-[#333333] transition-colors group-hover:text-[#D8006C] sm:mt-3 sm:text-[14px]"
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
