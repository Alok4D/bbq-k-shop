"use client";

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
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open cart drawer (${totalItems} items, ৳${subtotal})`}
      className="fixed right-4 top-1/2 z-30 -translate-y-1/2 cursor-pointer select-none"
    >
      <div className="cart-pulse-ring relative flex size-[44px] items-center justify-center rounded-full">
        {/* Solid Pink Circle over pulse halo */}
        <span className="absolute inset-0 z-10 rounded-full bg-[#FF0080]" />

        {/* Handbag Shopping Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative z-20 size-[22px] md:size-[25px]"
          aria-hidden="true"
        >
          <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
          <path d="M8 11V6a4 4 0 0 1 8 0v5" />
        </svg>

        {/* Top-Right Item Count Badge */}
        <span className="absolute right-0 top-0 z-30 flex size-[16px] items-center justify-center rounded-full bg-black text-[11px] font-medium leading-none text-white lg:size-[18px]">
          {totalItems}
        </span>
      </div>

      {/* Bottom Price Pill positioned cleanly below circle with gap */}
      <span className="absolute top-[50px] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FF0080] px-[7px] py-[2px] text-[12px] font-medium leading-[16px] text-white">
        ৳{subtotal.toFixed(2)}
      </span>
    </button>
  );
}
