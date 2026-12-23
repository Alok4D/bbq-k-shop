"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSectionProps {
  mainBannerImg?: string;
  sunscreenBannerImg?: string;
  serumBannerImg?: string;
  whatsappHref?: string;
}

export default function HeroSection({
  mainBannerImg = "/images/banner-img/left-banner.png",
  sunscreenBannerImg = "/images/banner-img/right-top-banner.png",
  serumBannerImg = "/images/banner-img/right-buttom-banner.png",
}: HeroSectionProps) {
  const slides = [
    {
      id: "k-beauty-essentials",
      src: mainBannerImg,
      alt: "Authentic K-Beauty Skincare Products",
      href: "/products",
      bgClass: "from-[#FCD6E8] via-[#F9B8D8] to-[#D9388A]",
    },
    {
      id: "sunscreen-hydration",
      src: sunscreenBannerImg,
      alt: "Korean Hydrating Cleansers & Sunscreens",
      href: "/category/sunscreens",
      bgClass: "from-[#89C2E8] via-[#C9E3F5] to-[#F3F8FC]",
    },
    {
      id: "serum-glow",
      src: serumBannerImg,
      alt: "Brightening & Barrier Repair Serums",
      href: "/category/serums",
      bgClass: "from-[#F7D7CE] via-[#F2C3B5] to-[#D99B87]",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setIsPaused(false);
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
  };

  return (
    <section className="w-full bg-white py-3 sm:py-5">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left Main Auto-Sliding Hero Carousel */}
          <div
            className="group relative min-h-[185px] overflow-hidden rounded-[16px] bg-[#FCE1EE] sm:min-h-[380px] sm:rounded-[20px] lg:col-span-7 lg:min-h-[470px]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-roledescription="carousel"
            aria-label="Featured promotions"
          >
            {/* Sliding Track */}
            <div
              className="flex h-full min-h-[185px] w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[380px] lg:min-h-[470px]"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <Link
                  key={slide.id}
                  href={slide.href}
                  className={`relative block min-h-[185px] w-full shrink-0 bg-gradient-to-br sm:min-h-[380px] lg:min-h-[470px] ${slide.bgClass}`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-[75%_bottom] sm:object-right-bottom"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FCE1EE]/60 via-transparent to-transparent sm:via-transparent" />
                </Link>
              ))}
            </div>

            {/* Prev / Next Controls (Visible on Hover on Desktop) */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="absolute top-1/2 left-3 z-10 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#292129] shadow-md backdrop-blur-xs transition-all duration-200 hover:bg-white hover:text-[#FF0080] lg:flex lg:opacity-0 lg:group-hover:opacity-100"
            >
              <ChevronLeft className="size-5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="absolute top-1/2 right-3 z-10 hidden size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#292129] shadow-md backdrop-blur-xs transition-all duration-200 hover:bg-white hover:text-[#FF0080] lg:flex lg:opacity-0 lg:group-hover:opacity-100"
            >
              <ChevronRight className="size-5" strokeWidth={2} />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/15 px-2.5 py-1 backdrop-blur-[2px] sm:bottom-4 sm:gap-2 sm:px-3 sm:py-1.5">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-[#FF0080]"
                        : "w-2 bg-white/80 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Stacked Banners */}
          <div className="flex flex-row gap-3.5 overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:col-span-5 lg:flex-col lg:gap-5 lg:overflow-visible">
            {/* Top Right: Sunscreen Essentials */}
            <Link
              href="/category/sunscreens"
              className="relative flex min-h-[185px] min-w-[84%] flex-1 snap-start items-start overflow-hidden rounded-[16px] bg-gradient-to-br from-[#89C2E8] via-[#C9E3F5] to-[#F3F8FC] p-5 transition-transform duration-200 hover:scale-[1.01] sm:min-h-[215px] sm:min-w-[360px] sm:rounded-[20px] sm:p-6 lg:min-w-0"
            >
              <Image
                src={sunscreenBannerImg}
                alt="Sunscreen Essentials"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-right"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#A5D1EE]/80 via-[#C9E3F5]/35 to-transparent sm:via-transparent" />
            </Link>

            {/* Bottom Right: New Serum Arrivals */}
            <Link
              href="/category/serums"
              className="relative flex min-h-[185px] min-w-[84%] flex-1 snap-start items-start overflow-hidden rounded-[16px] bg-gradient-to-br from-[#F7D7CE] via-[#F2C3B5] to-[#D99B87] p-5 transition-transform duration-200 hover:scale-[1.01] sm:min-h-[215px] sm:min-w-[360px] sm:rounded-[20px] sm:p-6 lg:min-w-0"
            >
              <Image
                src={serumBannerImg}
                alt="New Serum Arrivals"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-right"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6DDD6]/85 via-[#F6DDD6]/35 to-transparent sm:via-transparent" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
