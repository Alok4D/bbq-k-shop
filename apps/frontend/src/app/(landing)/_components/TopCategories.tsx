"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface CategoryItem {
  id: string;
  name: string;
  href: string;
  image: string;
}

const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: "skin-care-1",
    name: "Skin Care",
    href: "/category/skin-care",
    image: "/images/categories/skin-care.jpg",
  },
  {
    id: "make-up",
    name: "Make Up",
    href: "/category/make-up",
    image: "/images/categories/make-up.jpg",
  },
  {
    id: "hair-care",
    name: "Hair Care",
    href: "/category/hair-care",
    image: "/images/categories/hair-care.jpg",
  },
  {
    id: "bath-body",
    name: "Bath & Body Care",
    href: "/category/bath-and-body",
    image: "/images/categories/bath-body.jpg",
  },
  {
    id: "mom-baby",
    name: "Mom & Baby Care",
    href: "/category/mom-and-baby",
    image: "/images/categories/mom-baby.jpg",
  },
  {
    id: "accessories",
    name: "Accessories",
    href: "/category/accessories",
    image: "/images/categories/accessories.jpg",
  },
  {
    id: "skin-care-2",
    name: "Skin Care",
    href: "/category/skin-care-essentials",
    image: "/images/categories/skin-care.jpg",
  },
];

interface TopCategoriesProps {
  categories?: CategoryItem[];
  viewAllHref?: string;
}

export default function TopCategories({
  categories = DEFAULT_CATEGORIES,
  viewAllHref = "/categories",
}: TopCategoriesProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const loopedCategories = [...categories, ...categories];

  useEffect(() => {
    const node = sliderRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused || !inView || categories.length === 0) return;

    const timer = setInterval(() => {
      if (
        typeof window === "undefined" ||
        window.innerWidth >= 1024 ||
        document.hidden
      ) {
        return;
      }
      const container = sliderRef.current;
      if (!container) return;

      const firstCard = container.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const styles = window.getComputedStyle(container);
      const gap = parseFloat(styles.columnGap || styles.gap || "10") || 10;
      const step = firstCard.offsetWidth + gap;
      const halfWidth = container.scrollWidth / 2;

      if (container.scrollLeft + step >= halfWidth - 4) {
        container.scrollLeft = 0;
        setActiveIndex(0);
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
        setActiveIndex((prev) => (prev + 1) % categories.length);
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [paused, inView, categories.length]);

  const handlePauseTouch = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setPaused(true);
  };

  const handleResumeTouch = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setPaused(false), 2500);
  };

  const handleSlideTo = (index: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.columnGap || styles.gap || "10") || 10;
    const step = firstCard.offsetWidth + gap;
    container.scrollTo({ left: index * step, behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[20px] font-medium leading-[1.3] tracking-normal text-[#333333] sm:text-[32px] sm:leading-normal lg:text-[40px]">
              Top <span className="font-medium text-[#FF0080]">Categories</span>
            </h2>
          </div>

          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium leading-none text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
          </Link>
        </div>

        {/* Mobile & Tablet Stepped Horizontal Auto-Slider (3 cards visible cleanly on mobile) */}
        <div
          className="mt-4 lg:hidden sm:mt-7"
          onMouseEnter={handlePauseTouch}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handlePauseTouch}
          onTouchEnd={handleResumeTouch}
          onTouchCancel={handleResumeTouch}
        >
          <div
            ref={sliderRef}
            className="flex gap-[10px] overflow-x-auto overscroll-x-contain pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-[20px]"
          >
            {loopedCategories.map((category, idx) => (
              <Link
                key={`${category.id}-slide-${idx}`}
                href={category.href}
                className="group flex w-[calc((100%-20px)/3)] shrink-0 snap-start flex-col items-center rounded-t-[200px] rounded-b-[8px] bg-[#F2E5EB] p-[8px] pb-3 transition-all duration-200 hover:-translate-y-1 hover:bg-[#ECD9E3] hover:shadow-sm sm:w-[calc((100%-60px)/4)] sm:p-[12px] sm:pb-[16px]"
              >
                {/* Circular Thumbnail */}
                <div className="relative aspect-square w-full overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 30vw, 24vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Category Label */}
                <span
                  title={category.name}
                  className="mt-2.5 w-full truncate px-0.5 text-center text-[13px] font-normal leading-none tracking-normal text-[#333333] transition-colors group-hover:text-[#D8006C] sm:mt-[14px] sm:text-[16px]"
                >
                  {category.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Slider Dot Indicators */}
          <div className="mt-2.5 flex items-center justify-center gap-1.5">
            {categories.map((cat, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={`${cat.id}-dot-${idx}`}
                  type="button"
                  onClick={() => handleSlideTo(idx)}
                  aria-label={`Show category slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? "w-5 bg-[#FF0080]" : "w-1.5 bg-[#FF0080]/25"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop 7-Column Grid */}
        <div className="mt-7 hidden lg:grid lg:grid-cols-7 lg:gap-[20px]">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex h-[209px] w-full flex-col items-center rounded-t-[200px] rounded-b-[8px] bg-[#F2E5EB] p-[12px] pb-[16px] transition-all duration-200 hover:-translate-y-1 hover:bg-[#ECD9E3] hover:shadow-sm"
            >
              {/* Circular Thumbnail */}
              <div className="relative size-[142px] overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="142px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Category Label */}
              <span
                title={category.name}
                className="mt-[14px] w-full truncate px-1 text-center text-[20px] font-normal leading-none tracking-normal text-[#333333] transition-colors group-hover:text-[#D8006C]"
              >
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
