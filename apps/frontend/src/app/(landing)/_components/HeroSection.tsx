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

  const rightBanners = [
    {
      id: "sunscreen-card",
      src: sunscreenBannerImg,
      alt: "Sunscreen Essentials",
      href: "/category/sunscreens",
      bgClass: "from-[#89C2E8] via-[#C9E3F5] to-[#F3F8FC]",
      overlayClass: "from-[#A5D1EE]/80 via-[#C9E3F5]/35",
    },
    {
      id: "serum-card",
      src: serumBannerImg,
      alt: "New Serum Arrivals",
      href: "/category/serums",
      bgClass: "from-[#F7D7CE] via-[#F2C3B5] to-[#D99B87]",
      overlayClass: "from-[#F6DDD6]/85 via-[#F6DDD6]/35",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [bottomPaused, setBottomPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const bottomSliderRef = useRef<HTMLDivElement>(null);

  // Main left banner auto-slide
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  // Mobile/Tablet bottom cards smooth auto-slide (< lg)
  useEffect(() => {
    if (bottomPaused) return;
    const timer = setInterval(() => {
      if (typeof window === "undefined" || window.innerWidth >= 1024) return;
      const container = bottomSliderRef.current;
      if (!container) return;
      const firstCard = container.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const styles = window.getComputedStyle(container);
      const gap = parseFloat(styles.columnGap || styles.gap || "12") || 12;
      const step = firstCard.offsetWidth + gap;
      const halfWidth = container.scrollWidth / 2;

      if (container.scrollLeft + step >= halfWidth - 4) {
        container.scrollTo({ left: 0, behavior: "auto" });
        requestAnimationFrame(() => {
          container.scrollBy({ left: step, behavior: "smooth" });
        });
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3400);

    return () => clearInterval(timer);
  }, [bottomPaused]);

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

  const loopedRightBanners = [...rightBanners, ...rightBanners];

  return (
    <section className="w-full bg-white pb-3 pt-0 sm:py-5">
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-12">
          {/* Left Main Auto-Sliding Hero Carousel (Edge-to-edge & taller on mobile) */}
          <div
            className="group relative min-h-[230px] overflow-hidden rounded-none bg-[#FCE1EE] min-[400px]:min-h-[250px] sm:min-h-[380px] sm:rounded-[20px] lg:col-span-7 lg:min-h-[470px]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            aria-roledescription="carousel"
            aria-label="Featured promotions"
          >
            {/* Sliding Track */}
            <div
              className="flex h-full min-h-[230px] w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] min-[400px]:min-h-[250px] sm:min-h-[380px] lg:min-h-[470px]"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <Link
                  key={slide.id}
                  href={slide.href}
                  className={`relative block min-h-[230px] w-full shrink-0 bg-gradient-to-br min-[400px]:min-h-[250px] sm:min-h-[380px] lg:min-h-[470px] ${slide.bgClass}`}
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

          {/* Right Stacked Banners (Wrapped in px-4 on mobile; exact original lg:col-span-5 full-height stack on desktop) */}
          <div className="px-4 sm:px-0 lg:col-span-5 lg:h-full">
            <div
              ref={bottomSliderRef}
              onMouseEnter={() => setBottomPaused(true)}
              onMouseLeave={() => setBottomPaused(false)}
              onTouchStart={() => setBottomPaused(true)}
              onTouchEnd={() => setBottomPaused(false)}
              className="flex flex-row gap-3 overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:h-full lg:flex-col lg:gap-5 lg:overflow-visible"
            >
              {loopedRightBanners.map((banner, idx) => (
                <Link
                  key={`${banner.id}-${idx}`}
                  href={banner.href}
                  className={`relative flex h-[125px] w-[68%] shrink-0 snap-start items-start overflow-hidden rounded-[8px] bg-gradient-to-br p-4 transition-transform duration-200 hover:scale-[1.01] min-[400px]:h-[135px] sm:h-auto sm:min-h-[215px] sm:w-[360px] sm:rounded-[20px] sm:p-6 lg:min-h-0 lg:w-full lg:flex-1 ${
                    banner.bgClass
                  } ${idx >= 2 ? "lg:hidden" : ""}`}
                >
                  <Image
                    src={banner.src}
                    alt={banner.alt}
                    fill
                    sizes="(max-width: 1024px) 68vw, 40vw"
                    className="object-cover object-right"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${banner.overlayClass} to-transparent sm:via-transparent`}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
