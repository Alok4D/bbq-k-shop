"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Sparkle, GraduationCap, ArrowLeftRight } from "lucide-react";

type DropdownKey = "category" | "brands" | "skincare" | null;

const DROPDOWN_DATA: Record<Exclude<DropdownKey, null>, { label: string; href: string }[]> = {
  category: [
    { label: "Cleansers", href: "/category/cleansers" },
    { label: "Serums & Essences", href: "/category/serums" },
    { label: "Moisturizers", href: "/category/moisturizers" },
    { label: "Sunscreens", href: "/category/sunscreens" },
  ],
  brands: [
    { label: "COSRX", href: "/brands/cosrx" },
    { label: "CeraVe", href: "/brands/cerave" },
    { label: "The Ordinary", href: "/brands/the-ordinary" },
    { label: "Beauty of Joseon", href: "/brands/beauty-of-joseon" },
  ],
  skincare: [
    { label: "Acne & Blemish", href: "/skin-care/acne" },
    { label: "Brightening", href: "/skin-care/brightening" },
    { label: "Anti-Aging", href: "/skin-care/anti-aging" },
    { label: "Hydration", href: "/skin-care/hydration" },
  ],
};

function SolidCaret({ isOpen }: { isOpen?: boolean }) {
  return (
    <svg
      width="8"
      height="5"
      viewBox="0 0 8 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="M4 5L0.535898 0.5L7.4641 0.5L4 5Z" fill="currentColor" />
    </svg>
  );
}

export default function CategoryNavbar() {
    
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <nav
      ref={navRef}
      aria-label="Category navigation"
      className="w-full bg-white border-y border-[#E5E7EB]"
    >
      <div className="mx-auto flex min-h-[48px] sm:min-h-[53px] max-w-[1440px] items-center px-4 sm:px-6 lg:px-12 xl:px-16">
        <ul className="flex w-full items-center gap-4 sm:gap-6 lg:gap-7 overflow-x-auto lg:overflow-visible py-[8px] text-[13px] sm:text-[14px] font-normal text-[#262626] whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Category Pill Dropdown */}
          <li className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown("category")}
              aria-expanded={openDropdown === "category"}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF1E8E] bg-[#FFE6F2] px-4 py-[7px] text-[14px] font-normal leading-none text-[#262626] transition-colors hover:bg-[#FFD6EA] cursor-pointer"
            >
              <span>Category</span>
              <SolidCaret isOpen={openDropdown === "category"} />
            </button>

            {openDropdown === "category" && (
              <div className="absolute left-0 top-full z-50 mt-2 w-48 rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
                {DROPDOWN_DATA.category.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-[14px] text-[#262626] hover:bg-[#FFE6F2]/60 hover:text-[#FF1E8E]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </li>

          {/* Home */}
          <li className="shrink-0">
            <Link href="/" className="transition-colors hover:text-[#FF1E8E]">
              Home
            </Link>
          </li>

          {/* Products */}
          <li className="shrink-0">
            <Link href="/products" className="transition-colors hover:text-[#FF1E8E]">
              Products
            </Link>
          </li>

          {/* Brands Dropdown */}
          <li className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown("brands")}
              aria-expanded={openDropdown === "brands"}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF1E8E] cursor-pointer"
            >
              <span>Brands</span>
              <SolidCaret isOpen={openDropdown === "brands"} />
            </button>

            {openDropdown === "brands" && (
              <div className="absolute left-0 top-full z-50 mt-2 w-44 rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
                {DROPDOWN_DATA.brands.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-[14px] text-[#262626] hover:bg-[#FFE6F2]/60 hover:text-[#FF1E8E]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </li>

          {/* Skin Care Dropdown */}
          <li className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown("skincare")}
              aria-expanded={openDropdown === "skincare"}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF1E8E] cursor-pointer"
            >
              <span>Skin Care</span>
              <SolidCaret isOpen={openDropdown === "skincare"} />
            </button>

            {openDropdown === "skincare" && (
              <div className="absolute left-0 top-full z-50 mt-2 w-48 rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
                {DROPDOWN_DATA.skincare.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-[14px] text-[#262626] hover:bg-[#FFE6F2]/60 hover:text-[#FF1E8E]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </li>

          {/* Glow Ai */}
          <li className="shrink-0">
            <Link
              href="/glow-ai"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF1E8E]"
            >
              <Sparkle className="h-[14px] w-[14px] fill-current" strokeWidth={1.5} />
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
              <ArrowLeftRight className="h-[15px] w-[15px]" strokeWidth={1.7} />
              <span>Compare</span>
            </Link>
          </li>

          {/* Combo */}
          <li className="shrink-0">
            <Link href="/combo" className="transition-colors hover:text-[#FF1E8E]">
              Combo
            </Link>
          </li>

          {/* Offers */}
          <li className="shrink-0">
            <Link href="/offers" className="transition-colors hover:text-[#FF1E8E]">
              Offers
            </Link>
          </li>

          {/* Refer & Earn */}
          <li className="shrink-0">
            <Link href="/refer-and-earn" className="transition-colors hover:text-[#FF1E8E]">
              Refer &amp; Earn
            </Link>
          </li>

          {/* Best Seller */}
          <li className="shrink-0">
            <Link href="/best-seller" className="transition-colors hover:text-[#FF1E8E]">
              Best Seller
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}