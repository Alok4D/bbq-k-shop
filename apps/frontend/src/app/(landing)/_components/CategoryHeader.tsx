"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkle,
  GraduationCap,
  ArrowLeftRight,
  ChevronDown,
  LayoutGrid,
  BadgePercent,
} from "lucide-react";
import {
  DROPDOWN_DATA,
  DROPDOWN_TITLES,
  type DropdownKey,
} from "./navData";
import SubCategoryMegaMenu from "./SubCategoryMegaMenu";
import CategoryMegaMenu from "./CategoryMegaMenu";

type NavDropdownKey = DropdownKey | "main-category";

function DropdownChevron({ isOpen }: { isOpen?: boolean }) {
  return (
    <ChevronDown
      className={`size-[15px] shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180" : ""
        }`}
      strokeWidth={1.4}
      aria-hidden="true"
    />
  );
}

interface CategoryNavbarProps {
  onDropdownOpenChange?: (open: boolean) => void;
}

export default function CategoryNavbar({
  onDropdownOpenChange,
}: CategoryNavbarProps = {}) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<NavDropdownKey | null>(null);
  const [menuMaxHeight, setMenuMaxHeight] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobilePillClass = (href: string, highlighted = false) => {
    const isActive =
      href === "/" ? pathname === "/" : pathname?.startsWith(href);
    if (isActive) {
      return "my-[6px] inline-flex items-center gap-1.5 rounded-full bg-[#FFE6F2] px-3 py-1.5 text-[12px] font-semibold text-[#FF0080] transition-colors lg:my-0 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0 lg:text-[13px] lg:font-normal lg:hover:text-[#FF1E8E] xl:text-[13.5px] 2xl:text-[14px]";
    }
    if (highlighted) {
      return "my-[6px] inline-flex items-center gap-1.5 rounded-full bg-[#FF0080]/10 px-3 py-1.5 text-[12px] font-semibold text-[#FF0080] transition-colors hover:bg-[#FFE6F2] lg:my-0 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0 lg:text-[13px] lg:font-normal lg:text-[#262626] lg:hover:bg-transparent lg:hover:text-[#FF1E8E] xl:text-[13.5px] 2xl:text-[14px]";
    }
    return "my-[6px] inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F7] px-3 py-1.5 text-[12px] font-medium text-[#333333] transition-colors hover:bg-[#FFE6F2] hover:text-[#FF0080] lg:my-0 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0 lg:text-[13px] lg:font-normal lg:text-[#262626] lg:hover:bg-transparent lg:hover:text-[#FF1E8E] xl:text-[13.5px] 2xl:text-[14px]";
  };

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

  // Keep SiteHeader pinned & calculate exact menu height — do NOT lock body scroll,
  // so once the mega menu scroll reaches its end, scrolling naturally continues on the landing page.
  useEffect(() => {
    const isMegaOpen =
      openDropdown === "category" || openDropdown === "main-category";
    onDropdownOpenChange?.(openDropdown !== null);

    if (!isMegaOpen) {
      setMenuMaxHeight(null);
      return;
    }

    const updateMaxHeight = () => {
      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 150;
      const viewportHeight =
        window.visualViewport?.height ?? window.innerHeight;
      const isMobile = window.innerWidth < 768;

      let bottomLimit = viewportHeight - 16;
      if (isMobile) {
        const bottomNav = document.querySelector<HTMLElement>(
          'nav[aria-label="Mobile quick navigation"]',
        );
        if (bottomNav) {
          // Leave room for the elevated Cart button (-mt-5 = 20px) + 12px breathing gap
          const bottomNavTop = bottomNav.getBoundingClientRect().top;
          bottomLimit = Math.min(bottomLimit, bottomNavTop - 32);
        } else {
          bottomLimit = viewportHeight - 104;
        }
      }

      const available = Math.max(200, Math.floor(bottomLimit - navBottom));
      setMenuMaxHeight(available);
    };

    updateMaxHeight();
    window.addEventListener("resize", updateMaxHeight);
    window.visualViewport?.addEventListener("resize", updateMaxHeight);

    return () => {
      window.removeEventListener("resize", updateMaxHeight);
      window.visualViewport?.removeEventListener("resize", updateMaxHeight);
    };
  }, [openDropdown, onDropdownOpenChange]);

  useEffect(() => {
    return () => {
      onDropdownOpenChange?.(false);
    };
  }, [onDropdownOpenChange]);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openOnHover = (key: NavDropdownKey) => {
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

  const toggleDropdown = (key: NavDropdownKey) => {
    cancelCloseTimer();
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <nav
      ref={navRef}
      aria-label="Category navigation"
      className="relative w-full border-y border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto flex min-h-[42px] max-w-[1440px] items-center gap-2 px-2.5 sm:px-6 lg:min-h-[53px] lg:gap-5 lg:px-12 xl:px-16">
        {/* Mobile + Desktop Horizontal Nav Strip */}
        <div className="relative min-w-0 flex-1">
          <ul className="flex w-full items-center gap-1.5 overflow-x-auto pr-6 text-[12px] font-medium whitespace-nowrap text-[#262626] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:gap-x-3 lg:gap-y-2 lg:overflow-visible lg:py-[8px] lg:pr-0 lg:text-[13px] lg:font-normal xl:flex-nowrap xl:justify-between xl:gap-x-3 xl:text-[13.5px] 2xl:gap-x-4 2xl:text-[14px]">
            {/* Sub Category Pill */}
            <li
              className="relative z-10 shrink-0"
              onMouseEnter={cancelCloseTimer}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => toggleDropdown("category")}
                aria-expanded={openDropdown === "category"}
                className={`my-[6px] inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold leading-none transition-colors lg:my-0 lg:gap-2 lg:border-[#FF1E8E] lg:px-4 lg:py-[7px] lg:text-[14px] lg:font-normal ${openDropdown === "category"
                  ? "border-[#E00070] bg-[#E00070] text-white lg:border-[#FF1E8E] lg:bg-[#FF0080]"
                  : "border-[#FF0080] bg-[#FF0080] text-white hover:bg-[#E00070] lg:border-[#FF1E8E] lg:bg-[#FFE6F2] lg:text-[#262626] lg:hover:bg-[#FFD6EA]"
                  }`}
              >
                <LayoutGrid className="h-[13px] w-[13px] lg:hidden" strokeWidth={2} />
                <span>Sub Category</span>
                <DropdownChevron isOpen={openDropdown === "category"} />
              </button>
            </li>

            {/* Category Pill with Circular Category Mega Menu */}
            <li
              className="relative z-10 shrink-0"
              onMouseEnter={cancelCloseTimer}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => toggleDropdown("main-category")}
                aria-expanded={openDropdown === "main-category"}
                className={`my-[6px] inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold leading-none transition-colors lg:my-0 lg:gap-2 lg:border-[#FF1E8E] lg:px-4 lg:py-[7px] lg:text-[14px] lg:font-normal ${openDropdown === "main-category"
                  ? "border-[#E00070] bg-[#E00070] text-white lg:border-[#FF1E8E] lg:bg-[#FF0080]"
                  : "border-[#FF1E8E]/55 bg-[#FFE6F2] text-[#FF0080] hover:bg-[#FFD6EA] lg:border-[#FF1E8E] lg:text-[#262626]"
                  }`}
              >
                <LayoutGrid className="h-[13px] w-[13px] shrink-0" strokeWidth={1.9} />
                <span>Category</span>
                <DropdownChevron isOpen={openDropdown === "main-category"} />
              </button>
            </li>

            {/* Home */}
            <li className="shrink-0">
              <Link href="/" className={mobilePillClass("/")}>
                Home
              </Link>
            </li>

            {/* Products */}
            <li className="shrink-0">
              <Link href="/products" className={mobilePillClass("/products")}>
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
                className={`my-[6px] inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors lg:my-0 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0 lg:text-[14px] lg:font-normal lg:hover:text-[#FF1E8E] ${openDropdown === "brands"
                  ? "bg-[#FFE6F2] text-[#FF0080] lg:text-[#FF0080]"
                  : "bg-[#FDF2F7] text-[#333333] hover:bg-[#FFE6F2] hover:text-[#FF0080]"
                  }`}
              >
                <span>Brands</span>
                <DropdownChevron isOpen={openDropdown === "brands"} />
              </button>

              <div
                className={`absolute left-0 top-full z-50 hidden w-44 pt-2 transition-all duration-200 ease-out lg:block ${openDropdown === "brands"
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
                className={`my-[6px] inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors lg:my-0 lg:rounded-none lg:bg-transparent lg:px-0 lg:py-0 lg:text-[14px] lg:font-normal lg:hover:text-[#FF1E8E] ${openDropdown === "skincare"
                  ? "bg-[#FFE6F2] text-[#FF0080] lg:text-[#FF0080]"
                  : "bg-[#FDF2F7] text-[#333333] hover:bg-[#FFE6F2] hover:text-[#FF0080]"
                  }`}
              >
                <span>Skin Care</span>
                <DropdownChevron isOpen={openDropdown === "skincare"} />
              </button>

              <div
                className={`absolute left-0 top-full z-50 hidden w-48 pt-2 transition-all duration-200 ease-out lg:block ${openDropdown === "skincare"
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
                className={mobilePillClass("/glow-ai", true)}
              >
                <Sparkle
                  className="h-[13px] w-[13px] fill-current text-[#FF0080] lg:h-[14px] lg:w-[14px] lg:text-current"
                  strokeWidth={1.5}
                />
                <span>Glow Ai</span>
              </Link>
            </li>

            {/* Skin School */}
            <li className="shrink-0">
              <Link
                href="/skin-school"
                className={mobilePillClass("/skin-school")}
              >
                <GraduationCap
                  className="h-[15px] w-[15px] lg:h-[17px] lg:w-[17px]"
                  strokeWidth={1.6}
                />
                <span>Skin School</span>
              </Link>
            </li>

            {/* Compare */}
            <li className="shrink-0">
              <Link href="/compare" className={mobilePillClass("/compare")}>
                <ArrowLeftRight
                  className="h-[13px] w-[13px] lg:h-[15px] lg:w-[15px]"
                  strokeWidth={1.7}
                />
                <span>Compare</span>
              </Link>
            </li>

            {/* Combo */}
            <li className="shrink-0">
              <Link href="/combo" className={mobilePillClass("/combo")}>
                Combo
              </Link>
            </li>

            {/* Offers */}
            <li className="shrink-0">
              <Link
                href="/offers"
                className={`my-[6px] inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold leading-none text-white transition-all duration-200 lg:my-0 lg:px-3.5 lg:py-[7px] lg:text-[13.5px] ${pathname?.startsWith("/offers")
                  ? "bg-[#D6006B] shadow-[0_3px_12px_rgba(255,0,128,0.45)] ring-2 ring-[#FF0080]/35 ring-offset-1"
                  : "bg-gradient-to-r from-[#FF0080] to-[#FF3B9A] shadow-[0_2px_10px_rgba(255,0,128,0.32)] hover:from-[#E00070] hover:to-[#FF1E8E] hover:shadow-[0_4px_14px_rgba(255,0,128,0.45)]"
                  }`}
              >
                <BadgePercent
                  className="h-[13.5px] w-[13.5px] shrink-0 lg:h-[15px] lg:w-[15px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>Offers</span>
                <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFE600]" />
                </span>
              </Link>
            </li>

            {/* Refer & Earn */}
            <li className="shrink-0">
              <Link
                href="/refer-and-earn"
                className={mobilePillClass("/refer-and-earn", true)}
              >
                Refer &amp; Earn
              </Link>
            </li>

            {/* Best Seller */}
            <li className="shrink-0">
              <Link
                href="/best-seller"
                className={mobilePillClass("/best-seller")}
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

      {/* SubCategory Mega Menu matching Figma 476:1465 */}
      <SubCategoryMegaMenu
        isOpen={openDropdown === "category"}
        onSelect={() => setOpenDropdown(null)}
        onMouseEnter={cancelCloseTimer}
        onMouseLeave={scheduleClose}
        maxHeightPx={menuMaxHeight}
      />

      {/* Category Mega Menu with circular category thumbnails */}
      <CategoryMegaMenu
        isOpen={openDropdown === "main-category"}
        onSelect={() => setOpenDropdown(null)}
        onMouseEnter={cancelCloseTimer}
        onMouseLeave={scheduleClose}
        maxHeightPx={menuMaxHeight}
      />

      {/* Unclipped Mobile/Tablet Floating Dropdown Panel (Brands / Skin Care) */}
      {openDropdown &&
        openDropdown !== "category" &&
        openDropdown !== "main-category" && (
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
