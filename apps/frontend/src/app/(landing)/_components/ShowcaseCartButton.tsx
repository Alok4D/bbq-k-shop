"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { Check } from "lucide-react";
import { addCartItem } from "@/store/cartSlice";
import type { ProductCardItem } from "./ProductGridSection";

export function ShowcaseCartButton({ product }: { product: ProductCardItem }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    dispatch(
      addCartItem({
        id: product.id,
        title: product.title,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        href: product.href,
      }),
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Add ${product.title} to cart`}
      className={`flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-[70px] border transition-colors sm:size-[44px] ${
        added
          ? "border-[#22A06B] bg-[#22A06B] text-white"
          : "border-[#FF0080]/50 bg-[#FF0080]/12 hover:bg-[#FF0080]/20"
      }`}
    >
      {added ? (
        <Check className="size-[16px] sm:size-[20px]" strokeWidth={2.4} />
      ) : (
        <img
          src="/images/best-seller/bag-icon.svg"
          alt=""
          className="size-[18px] sm:size-[24px]"
        />
      )}
    </button>
  );
}
