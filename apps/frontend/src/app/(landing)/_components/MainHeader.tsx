"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { ChevronDown, Heart, Menu, ShoppingBag, X } from "lucide-react";
import type { RootState } from "@/store";
import { setCartDrawerOpen } from "@/store/cartSlice";
import { DROPDOWN_DATA, type DropdownKey } from "./navData";

const MOBILE_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/products" },
  { label: "Best Seller", href: "/best-seller" },
  { label: "Offers", href: "/offers" },
  { label: "Combo", href: "/combo" },
  { label: "Glow Ai", href: "/glow-ai" },
  { label: "Skin School", href: "/skin-school" },
  { label: "Compare", href: "/compare" },
  { label: "Refer & Earn", href: "/refer-and-earn" },
];

interface MainHeaderProps {
  onMobileMenuOpenChange?: (open: boolean) => void;
}

export default function MainHeader({
  onMobileMenuOpenChange,
}: MainHeaderProps = {}) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<DropdownKey | null>(
    "category"
  );

  const setMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(mobileMenuOpen) : next;
    setMobileMenuOpen(resolved);
    onMobileMenuOpenChange?.(resolved);
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    console.log("Searching for:", searchQuery);
  };

  const toggleAccordion = (key: DropdownKey) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <header className="w-full bg-white text-[#1E1E1E]">
      <div className="mx-auto max-w-360 px-3 sm:px-6 lg:px-12 xl:px-16">
        {/* Compact single-row mobile navbar (Logo + Inline Search + Hamburger), full desktop row on md+ */}
        <div className="flex min-h-[54px] flex-nowrap items-center justify-between gap-2 py-2 sm:py-2.5 md:min-h-0 md:gap-4 md:py-4 lg:gap-10">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] text-[#FF0080] min-[390px]:text-[19px] sm:text-[23px] lg:text-[28px]"
          >
            BBQ K Shop
          </Link>

          {/* Center: Inline Pill Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex min-w-0 flex-1 items-center md:max-w-[460px] lg:max-w-[600px]"
          >
            <div className="relative flex w-full items-center rounded-full border border-[#FF0080]/35 bg-white p-[3px] pl-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-colors focus-within:border-[#FF0080] md:border-[#D4D4D4] md:p-[4px] md:pl-5 md:shadow-none">
              <input
                id="header-search-input"
                name="q"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent pr-2 text-[13px] font-normal text-[#1E1E1E] placeholder-[#8A8A8A] outline-none sm:text-[14px]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FF0080] text-white transition-opacity hover:opacity-90 sm:h-[34px] sm:w-[34px] md:h-[38px] md:w-[38px]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[15px] w-[15px] sm:h-[17px] sm:w-[17px] md:h-[18px] md:w-[18px]"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </button>
            </div>
          </form>

          {/* Mobile Right: Hamburger Menu Button (Single-row mobile layout) */}
          <div className="flex shrink-0 items-center md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg text-[#1E1E1E] transition-colors hover:bg-[#FFF5FA] hover:text-[#FF0080]"
            >
              {mobileMenuOpen ? (
                <X className="h-[22px] w-[22px]" strokeWidth={1.9} />
              ) : (
                <Menu className="h-[22px] w-[22px]" strokeWidth={1.9} />
              )}
            </button>
          </div>

          {/* Tablet/Desktop Right: Wishlist, Cart & Auth Links */}
          <nav className="hidden shrink-0 items-center gap-4 text-[14px] font-normal text-[#1E1E1E] md:flex lg:gap-7 lg:text-[15px]">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#FF0080]"
            >
              <Heart className="h-5 w-5 lg:hidden" strokeWidth={1.7} />
              <span className="hidden lg:inline">Wishlist</span>
            </Link>

            <button
              type="button"
              onClick={() => dispatch(setCartDrawerOpen(true))}
              aria-label="Cart"
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#FF0080]"
            >
              <ShoppingBag className="h-5 w-5 lg:hidden" strokeWidth={1.7} />
              <span className="hidden lg:inline">Cart</span>
              <span>৳{cartSubtotal.toLocaleString()}</span>
            </button>

            <Link
              href="/login"
              className="whitespace-nowrap transition-colors hover:text-[#FF0080]"
            >
              Log In / Sign Up
            </Link>
          </nav>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-gray-100 py-3.5 md:hidden">
            <div className="flex flex-col gap-3 text-[14px] text-[#262626]">
              {/* Top Quick Actions: Wishlist, Cart & Account */}
              <div className="grid grid-cols-3 gap-2">
                <Link
                  href="/wishlist"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#FF0080]/15 bg-[#FFF5FA] px-2.5 py-2 text-[12.5px] font-medium text-[#262626] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <Heart className="h-4 w-4 text-[#FF0080]" strokeWidth={1.8} />
                  <span>Wishlist</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    dispatch(setCartDrawerOpen(true));
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#FF0080]/15 bg-[#FFF5FA] px-2.5 py-2 text-[12.5px] font-medium text-[#262626] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <ShoppingBag
                    className="h-4 w-4 text-[#FF0080]"
                    strokeWidth={1.8}
                  />
                  <span>Cart ({cartCount})</span>
                </button>

                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-[#FF0080] px-2.5 py-2 text-[12.5px] font-medium text-white transition-opacity hover:opacity-90"
                >
                  Log In
                </Link>
              </div>

              {/* Accordions: Categories, Brands, Skin Care */}
              {(
                [
                  { key: "category" as const, title: "Categories" },
                  { key: "brands" as const, title: "Brands" },
                  { key: "skincare" as const, title: "Skin Care" },
                ] as const
              ).map(({ key, title }) => (
                <div
                  key={key}
                  className="overflow-hidden rounded-xl border border-[#FF0080]/15 bg-[#FFF9FC]"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(key)}
                    aria-expanded={openAccordion === key}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left font-medium text-[#262626]"
                  >
                    <span>{title}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#FF0080] transition-transform duration-150 ${
                        openAccordion === key ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openAccordion === key && (
                    <div className="grid grid-cols-2 gap-1.5 border-t border-[#FF0080]/10 bg-white p-2.5">
                      {DROPDOWN_DATA[key].map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="rounded-lg px-2.5 py-1.5 text-[13px] text-[#333333] hover:bg-[#FFE6F2]/60 hover:text-[#FF0080]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Quick Navigation Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {MOBILE_QUICK_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-gray-200 bg-gray-50/80 px-3 py-1.5 text-[13px] font-normal text-[#333333] transition-colors hover:border-[#FF0080] hover:bg-[#FFE6F2]/60 hover:text-[#FF0080]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Support Links */}
              <div className="grid grid-cols-2 gap-2 border-t border-gray-100 pt-2.5 text-[13px] font-normal">
                <Link
                  href="/track-order"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-gray-100 px-2.5 py-2 text-center hover:bg-gray-50"
                >
                  Track Order
                </Link>
                <a
                  href="tel:+8801723914141"
                  className="rounded-lg border border-gray-100 px-2.5 py-2 text-center text-gray-600 hover:bg-gray-50"
                >
                  Call Support
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
