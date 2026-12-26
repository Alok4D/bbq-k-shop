"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BannerSlide {
  id: string;
  src: string;
  alt: string;
  href: string;
  bgClass: string;
}

interface HeroSectionProps {
  mainBannerImg?: string;
  sunscreenBannerImg?: string;
  serumBannerImg?: string;
  whatsappHref?: string;
}

function MiniBannerCarousel({
  slides,
  intervalMs,
  ariaLabel,
  className = "",
}: {
  slides: BannerSlide[];
  intervalMs: number;
  ariaLabel: string;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, slides.length, intervalMs]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-[10px] sm:rounded-[20px] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      {/* Sliding Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <Link
            key={slide.id}
            href={slide.href}
            className={`relative block h-full w-full shrink-0 bg-gradient-to-br ${slide.bgClass}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 40vw"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </Link>
        ))}
      </div>

      {/* Pagination Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2 py-1 backdrop-blur-[2px] sm:bottom-3 sm:px-2.5">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveIndex(idx);
                }}
                aria-label={`Show ${ariaLabel} slide ${idx + 1}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-4 bg-[#FF0080]"
                    : "w-1.5 bg-white/80 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function HeroSection({
  mainBannerImg = "/images/banner-img/Gemini_Generated_Image_76d5c75f5b3448c0.jpeg",
  sunscreenBannerImg = "/images/banner-img/rightsite-top-banner-1.jpeg",
  serumBannerImg = "/images/banner-img/rightsite-buttom-banner-2.jpeg",
}: HeroSectionProps) {
  const slides: BannerSlide[] = [
    {
      id: "winter-glow-1",
      src: mainBannerImg,
      alt: "Winter Glow Festival — New Year, New Glow Upto 55% OFF",
      href: "/offers",
      bgClass: "from-[#17304C] via-[#1E3B5C] to-[#12263D]",
    },
    {
      id: "winter-glow-2",
      src: "/images/banner-img/left-big-banner-2.jpeg",
      alt: "Winter Glow Festival — Up to 55% OFF Shop Now",
      href: "/offers",
      bgClass: "from-[#A9D6F7] via-[#CAE7FC] to-[#E6F4FE]",
    },
    {
      id: "winter-glow-3",
      src: "/images/banner-img/Gemini_Generated_Image_238a89192726019f.jpeg",
      alt: "Winter Glow Festival — Upto 55% OFF Holiday Deals",
      href: "/offers",
      bgClass: "from-[#7B1FA2] via-[#9C27B0] to-[#BA68C8]",
    },
  ];

  const rightTopSlides: BannerSlide[] = [
    {
      id: "right-top-1",
      src: sunscreenBannerImg,
      alt: "Winter Glow Festival — Up to 55% OFF",
      href: "/offers",
      bgClass: "from-[#A9D6F7] via-[#CAE7FC] to-[#E6F4FE]",
    },
    {
      id: "right-top-2",
      src: "/images/banner-img/right-top-banner.png",
      alt: "Hydrating Skincare & Sunscreen Essentials",
      href: "/category/sunscreens",
      bgClass: "from-[#CBE7FA] via-[#E1F2FD] to-[#F3FAFF]",
    },
  ];

  const rightBottomSlides: BannerSlide[] = [
    {
      id: "right-bottom-1",
      src: serumBannerImg,
      alt: "Winter Glow Festival — New Year, New Glow",
      href: "/combo",
      bgClass: "from-[#7B1FA2] via-[#9C27B0] to-[#BA68C8]",
    },
    {
      id: "right-bottom-2",
      src: "/images/banner-img/right-buttom-banner.png",
      alt: "Glow Serums & Glass Skin Collection",
      href: "/category/serums",
      bgClass: "from-[#F9DCE6] via-[#FCE8EF] to-[#FFF3F7]",
    },
  ];

  const allMobileSideSlides = [...rightTopSlides, ...rightBottomSlides];
  const loopedMobileSideSlides = [
    ...allMobileSideSlides,
    ...allMobileSideSlides,
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [bottomPaused, setBottomPaused] = useState(false);
  const [bottomInView, setBottomInView] = useState(true);
  const touchStartX = useRef<number | null>(null);
  const bottomSliderRef = useRef<HTMLDivElement>(null);
  const bottomResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  // Main left banner auto-slide
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  useEffect(() => {
    const node = bottomSliderRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setBottomInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (bottomResumeTimerRef.current) {
        clearTimeout(bottomResumeTimerRef.current);
      }
    };
  }, []);

  // Mobile/Tablet bottom strip smooth auto-slide one card at a time (< lg)
  useEffect(() => {
    if (bottomPaused || !bottomInView) return;
    const timer = setInterval(() => {
      if (
        typeof window === "undefined" ||
        window.innerWidth >= 1024 ||
        document.hidden
      ) {
        return;
      }
      const container = bottomSliderRef.current;
      if (!container) return;
      const firstCard = container.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const styles = window.getComputedStyle(container);
      const gap = parseFloat(styles.columnGap || styles.gap || "12") || 12;
      const step = firstCard.offsetWidth + gap;
      const halfWidth = container.scrollWidth / 2;

      if (container.scrollLeft + step >= halfWidth - 4) {
        container.scrollLeft = 0;
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3400);

    return () => clearInterval(timer);
  }, [bottomPaused, bottomInView]);

  const handleBottomTouchStart = () => {
    if (bottomResumeTimerRef.current) {
      clearTimeout(bottomResumeTimerRef.current);
    }
    setBottomPaused(true);
  };

  const handleBottomTouchEnd = () => {
    if (bottomResumeTimerRef.current) {
      clearTimeout(bottomResumeTimerRef.current);
    }
    bottomResumeTimerRef.current = setTimeout(
      () => setBottomPaused(false),
      2500,
    );
  };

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
    <section className="w-full bg-white pb-3 pt-0 sm:py-5">
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-12">
          {/* Left Main Auto-Sliding Hero Carousel */}
          <div
            className="group relative min-h-[230px] overflow-hidden rounded-none bg-[#17304C] min-[400px]:min-h-[250px] sm:min-h-[380px] sm:rounded-[20px] lg:col-span-7 lg:min-h-[470px]"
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
                    className="object-cover object-center"
                  />
                </Link>
              ))}
            </div>

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="absolute top-1/2 left-0 z-10 hidden -translate-y-1/2 cursor-pointer items-center justify-center p-0 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-110 hover:text-[#FF0080] focus-visible:opacity-100 sm:left-0.5 lg:flex lg:opacity-0 lg:group-hover:opacity-100"
            >
              <ChevronLeft className="size-10 sm:size-11" strokeWidth={1} />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="absolute top-1/2 right-0 z-10 hidden -translate-y-1/2 cursor-pointer items-center justify-center p-0 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-110 hover:text-[#FF0080] focus-visible:opacity-100 sm:right-0.5 lg:flex lg:opacity-0 lg:group-hover:opacity-100"
            >
              <ChevronRight className="size-10 sm:size-11" strokeWidth={1} />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 backdrop-blur-[2px] sm:bottom-4 sm:gap-2 sm:px-3 sm:py-1.5">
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
          <div className="px-4 sm:px-0 lg:col-span-5 lg:h-full">
            {/* Mobile & Tablet (< lg): Original horizontal peek slider with all 4 cards */}
            <div
              ref={bottomSliderRef}
              onMouseEnter={handleBottomTouchStart}
              onMouseLeave={() => setBottomPaused(false)}
              onTouchStart={handleBottomTouchStart}
              onTouchEnd={handleBottomTouchEnd}
              onTouchCancel={handleBottomTouchEnd}
              className="flex flex-row gap-3 overflow-x-auto overscroll-x-contain snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
            >
              {loopedMobileSideSlides.map((banner, idx) => (
                <Link
                  key={`${banner.id}-mobile-${idx}`}
                  href={banner.href}
                  className={`relative flex h-[125px] w-[68%] shrink-0 snap-start items-start overflow-hidden rounded-[8px] bg-gradient-to-br transition-transform duration-200 hover:scale-[1.01] min-[400px]:h-[135px] sm:h-auto sm:min-h-[215px] sm:w-[360px] sm:rounded-[20px] ${banner.bgClass}`}
                >
                  <Image
                    src={banner.src}
                    alt={banner.alt}
                    fill
                    sizes="(max-width: 640px) 68vw, 360px"
                    className="object-cover object-center"
                  />
                </Link>
              ))}
            </div>

            {/* Desktop (lg+): Top & Bottom stacked independent 2-slide carousels */}
            <div className="hidden lg:flex lg:h-full lg:flex-col lg:gap-5">
              <MiniBannerCarousel
                slides={rightTopSlides}
                intervalMs={3800}
                ariaLabel="Top side promotion"
                className="min-h-0 flex-1"
              />
              <MiniBannerCarousel
                slides={rightBottomSlides}
                intervalMs={4600}
                ariaLabel="Bottom side promotion"
                className="min-h-0 flex-1"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
