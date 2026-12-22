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

        {/* Clean Tote / Shopping Bag Icon matching reference */}
        <svg
          viewBox="0 0 34 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-20 size-[24px] text-white md:size-[28px]"
          aria-hidden="true"
        >
          <path
            d="M11.5 12.5V10.5C11.5 7.46243 13.9624 5 17 5C20.0376 5 22.5 7.46243 22.5 10.5V12.5"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M8.4 12.5H25.6L27.2 26.5H6.8L8.4 12.5Z"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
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
