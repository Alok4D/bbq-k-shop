"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BrandLogoConfig {
  id: string;
  name: string;
  href: string;
  singleSrc?: string;
  singleClass?: string;
  boxClass?: string;
  logomarkSrc?: string;
  logomarkClass?: string;
  logotypeSrc?: string;
  logotypeClass?: string;
}

const BRAND_LOGOS: BrandLogoConfig[] = [
  {
    id: "brand-1",
    name: "COSRX",
    href: "/brands/cosrx",
    singleSrc: "/images/brands/53217.svg",
    singleClass: "h-[30px] w-[169px]",
  },
  {
    id: "brand-2",
    name: "Anua",
    href: "/brands/anua",
    boxClass: "h-[35px] w-[200px]",
    logomarkSrc: "/images/brands/6c6d7.svg",
    logomarkClass: "inset-[0_84.44%_11.11%_0]",
    logotypeSrc: "/images/brands/39857.svg",
    logotypeClass: "inset-[9.6%_0_1.51%_21.01%]",
  },
  {
    id: "brand-3",
    name: "Beauty of Joseon",
    href: "/brands/beauty-of-joseon",
    boxClass: "h-[39px] w-[191px]",
    logomarkSrc: "/images/brands/f798d.svg",
    logomarkClass: "inset-[0_77.08%_18.37%_0]",
    logotypeSrc: "/images/brands/5d8e7.svg",
    logotypeClass: "inset-[29.06%_0.08%_1.49%_26.25%]",
  },
  {
    id: "brand-4",
    name: "SKIN1004",
    href: "/brands/skin1004",
    boxClass: "h-[30px] w-[163px]",
    logomarkSrc: "/images/brands/cb938.svg",
    logomarkClass: "inset-[0_81.65%_0_0]",
    logotypeSrc: "/images/brands/f0afe.svg",
    logotypeClass: "inset-[17.5%_0_4.2%_22.75%]",
  },
  {
    id: "brand-5",
    name: "Medicube",
    href: "/brands/medicube",
    boxClass: "h-[30px] w-[162px]",
    logomarkSrc: "/images/brands/cd971.svg",
    logomarkClass: "inset-[0_81.48%_0_0]",
    logotypeSrc: "/images/brands/bdf5b.svg",
    logotypeClass: "inset-[17.5%_0_0_24.07%]",
  },
  {
    id: "brand-6",
    name: "Jumiso",
    href: "/brands/jumiso",
    boxClass: "h-[30px] w-[161px]",
    logomarkSrc: "/images/brands/72418.svg",
    logomarkClass: "inset-[0_81.4%_0_0]",
    logotypeSrc: "/images/brands/8fe37.svg",
    logotypeClass: "inset-[12.5%_0.13%_9.2%_24.19%]",
  },
  {
    id: "brand-7",
    name: "Kundal",
    href: "/brands/kundal",
    boxClass: "h-[30px] w-[164px]",
    logomarkSrc: "/images/brands/4cac6.svg",
    logomarkClass: "inset-[0_81.84%_0_0]",
    logotypeSrc: "/images/brands/a37cf.svg",
    logotypeClass: "inset-[10%_0_5%_25.11%]",
  },
  {
    id: "brand-8",
    name: "CeraVe",
    href: "/brands/cerave",
    boxClass: "h-[25px] w-[189px]",
    logomarkSrc: "/images/brands/4ebd4.svg",
    logomarkClass: "inset-[0_81.3%_0_0]",
    logotypeSrc: "/images/brands/6e70f.svg",
    logotypeClass: "inset-[20.59%_0.27%_24.56%_22.59%]",
  },
  {
    id: "brand-9",
    name: "The Ordinary",
    href: "/brands/the-ordinary",
    boxClass: "h-[28px] w-[155px]",
    logomarkSrc: "/images/brands/ea3f0.svg",
    logomarkClass: "inset-[0_81.98%_0_0]",
    logotypeSrc: "/images/brands/34a8a.svg",
    logotypeClass: "inset-[10%_0_2.5%_23.42%]",
  },
  {
    id: "brand-10",
    name: "Ryo",
    href: "/brands/ryo",
    boxClass: "h-[35px] w-[181px]",
    logomarkSrc: "/images/brands/117ea.svg",
    logomarkClass: "inset-[0_85.51%_0_0]",
    logotypeSrc: "/images/brands/c7eb0.svg",
    logotypeClass: "inset-[15%_0_2.5%_21.26%]",
  },
  {
    id: "brand-11",
    name: "Mary & May",
    href: "/brands/mary-may",
    boxClass: "h-[28px] w-[182px]",
    logomarkSrc: "/images/brands/0c91a.svg",
    logomarkClass: "inset-[0_84.62%_0_0]",
    logotypeSrc: "/images/brands/619f7.svg",
    logotypeClass: "inset-[17.32%_0.21%_17.32%_20.06%]",
  },
  {
    id: "brand-12",
    name: "Laneige",
    href: "/brands/laneige",
    singleSrc: "/images/brands/0fd44.svg",
    singleClass: "h-[28px] w-[212px]",
  },
];

export default function OurBrands() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const loopedBrands = [...BRAND_LOGOS, ...BRAND_LOGOS];

  const getStep = useCallback(() => {
    const container = sliderRef.current;
    if (!container) return 0;
    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return 0;
    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.columnGap || styles.gap || "12") || 12;
    return firstCard.offsetWidth + gap;
  }, []);

  const slideNext = useCallback(() => {
    const container = sliderRef.current;
    const step = getStep();
    if (!container || !step) return;

    const halfWidth = container.scrollWidth / 2;
    if (container.scrollLeft + step >= halfWidth - 4) {
      container.scrollTo({ left: 0, behavior: "auto" });
      requestAnimationFrame(() => {
        container.scrollBy({ left: step, behavior: "smooth" });
      });
      setActiveIndex(1 % BRAND_LOGOS.length);
    } else {
      container.scrollBy({ left: step, behavior: "smooth" });
      setActiveIndex((prev) => (prev + 1) % BRAND_LOGOS.length);
    }
  }, [getStep]);

  const slidePrev = useCallback(() => {
    const container = sliderRef.current;
    const step = getStep();
    if (!container || !step) return;

    const halfWidth = container.scrollWidth / 2;
    if (container.scrollLeft <= 4) {
      container.scrollTo({ left: halfWidth, behavior: "auto" });
      requestAnimationFrame(() => {
        container.scrollBy({ left: -step, behavior: "smooth" });
      });
      setActiveIndex(BRAND_LOGOS.length - 1);
    } else {
      container.scrollBy({ left: -step, behavior: "smooth" });
      setActiveIndex(
        (prev) => (prev - 1 + BRAND_LOGOS.length) % BRAND_LOGOS.length,
      );
    }
  }, [getStep]);

  const handleSlideTo = (index: number) => {
    const container = sliderRef.current;
    const step = getStep();
    if (!container || !step) return;
    container.scrollTo({ left: index * step, behavior: "smooth" });
    setActiveIndex(index);
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    const step = getStep();
    if (!container || !step) return;
    const rawIndex = Math.round(container.scrollLeft / step);
    const normalized =
      ((rawIndex % BRAND_LOGOS.length) + BRAND_LOGOS.length) %
      BRAND_LOGOS.length;
    setActiveIndex(normalized);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(slideNext, 2600);
    return () => clearInterval(timer);
  }, [paused, slideNext]);

  return (
    <section
      className="w-full bg-white py-6 sm:py-10"
      aria-roledescription="carousel"
      aria-label="Our Brands"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header Row */}
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-[30px]">
          <h2 className="text-[20px] font-medium leading-[1.3] tracking-normal text-[#333333] sm:text-[32px] sm:leading-normal lg:text-[40px]">
            <span>Our </span>
            <span className="text-[#FF0080]">Brands</span>
          </h2>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            {/* Carousel Prev/Next Controls */}
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={slidePrev}
                aria-label="Previous brand"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#FF0080]/30 bg-white text-[#FF0080] transition-colors hover:border-[#FF0080] hover:bg-[#FF0080]/10"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={slideNext}
                aria-label="Next brand"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#FF0080]/30 bg-white text-[#FF0080] transition-colors hover:border-[#FF0080] hover:bg-[#FF0080]/10"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>

            <Link
              href="/brands"
              className="inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
            >
              <span>View all</span>
              <span className="inline-flex size-[18px] items-center justify-center sm:size-[24px]">
                <img
                  src="/images/best-seller/arrow-right.svg"
                  alt=""
                  width={14}
                  height={17}
                  className="-rotate-90"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Brand Carousel Track */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-[12px] overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-[16px] lg:gap-[20px] [&::-webkit-scrollbar]:hidden"
          >
            {loopedBrands.map((brand, idx) => (
              <Link
                key={`${brand.id}-${idx}`}
                href={brand.href}
                className="flex h-[68px] w-[calc((100%-12px)/2)] shrink-0 snap-start items-center justify-center overflow-hidden rounded-[8px] border border-[#FF0080]/20 bg-[#FF0080]/[0.06] px-3 transition-colors hover:border-[#FF0080]/40 hover:bg-[#FF0080]/12 sm:h-[100px] sm:w-[calc((100%-32px)/3)] sm:px-4 lg:w-[calc((100%-60px)/4)]"
              >
                {brand.singleSrc ? (
                  <div
                    className={`relative max-w-full scale-[0.72] sm:scale-100 ${brand.singleClass}`}
                  >
                    <img
                      src={brand.singleSrc}
                      alt={brand.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div
                    className={`relative max-w-full scale-[0.72] sm:scale-100 ${brand.boxClass}`}
                  >
                    {brand.logomarkSrc && (
                      <div className={`absolute ${brand.logomarkClass}`}>
                        <img
                          src={brand.logomarkSrc}
                          alt=""
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    {brand.logotypeSrc && (
                      <div className={`absolute ${brand.logotypeClass}`}>
                        <img
                          src={brand.logotypeSrc}
                          alt={brand.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                )}
              </Link>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="mt-3 flex items-center justify-center gap-1.5 sm:mt-4">
            {BRAND_LOGOS.map((brand, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={`${brand.id}-dot`}
                  type="button"
                  onClick={() => handleSlideTo(idx)}
                  aria-label={`Show ${brand.name}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    active
                      ? "w-5 bg-[#FF0080]"
                      : "w-1.5 bg-[#FF0080]/25 hover:bg-[#FF0080]/50"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
