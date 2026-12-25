"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import type { RootState } from "@/store";
import { setCartDrawerOpen } from "@/store/cartSlice";
import MobileMenuDrawer from "./MobileMenuDrawer";

interface MainHeaderProps {
  onMobileMenuOpenChange?: (open: boolean) => void;
}

export default function MainHeader({
  onMobileMenuOpenChange,
}: MainHeaderProps = {}) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartSubtotal = cartItems.reduce(
    (sum: number, item: { price: number; quantity: number }) =>
      sum + item.price * item.quantity,
    0,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

        {/* Mobile Smooth Left Slide-Out Drawer (portaled to body) */}
        <MobileMenuDrawer
          isOpen={mobileMenuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </div>
    </header>
  );
}
