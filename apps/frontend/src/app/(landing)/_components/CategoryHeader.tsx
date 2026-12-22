"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sparkle,
  GraduationCap,
  ArrowLeftRight,
  ChevronDown,
} from "lucide-react";
import {
  DROPDOWN_DATA,
  DROPDOWN_TITLES,
  type DropdownKey,
} from "./navData";
import SubCategoryMegaMenu from "./SubCategoryMegaMenu";

function DropdownChevron({ isOpen }: { isOpen?: boolean }) {
  return (
    <ChevronDown
      className={`size-[15px] shrink-0 transition-transform duration-150 ${
        isOpen ? "rotate-180" : ""
      }`}
      strokeWidth={1.4}
      aria-hidden="true"
    />
  );
}

export default function CategoryNavbar() {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openOnHover = (key: DropdownKey) => {
    cancelCloseTimer();
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setOpenDropdown(key);
    }
  };

  const scheduleClose = () => {
    cancelCloseTimer();
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      closeTimerRef.current = setTimeout(() => {
        setOpenDropdown(null);
      }, 140);
    }
  };

  const toggleDropdown = (key: DropdownKey) => {
    cancelCloseTimer();
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <nav
      ref={navRef}
      aria-label="Category navigation"
      className="relative w-full border-y border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto flex min-h-[48px] max-w-[1440px] items-center gap-3 px-4 sm:min-h-[53px] sm:gap-5 sm:px-6 lg:gap-7 lg:px-12 xl:px-16">
        {/* Pinned Left Sub Category Pill */}
        <div
          className="relative z-10 shrink-0 pr-1 lg:pr-0"
          onMouseEnter={() => openOnHover("category")}
          onMouseLeave={scheduleClose}
        >
          <button
            type="button"
            onClick={() => toggleDropdown("category")}
            aria-expanded={openDropdown === "category"}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FF1E8E] px-3.5 py-[6px] text-[13px] font-normal leading-none transition-colors sm:gap-2 sm:px-4 sm:py-[7px] sm:text-[14px] ${
              openDropdown === "category"
                ? "bg-[#FF0080] text-white"
                : "bg-[#FFE6F2] text-[#FF0080] hover:bg-[#FFD6EA] sm:text-[#262626]"
            }`}
          >
            <span>Sub Category</span>
            <DropdownChevron isOpen={openDropdown === "category"} />
          </button>
        </div>

        {/* Subtle Vertical Divider on Mobile */}
        <span
          className="h-5 w-[1px] shrink-0 bg-[#E5E7EB] lg:hidden"
          aria-hidden="true"
        />

        {/* Scrollable Navigation Links + Right Edge Fade on Mobile/Tablet */}
        <div className="relative min-w-0 flex-1">
          <ul className="flex w-full items-center gap-4 overflow-x-auto py-[8px] pr-6 text-[13px] font-normal whitespace-nowrap text-[#262626] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 sm:text-[14px] lg:gap-7 lg:overflow-visible lg:pr-0">
            {/* Home */}
            <li className="shrink-0">
              <Link
                href="/"
                className="text-[#FF0080] transition-colors hover:text-[#FF1E8E] sm:text-[#262626]"
              >
                Home
              </Link>
            </li>

            {/* Products */}
            <li className="shrink-0">
              <Link
                href="/products"
                className="transition-colors hover:text-[#FF1E8E]"
              >
                Products
              </Link>
            </li>

            {/* Brands Dropdown */}
            <li
              className="relative shrink-0"
              onMouseEnter={() => openOnHover("brands")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => toggleDropdown("brands")}
                aria-expanded={openDropdown === "brands"}
                className={`inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#FF1E8E] ${
                  openDropdown === "brands" ? "text-[#FF0080]" : ""
                }`}
              >
                <span>Brands</span>
                <DropdownChevron isOpen={openDropdown === "brands"} />
              </button>

              <div
                className={`absolute left-0 top-full z-50 hidden w-44 pt-2 transition-all duration-200 ease-out lg:block ${
                  openDropdown === "brands"
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1.5 opacity-0"
                }`}
              >
                <div className="rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
                  {DROPDOWN_DATA.brands.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      tabIndex={openDropdown === "brands" ? 0 : -1}
                      className="block px-4 py-2 text-[14px] text-[#262626] hover:bg-[#FFE6F2]/60 hover:text-[#FF1E8E]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </li>

            {/* Skin Care Dropdown */}
            <li
              className="relative shrink-0"
              onMouseEnter={() => openOnHover("skincare")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => toggleDropdown("skincare")}
                aria-expanded={openDropdown === "skincare"}
                className={`inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#FF1E8E] ${
                  openDropdown === "skincare" ? "text-[#FF0080]" : ""
                }`}
              >
                <span>Skin Care</span>
                <DropdownChevron isOpen={openDropdown === "skincare"} />
              </button>

              <div
                className={`absolute left-0 top-full z-50 hidden w-48 pt-2 transition-all duration-200 ease-out lg:block ${
                  openDropdown === "skincare"
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1.5 opacity-0"
                }`}
              >
                <div className="rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
                  {DROPDOWN_DATA.skincare.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      tabIndex={openDropdown === "skincare" ? 0 : -1}
                      className="block px-4 py-2 text-[14px] text-[#262626] hover:bg-[#FFE6F2]/60 hover:text-[#FF1E8E]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </li>

            {/* Glow Ai */}
            <li className="shrink-0">
              <Link
                href="/glow-ai"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF1E8E]"
              >
                <Sparkle
                  className="h-[14px] w-[14px] fill-current text-[#FF0080] sm:text-current"
                  strokeWidth={1.5}
                />
                <span>Glow Ai</span>
              </Link>
            </li>

            {/* Skin School */}
            <li className="shrink-0">
              <Link
                href="/skin-school"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF1E8E]"
              >
                <GraduationCap className="h-[17px] w-[17px]" strokeWidth={1.6} />
                <span>Skin School</span>
              </Link>
            </li>

            {/* Compare */}
            <li className="shrink-0">
              <Link
                href="/compare"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF1E8E]"
              >
                <ArrowLeftRight
                  className="h-[15px] w-[15px]"
                  strokeWidth={1.7}
                />
                <span>Compare</span>
              </Link>
            </li>

            {/* Combo */}
            <li className="shrink-0">
              <Link
                href="/combo"
                className="transition-colors hover:text-[#FF1E8E]"
              >
                Combo
              </Link>
            </li>

            {/* Offers */}
            <li className="shrink-0">
              <Link
                href="/offers"
                className="transition-colors hover:text-[#FF1E8E]"
              >
                Offers
              </Link>
            </li>

            {/* Refer & Earn */}
            <li className="shrink-0">
              <Link
                href="/refer-and-earn"
                className="transition-colors hover:text-[#FF1E8E]"
              >
                Refer &amp; Earn
              </Link>
            </li>

            {/* Best Seller */}
            <li className="shrink-0">
              <Link
                href="/best-seller"
                className="transition-colors hover:text-[#FF1E8E]"
              >
                Best Seller
              </Link>
            </li>
          </ul>

          {/* Right Fade Cue on Mobile/Tablet so cut-off text looks intentional */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-white via-white/85 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Category / SubCategory Mega Menu matching Figma 476:1465 */}
      <SubCategoryMegaMenu
        isOpen={openDropdown === "category"}
        onSelect={() => setOpenDropdown(null)}
        onMouseEnter={cancelCloseTimer}
        onMouseLeave={scheduleClose}
      />

      {/* Unclipped Mobile/Tablet Floating Dropdown Panel (Brands / Skin Care) */}
      {openDropdown && openDropdown !== "category" && (
        <div className="absolute inset-x-4 top-full z-50 mt-1.5 rounded-xl border border-[#FF0080]/20 bg-white p-3 shadow-lg sm:inset-x-6 lg:hidden">
          <p className="mb-2 px-1 text-[11.5px] font-medium uppercase tracking-wider text-[#FF0080]">
            {DROPDOWN_TITLES[openDropdown]}
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {DROPDOWN_DATA[openDropdown].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenDropdown(null)}
                className="rounded-lg bg-[#FFF5FA] px-3 py-2 text-[13px] font-normal text-[#262626] transition-colors hover:bg-[#FFE6F2] hover:text-[#FF0080]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
