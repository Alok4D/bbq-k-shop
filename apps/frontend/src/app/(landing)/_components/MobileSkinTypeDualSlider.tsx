"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { SkinTypeItem } from "./ShopBySkinType";

interface MobileSkinTypeDualSliderProps {
  skinTypes: SkinTypeItem[];
}

function MobileSkinTypeCard({ item }: { item: SkinTypeItem }) {
  return (
    <Link
      href={item.href}
      className="group relative block h-[240px] w-[calc((100%-12px)/2)] shrink-0 snap-start overflow-hidden rounded-[12px] bg-[#F2E5EB] sm:h-[290px] sm:w-[calc((100%-32px)/3)]"
    >
      {/* Portrait Image */}
      <div className="absolute inset-x-0 top-[6px] bottom-0">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 46vw, 32vw"
          className={`object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
            item.imageClassName ?? ""
          }`}
        />
      </div>

      {/* Bottom Frosted Glass Overlay Card */}
      <div className="absolute inset-x-[8px] bottom-[8px] rounded-[8px] border border-white/60 bg-white/60 p-[9px] backdrop-blur-md sm:inset-x-[10px] sm:bottom-[10px] sm:p-[11px]">
        <div className="flex flex-col gap-[6px]">
          <div className="flex flex-col gap-[3px] leading-snug">
            <h3 className="text-[14px] font-medium text-[#333333] sm:text-[16px]">
              {item.title}
            </h3>
            <p className="line-clamp-2 text-[11px] font-normal text-[#333333]/80 sm:text-[12px]">
              {item.description}
            </p>
          </div>

          <div className="inline-flex items-center gap-[5px] text-[13px] font-normal text-[#FF0080] sm:text-[14px]">
            <span>Shop now</span>
            <span className="inline-flex size-[16px] items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
              <img
                src="/images/skin-types/arrow-right-shop.svg"
                alt=""
                width={11}
                height={13}
                className="-rotate-90"
              />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function MobileSkinTypeDualSlider({
  skinTypes,
}: MobileSkinTypeDualSliderProps) {
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = wrapperRef.current;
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

  // Offset Row 2 so initial 2x2 grid displays 4 distinct skin types
  const rowTwoBase =
    skinTypes.length >= 4
      ? [...skinTypes.slice(2), ...skinTypes.slice(0, 2)]
      : skinTypes;

  const rowOneLoop = [...skinTypes, ...skinTypes];
  const rowTwoLoop = [...rowTwoBase, ...rowTwoBase];

  useEffect(() => {
    if (paused || !inView || skinTypes.length === 0) return;

    let turn = 0; // 0 = Row 1 slides, 1 = Row 2 slides

    const advanceRow = (container: HTMLDivElement | null) => {
      if (!container) return;
      const firstCard = container.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const styles = window.getComputedStyle(container);
      const gap = parseFloat(styles.columnGap || styles.gap || "12") || 12;
      const step = firstCard.offsetWidth + gap;
      const halfWidth = container.scrollWidth / 2;

      if (container.scrollLeft + step >= halfWidth) {
        container.scrollLeft = Math.max(0, container.scrollLeft - halfWidth);
      }

      container.scrollBy({ left: step, behavior: "smooth" });
    };

    const timer = setInterval(() => {
      if (
        typeof window === "undefined" ||
        window.innerWidth >= 1024 ||
        document.hidden
      ) {
        return;
      }
      if (turn % 2 === 0) {
        advanceRow(rowOneRef.current);
      } else {
        advanceRow(rowTwoRef.current);
      }
      turn += 1;
    }, 2200);

    return () => clearInterval(timer);
  }, [paused, inView, skinTypes.length]);

  const handlePauseTouch = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setPaused(true);
  };

  const handleResumeTouch = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setPaused(false), 2500);
  };

  return (
    <div
      ref={wrapperRef}
      className="flex flex-col gap-3.5 sm:gap-4 lg:hidden"
      onMouseEnter={handlePauseTouch}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handlePauseTouch}
      onTouchEnd={handleResumeTouch}
      onTouchCancel={handleResumeTouch}
    >
      {/* Row 1 (slides first) */}
      <div
        ref={rowOneRef}
        className="flex gap-[12px] overflow-x-auto overscroll-x-contain pb-0.5 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-[16px]"
      >
        {rowOneLoop.map((item, idx) => (
          <MobileSkinTypeCard key={`r1-${item.id}-${idx}`} item={item} />
        ))}
      </div>

      {/* Row 2 (slides second below Row 1) */}
      <div
        ref={rowTwoRef}
        className="flex gap-[12px] overflow-x-auto overscroll-x-contain pb-0.5 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-[16px]"
      >
        {rowTwoLoop.map((item, idx) => (
          <MobileSkinTypeCard key={`r2-${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}
