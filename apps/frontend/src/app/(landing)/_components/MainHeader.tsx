"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";

export default function MainHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Handle search navigation here
    console.log("Searching for:", searchQuery);
  };

  return (
    <header className="w-full bg-white text-[#1E1E1E]">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex flex-wrap items-center justify-between gap-y-3 py-3 sm:py-4 md:flex-nowrap md:gap-6 lg:gap-10">
          {/* Left: Mobile Menu Button + Brand Logo */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#1E1E1E] transition-colors hover:bg-gray-100 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.8} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.8} />
              )}
            </button>

            <Link
              href="/"
              className="shrink-0 text-[21px] font-bold tracking-[-0.02em] text-[#FF0080] sm:text-[26px] lg:text-[28px]"
            >
              BBQ K Shop
            </Link>
          </div>

          {/* Center: Pill Search Bar */}
          <form
            onSubmit={handleSearch}
            className="order-3 flex w-full items-center md:order-2 md:max-w-[540px] lg:max-w-[600px]"
          >
            <div className="relative flex w-full items-center rounded-full border border-[#D4D4D4] bg-white p-[4px] pl-4 sm:pl-5 transition-colors focus-within:border-[#FF0080]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cleanser, serum, sunscreen..."
                aria-label="Search products"
                className="w-full bg-transparent pr-3 text-[13px] font-normal text-[#1E1E1E] placeholder-[#8A8A8A] outline-none sm:text-[14px]"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FF0080] text-white transition-opacity hover:opacity-90 sm:h-[38px] sm:w-[38px]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </button>
            </div>
          </form>

          {/* Right: Wishlist, Cart & Auth Links */}
          <nav className="order-2 flex shrink-0 items-center gap-3.5 text-[13.5px] font-normal text-[#1E1E1E] sm:gap-5 md:order-3 md:text-[14.5px] lg:gap-7 lg:text-[15px]">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#FF0080]"
            >
              <Heart className="h-5 w-5 md:hidden" strokeWidth={1.7} />
              <span className="hidden md:inline">Wishlist</span>
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#FF0080]"
            >
              <ShoppingBag className="h-5 w-5 md:hidden" strokeWidth={1.7} />
              <span className="hidden md:inline">Cart</span>
              <span>৳0</span>
            </Link>

            <Link
              href="/login"
              className="hidden whitespace-nowrap transition-colors hover:text-[#FF0080] md:inline-block"
            >
              Log In / Sign Up
            </Link>
          </nav>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 py-3 md:hidden">
            <div className="flex flex-col gap-2 text-[14px] font-medium text-[#262626]">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-2 text-[#FF0080] hover:bg-[#FFE6F2]/60"
              >
                Log In / Sign Up
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-gray-50"
              >
                Wishlist
              </Link>
              <Link
                href="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-gray-50"
              >
                Track Order
              </Link>
              <a
                href="tel:+8801723914141"
                className="rounded-lg px-2 py-2 text-gray-600 hover:bg-gray-50"
              >
                Call +8801723-914141
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}