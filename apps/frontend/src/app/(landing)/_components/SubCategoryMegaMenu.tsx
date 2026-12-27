"use client";

import Link from "next/link";
import { SUBCATEGORY_MENU_ITEMS } from "./subCategoryData";

interface SubCategoryMegaMenuProps {
  isOpen: boolean;
  onSelect: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  maxHeightPx?: number | null;
}

export default function SubCategoryMegaMenu({
  isOpen,
  onSelect,
  onMouseEnter,
  onMouseLeave,
  maxHeightPx,
}: SubCategoryMegaMenuProps) {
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
            aria-label="Sub Categories"
            aria-hidden={!isOpen}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{
              maxHeight: maxHeightPx
                ? `${maxHeightPx}px`
                : "calc(100dvh - 165px)",
            }}
            className={`origin-top transform-gpu overflow-y-auto overscroll-auto rounded-b-[16px] border border-t-0 border-[#E7DEE3] bg-white p-3.5 shadow-[0_18px_18px_rgba(41,13,26,0.14)] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 lg:p-[24px] ${
              isOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "-translate-y-2.5 scale-[0.985] opacity-0"
            }`}
          >
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3.5 md:grid-cols-6 lg:grid-cols-8 lg:gap-4 xl:grid-cols-10">
              {SUBCATEGORY_MENU_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onSelect}
                  tabIndex={isOpen ? 0 : -1}
                  className="group flex flex-col items-center gap-[8px] px-[4px] py-[8px] transition-transform duration-150 hover:-translate-y-0.5 sm:gap-[10px] sm:py-[10px]"
                >
                  {item.icon ? (
                    <div className="relative size-[52px] shrink-0 overflow-hidden rounded-full border border-[#E7DEE3] transition-colors group-hover:border-[#FF0080] sm:size-[62px] xl:size-[72px]">
                      <img
                        src={item.icon}
                        alt={item.label}
                        className="size-full rounded-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex size-[52px] shrink-0 items-center justify-center rounded-full border border-[#E7DEE3] bg-[#F7F2E9] transition-colors group-hover:border-[#FF0080] sm:size-[62px] xl:size-[72px]">
                      <span className="text-[22px] font-semibold leading-none text-[#A98A5B] sm:text-[26px] xl:text-[30px]">
                        {item.letterFallback ?? item.label.charAt(0)}
                      </span>
                    </div>
                  )}

                  <span className="w-full break-words text-center text-[12px] font-medium leading-[16px] text-[#292129] transition-colors group-hover:text-[#FF0080] sm:text-[13px] xl:text-[13.5px] xl:leading-[18px]">
                    {item.label}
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
