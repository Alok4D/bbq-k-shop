"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { addCartItem } from "@/store/cartSlice";
import type { RoutineProductMatch } from "./glowAiData";

interface GlowAiRoutineProductCardProps {
  item: RoutineProductMatch;
}

export function GlowAiRoutineProductCard({
  item,
}: GlowAiRoutineProductCardProps) {
  const dispatch = useDispatch();
  const { product, skinMatchLabel, targetsLabel, savingsLabel } = item;
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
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
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className="flex flex-col justify-between rounded-[12px] border border-[#333333]/16 bg-white p-4 transition-shadow hover:shadow-md sm:p-5">
      <div>
        {/* Product Image Container */}
        <Link
          href={product.href}
          className="relative block h-[240px] w-full overflow-hidden rounded-[12px] bg-[#F2E5EB] sm:h-[300px] lg:h-[331px]"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-5 drop-shadow-[0_9px_16px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-[1.03]"
          />

          {/* Top-left Winter Mega Sale Pill */}
          {product.hasMegaSaleBadge && (
            <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-[40px] bg-gradient-to-r from-[#E5274C] to-[#F86B21] px-3.5 py-1.5 text-[11px] leading-[1.4] text-white sm:left-[18px] sm:top-[18px] sm:px-4 sm:text-[12px]">
              <img
                src="/images/glow-ai/bolt-white.svg"
                alt=""
                className="size-[14px] shrink-0 sm:size-[18px]"
              />
              <span className="whitespace-nowrap">Winter Mega Sale</span>
            </div>
          )}

          {/* Top-right Discount Ribbon */}
          {product.discountLabel && (
            <div className="absolute right-4 top-0 h-[52px] w-[44px] sm:right-5 sm:h-[58px] sm:w-[49px]">
              <img
                src="/images/glow-ai/discount-ribbon.svg"
                alt=""
                className="h-full w-full object-contain"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-start pt-1.5 leading-[1.2] text-white sm:pt-2">
                <span className="text-[14px] font-medium sm:text-[16px]">
                  {product.discountLabel.replace(/\s*Off/i, "")}
                </span>
                <span className="text-[12px] sm:text-[14px]">Off</span>
              </div>
            </div>
          )}
        </Link>

        {/* Product Info */}
        <div className="mt-4 flex flex-col gap-3.5">
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] text-[#FF0080] sm:text-[16px]">
                {product.brand}
              </span>
              <div className="flex items-center gap-1.5">
                <img
                  src="/images/glow-ai/star.svg"
                  alt=""
                  className="size-[16px] shrink-0 sm:size-[18px]"
                />
                <span className="text-[14px] text-[#333333]/80 sm:text-[16px]">
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </span>
              </div>
            </div>

            <Link
              href={product.href}
              className="line-clamp-2 min-h-[48px] text-[16px] font-medium leading-[1.45] text-[#333333] transition hover:text-[#FF0080] sm:min-h-[54px] sm:text-[18px] sm:leading-[1.5]"
            >
              {product.title}
            </Link>
          </div>

          {/* Personalized Match Reasons */}
          <div className="flex flex-col gap-2.5 text-[13px] leading-[1.4] sm:gap-3 sm:text-[14px]">
            <div className="flex items-center gap-2 text-[#333333]/80">
              <img
                src="/images/glow-ai/reason-check.svg"
                alt=""
                className="size-[18px] shrink-0"
              />
              <span>{skinMatchLabel}</span>
            </div>

            <div className="flex items-start gap-2 text-[#333333]/80">
              <img
                src="/images/glow-ai/reason-check.svg"
                alt=""
                className="mt-0.5 size-[18px] shrink-0"
              />
              <span>{targetsLabel}</span>
            </div>

            <div className="flex items-center gap-2 text-[#FF0080]">
              <img
                src="/images/glow-ai/offer-tag.svg"
                alt=""
                className="size-[18px] shrink-0"
              />
              <span>{savingsLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Price & Add to Cart */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-baseline gap-2.5">
          <span className="text-[18px] font-medium leading-[1.4] text-[#FF0080] sm:text-[20px]">
            ৳{product.price}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[14px] leading-[1.4] text-[#333333]/75 line-through decoration-[#5C5C5C] sm:text-[16px]">
              ৳{product.originalPrice}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`flex h-[42px] min-w-[146px] cursor-pointer items-center justify-center rounded-[70px] px-6 text-[14px] font-medium text-white transition sm:h-[44px] sm:min-w-[172px] sm:px-9 sm:text-[16px] ${
            added
              ? "bg-[#22A06B]"
              : "bg-[#FF0080] hover:bg-[#e50073] active:scale-[0.99]"
          }`}
        >
          {added ? "Added!" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
