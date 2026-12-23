"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductLightboxModal from "./ProductLightboxModal";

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
  const galleryImages =
    images.length > 0 ? images : ["/images/best-seller/product-1.png"];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Floating custom "+" crosshair cursor matching reference store hover UX
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const stageRef = useRef<HTMLDivElement>(null);

  const activeImage = galleryImages[selectedIndex] ?? galleryImages[0]!;
  const thumbCount = galleryImages.length;

  useEffect(() => {
    const match = window.location.hash.match(/^#images-(\d+)$/);
    if (!match) return;
    const idx = Math.max(0, Math.min(thumbCount - 1, Number(match[1]) - 1));
    setSelectedIndex(idx);
    setLightboxOpen(true);
  }, [thumbCount]);

  const isFinePointer = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const isOverControlButton = (target: EventTarget | null) =>
    target instanceof Element && Boolean(target.closest("button"));

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer() || isOverControlButton(e.target)) {
      setCursorVisible(false);
      return;
    }
    setCursorPos({ x: e.clientX, y: e.clientY });
    setCursorVisible(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer() || isOverControlButton(e.target)) {
      if (cursorVisible) setCursorVisible(false);
      return;
    }
    setCursorPos({ x: e.clientX, y: e.clientY });
    if (!cursorVisible) setCursorVisible(true);
  };

  const handleMouseLeave = () => {
    setCursorVisible(false);
  };

  const goPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + thumbCount) % thumbCount);
  };

  const goNext = () => {
    setSelectedIndex((prev) => (prev + 1) % thumbCount);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Custom Floating "+" Crosshair Cursor (Desktop Fine Pointer) */}
      <div
        aria-hidden="true"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
        className={`pointer-events-none fixed z-[90] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-opacity duration-200 md:flex ${
          cursorVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`relative flex size-[34px] items-center justify-center transition-transform duration-300 ease-out ${
            cursorVisible ? "scale-100" : "scale-0"
          }`}
        >
          {/* Vertical bar */}
          <span className="absolute h-[28px] w-[1.8px] bg-[#1E1E1E]" />
          {/* Horizontal bar */}
          <span className="absolute h-[1.8px] w-[28px] bg-[#1E1E1E]" />
        </div>
      </div>

      {/* Main Product Image Stage (Clean un-scaled image on hover; click opens fullscreen zoom lightbox) */}
      <div
        ref={stageRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setLightboxOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setLightboxOpen(true);
          }
        }}
        aria-label={`Open zoom view for ${title}`}
        className={`group relative flex aspect-[4/3.6] w-full items-center justify-center overflow-hidden rounded-[16px] select-none ${
          cursorVisible ? "md:cursor-none" : "cursor-zoom-in"
        } ${imageBgClass}`}
      >
        <Image
          src={activeImage}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="pointer-events-none object-contain p-8 drop-shadow-[0_14px_24px_rgba(0,0,0,0.2)] transition-transform duration-300 sm:p-12"
          priority
          draggable={false}
        />

        {/* Circular Prev / Next Carousel Arrows (matching reference .slick-arrow) */}
        {thumbCount > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              onMouseEnter={() => setCursorVisible(false)}
              onMouseLeave={(e) => {
                if (
                  e.relatedTarget instanceof Node &&
                  stageRef.current?.contains(e.relatedTarget) &&
                  isFinePointer()
                ) {
                  setCursorPos({ x: e.clientX, y: e.clientY });
                  setCursorVisible(true);
                }
              }}
              aria-label="Previous product image"
              className="absolute top-1/2 left-3 z-20 flex size-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#CCCCCC] bg-white text-[#1E1E1E] transition-colors duration-200 hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              <ChevronLeft className="size-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              onMouseEnter={() => setCursorVisible(false)}
              onMouseLeave={(e) => {
                if (
                  e.relatedTarget instanceof Node &&
                  stageRef.current?.contains(e.relatedTarget) &&
                  isFinePointer()
                ) {
                  setCursorPos({ x: e.clientX, y: e.clientY });
                  setCursorVisible(true);
                }
              }}
              aria-label="Next product image"
              className="absolute top-1/2 right-3 z-20 flex size-[35px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#CCCCCC] bg-white text-[#1E1E1E] transition-colors duration-200 hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              <ChevronRight className="size-4" strokeWidth={1.8} />
            </button>
          </>
        )}

        {/* Top-Left Mega Sale Badge */}
        {hasMegaSaleBadge && (
          <div className="pointer-events-none absolute left-[14px] top-[14px] z-10 inline-flex items-center gap-[4px] rounded-[40px] bg-gradient-to-r from-[#E5274C] to-[#F86B21] px-[14px] py-[6px] text-[12px] leading-[1.4] text-white sm:left-[20px] sm:top-[20px]">
            <img
              src="/images/best-seller/flash-icon.svg"
              alt=""
              className="size-[16px] sm:size-[18px]"
            />
            <span className="whitespace-nowrap">Winter Mega Sale</span>
          </div>
        )}

        {/* Top-Right Discount Ribbon */}
        <div className="pointer-events-none absolute right-[14px] top-0 z-10 h-[58px] w-[49px] sm:right-[20px]">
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

      {/* Thumbnail Carousel Strip with Prev / Next Controls */}
      <div className="relative flex items-center">
        {thumbCount > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous thumbnail"
            className="hidden size-[30px] shrink-0 cursor-pointer items-center justify-center text-[#333333] transition-colors hover:text-[#FF0080] sm:flex"
          >
            <ChevronLeft className="size-4.5" strokeWidth={1.6} />
          </button>
        )}

        <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-4">
          {galleryImages.slice(0, 3).map((imgSrc, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={`${imgSrc}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View product image ${idx + 1}`}
                className={`relative flex aspect-[1.2/1] cursor-pointer items-center justify-center overflow-hidden rounded-[12px] border transition-all ${imageBgClass} ${
                  isActive
                    ? "border-[#FF0080] opacity-100 ring-2 ring-[#FF0080]/20"
                    : "border-transparent opacity-75 hover:border-[#FF0080]/50 hover:opacity-100"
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

        {thumbCount > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next thumbnail"
            className="hidden size-[30px] shrink-0 cursor-pointer items-center justify-center text-[#333333] transition-colors hover:text-[#FF0080] sm:flex"
          >
            <ChevronRight className="size-4.5" strokeWidth={1.6} />
          </button>
        )}
      </div>

      {/* Fullscreen Lightbox Modal with 1:1 Click-to-Zoom & Thumbnail Sidebar */}
      <ProductLightboxModal
        open={lightboxOpen}
        images={galleryImages}
        title={title}
        initialIndex={selectedIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
