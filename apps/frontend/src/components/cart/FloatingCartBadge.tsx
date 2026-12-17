"use client";

import { ShoppingCart } from "lucide-react";

interface FloatingCartBadgeProps {
  totalItems: number;
  subtotal: number;
  onClick: () => void;
}

export function FloatingCartBadge({
  totalItems,
  subtotal,
  onClick,
}: FloatingCartBadgeProps) {
  return (
    <div className="fixed right-0 top-1/2 z-40 -translate-y-1/2">
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open cart drawer (${totalItems} items, ৳${subtotal})`}
        className="group flex w-[68px] cursor-pointer flex-col overflow-hidden rounded-l-[12px] border border-r-0 border-[#FF0080]/25 shadow-[0_8px_22px_rgba(255,0,128,0.2)] transition-transform duration-200 hover:-translate-x-0.5 sm:w-[76px]"
      >
        {/* Top Dark Pink Section */}
        <div className="flex flex-col items-center justify-center gap-1 bg-[#FF0080] px-2 py-2.5 text-white transition-colors group-hover:bg-[#E00874] sm:py-3">
          <ShoppingCart className="size-[19px] sm:size-[22px]" strokeWidth={1.85} />
          <span className="whitespace-nowrap text-[11px] font-medium leading-none sm:text-[12px]">
            {totalItems} {totalItems === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* Bottom Soft Blush Price Section */}
        <div className="flex items-center justify-center bg-[#FDEFF6] px-2 py-2 text-[#292129]">
          <span className="whitespace-nowrap text-[12px] font-bold leading-none sm:text-[13px]">
            ৳ {subtotal.toLocaleString()}
          </span>
        </div>
      </button>
    </div>
  );
}
