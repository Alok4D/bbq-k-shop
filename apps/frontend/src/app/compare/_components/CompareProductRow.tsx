"use client";

import { X } from "lucide-react";
import ProductCard from "@/app/products/_components/ProductCard";
import type { ComparableProduct } from "./compareData";

interface CompareProductRowProps {
  products: ComparableProduct[];
  onRemoveProduct: (id: string) => void;
  onAddClick: () => void;
}

export default function CompareProductRow({
  products,
  onRemoveProduct,
  onAddClick,
}: CompareProductRowProps) {
  const remainingSlots = Math.max(0, 4 - products.length);

  return (
    <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[20px]">
      {products.map((product) => (
        <div key={product.id} className="relative">
          <button
            type="button"
            onClick={() => onRemoveProduct(product.id)}
            aria-label={`Remove ${product.title} from comparison`}
            className="absolute -right-2 -top-2 z-20 flex size-7 items-center justify-center rounded-full border border-[#333333]/16 bg-white text-[#333333] shadow-sm transition-colors hover:border-[#FF0080] hover:bg-[#FF0080] hover:text-white"
          >
            <X className="size-3.5" />
          </button>
          <ProductCard product={product} />
        </div>
      ))}

      {Array.from({ length: remainingSlots }).map((_, idx) => (
        <button
          key={`empty-slot-${idx}`}
          type="button"
          onClick={onAddClick}
          className="flex min-h-[340px] flex-col items-center justify-center gap-[16px] rounded-[16px] border border-dashed border-[#FF0080] bg-white p-6 text-center transition-colors hover:bg-[#FFF8FB] sm:h-[474px]"
        >
          <span className="flex size-[60px] items-center justify-center rounded-full border border-[#FF0080]/50 bg-[#FF0080]/10">
            <img
              src="/images/compare/plus.svg"
              alt=""
              width={30}
              height={30}
              className="size-[30px]"
            />
          </span>
          <div className="flex flex-col gap-[8px]">
            <span className="text-[18px] font-medium leading-normal text-[#333333]">
              Add a product
            </span>
            <span className="text-[14px] font-normal leading-normal text-[#333333]/70">
              {remainingSlots} more can be added
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
