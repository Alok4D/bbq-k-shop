"use client";

import Link from "next/link";
import { SUBCATEGORY_MENU_ITEMS } from "./subCategoryData";

interface SubCategoryMegaMenuProps {
  onSelect: () => void;
}

export default function SubCategoryMegaMenu({
  onSelect,
}: SubCategoryMegaMenuProps) {
  return (
    <div className="absolute inset-x-0 top-full z-50">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div
          role="region"
          aria-label="Sub Categories"
          className="max-h-[72vh] overflow-y-auto rounded-b-[16px] border border-t-0 border-[#E7DEE3] bg-white p-3.5 shadow-[0_18px_18px_rgba(41,13,26,0.14)] sm:p-5 lg:max-h-[78vh] lg:p-[24px]"
        >
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3.5 md:grid-cols-6 lg:grid-cols-8 lg:gap-4 xl:grid-cols-10">
            {SUBCATEGORY_MENU_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={onSelect}
                className="group flex flex-col items-center gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white px-[8px] pb-[12px] pt-[12px] shadow-[0_8px_12px_rgba(41,13,26,0.07)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FF0080]/55 hover:shadow-[0_10px_16px_rgba(255,0,128,0.12)] sm:gap-[10px] sm:px-[10px] sm:pb-[14px] sm:pt-[16px]"
              >
                {item.icon ? (
                  <div className="relative size-[52px] shrink-0 overflow-hidden rounded-full sm:size-[62px] xl:size-[72px]">
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="size-full rounded-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#F7F2E9] sm:size-[62px] xl:size-[72px]">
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
  );
}
