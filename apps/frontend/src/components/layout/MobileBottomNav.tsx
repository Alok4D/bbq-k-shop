"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  CircleUserRound,
  Heart,
  Home,
  ShoppingCart,
  Store,
} from "lucide-react";
import type { RootState } from "@/store";
import { setCartDrawerOpen } from "@/store/cartSlice";

const SHOP_PREFIXES = [
  "/products",
  "/category",
  "/categories",
  "/brands",
  "/combo",
  "/offers",
  "/best-seller",
  "/skin-care",
  "/skin-types",
  "/skin-type",
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { items, drawerOpen } = useSelector((state: RootState) => state.cart);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (drawerOpen || pathname === "/checkout") {
    return null;
  }

  const isHome = pathname === "/";
  const isShop = SHOP_PREFIXES.some((prefix) => pathname?.startsWith(prefix));
  const isCart = pathname === "/cart";
  const isWishlist = pathname?.startsWith("/wishlist") ?? false;
  const isAccount = pathname?.startsWith("/login") ?? false;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-[calc(0.5rem+env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <div className="mx-auto w-full max-w-[460px] rounded-full border border-[#FF0080]/25 bg-[#290D1A]/95 px-4 py-1.5 backdrop-blur-md shadow-[0_8px_24px_rgba(41,13,26,0.38)] ring-1 ring-white/10">
        <div className="grid grid-cols-5 items-center gap-x-1">
          {/* Home */}
          <Link
            href="/"
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium leading-none transition-colors ${
              isHome ? "text-[#FF0080]" : "text-white/90 hover:text-[#FF80BF]"
            }`}
          >
            <Home className="size-[19px] shrink-0" strokeWidth={isHome ? 2.2 : 1.8} />
            <span>Home</span>
          </Link>

          {/* Shop */}
          <Link
            href="/products"
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium leading-none transition-colors ${
              isShop ? "text-[#FF0080]" : "text-white/90 hover:text-[#FF80BF]"
            }`}
          >
            <Store className="size-[19px] shrink-0" strokeWidth={isShop ? 2.2 : 1.8} />
            <span>Shop</span>
          </Link>

          {/* Cart (center highlight pill matching reference) */}
          <button
            type="button"
            onClick={() => dispatch(setCartDrawerOpen(true))}
            aria-label={`Open cart (${totalItems} items)`}
            className={`relative flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] font-medium leading-none transition-colors ${
              isCart
                ? "bg-[#FF0080]/20 text-[#FF0080]"
                : "bg-white/10 text-white hover:bg-white/15 hover:text-[#FF80BF]"
            }`}
          >
            <span className="relative inline-flex">
              <ShoppingCart
                className="size-[19px] shrink-0"
                strokeWidth={1.9}
              />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-2.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#FF0080] px-1 text-[9.5px] font-bold leading-none text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </span>
            <span>Cart</span>
          </button>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium leading-none transition-colors ${
              isWishlist
                ? "text-[#FF0080]"
                : "text-white/90 hover:text-[#FF80BF]"
            }`}
          >
            <Heart
              className="size-[19px] shrink-0"
              strokeWidth={isWishlist ? 2.2 : 1.8}
            />
            <span>Wishlist</span>
          </Link>

          {/* Account */}
          <Link
            href="/login"
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium leading-none transition-colors ${
              isAccount
                ? "text-[#FF0080]"
                : "text-white/90 hover:text-[#FF80BF]"
            }`}
          >
            <CircleUserRound
              className="size-[19px] shrink-0"
              strokeWidth={isAccount ? 2.2 : 1.8}
            />
            <span>Account</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
