"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  title: string;
  imageBgClass: string;
  discountLabel: string;
  hasMegaSaleBadge?: boolean;
}

export default function ProductGallery({
  images,
  title,
  imageBgClass,
  discountLabel,
  hasMegaSaleBadge,
}: ProductGalleryProps) {
  const galleryImages = images.length > 0 ? images : ["/images/best-seller/product-1.png"];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = galleryImages[selectedIndex] ?? galleryImages[0]!;

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image Box */}
      <div
        className={`relative flex aspect-[4/3.6] w-full items-center justify-center overflow-hidden rounded-[16px] ${imageBgClass}`}
      >
        <Image
          src={activeImage}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-8 drop-shadow-[0_14px_24px_rgba(0,0,0,0.2)] transition-transform duration-300 sm:p-12"
          priority
        />

        {/* Top-Left Mega Sale Badge */}
        {hasMegaSaleBadge && (
          <div className="absolute left-[14px] top-[14px] inline-flex items-center gap-[4px] rounded-[40px] bg-gradient-to-r from-[#E5274C] to-[#F86B21] px-[14px] py-[6px] text-[12px] leading-[1.4] text-white sm:left-[20px] sm:top-[20px]">
            <img
              src="/images/best-seller/flash-icon.svg"
              alt=""
              className="size-[16px] sm:size-[18px]"
            />
            <span className="whitespace-nowrap">Winter Mega Sale</span>
          </div>
        )}

        {/* Top-Right Discount Ribbon */}
        <div className="absolute right-[14px] top-0 h-[58px] w-[49px] sm:right-[20px]">
          <img
            src="/images/best-seller/discount-ribbon.svg"
            alt=""
            className="h-full w-full"
          />
          <div className="absolute inset-x-0 top-[8px] flex flex-col items-center justify-center leading-[1.2] text-white">
            <span className="text-[16px] font-normal">{discountLabel}</span>
            <span className="text-[14px] font-normal">Off</span>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {galleryImages.slice(0, 3).map((imgSrc, idx) => {
          const isActive = idx === selectedIndex;
          return (
            <button
              key={`${imgSrc}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View product image ${idx + 1}`}
              className={`relative flex aspect-[1.2/1] items-center justify-center overflow-hidden rounded-[12px] border transition-all ${imageBgClass} ${
                isActive
                  ? "border-[#FF0080] ring-2 ring-[#FF0080]/20"
                  : "border-transparent hover:border-[#FF0080]/50"
              }`}
            >
              <Image
                src={imgSrc}
                alt={`${title} thumbnail ${idx + 1}`}
                fill
                sizes="(max-width: 1024px) 33vw, 180px"
                className="object-contain p-2.5 sm:p-3.5"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
