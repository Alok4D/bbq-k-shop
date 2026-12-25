"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  CircleUserRound,
  Heart,
  Home,
  ShoppingBag,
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
  const totalItems = items.reduce(
    (sum: number, item: { quantity: number }) => sum + item.quantity,
    0,
  );

  if (drawerOpen || pathname === "/checkout") {
    return null;
  }

  const isHome = pathname === "/";
  const isShop = SHOP_PREFIXES.some((prefix) => pathname?.startsWith(prefix));
  const isWishlist = pathname?.startsWith("/wishlist") ?? false;
  const isAccount = pathname?.startsWith("/login") ?? false;

  const navItemClass = (active: boolean) =>
    `relative flex flex-col items-center justify-center gap-1 py-2 text-[10.5px] leading-none transition-colors ${
      active
        ? "font-semibold text-[#FF0080]"
        : "font-medium text-[#52454D] hover:text-[#FF0080]"
    }`;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#FF0080]/15 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(255,0,128,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-[560px] grid-cols-5 items-end px-2">
        {/* Home */}
        <Link href="/" className={navItemClass(isHome)}>
          {isHome && (
            <span
              className="absolute top-0 h-[2.5px] w-7 rounded-b-full bg-[#FF0080]"
              aria-hidden="true"
            />
          )}
          <span
            className={`flex size-7 items-center justify-center rounded-full transition-colors ${
              isHome ? "bg-[#FFE6F2]" : "bg-transparent"
            }`}
          >
            <Home
              className="size-[18px] shrink-0"
              strokeWidth={isHome ? 2.2 : 1.75}
            />
          </span>
          <span>Home</span>
        </Link>

        {/* Shop */}
        <Link href="/products" className={navItemClass(isShop)}>
          {isShop && (
            <span
              className="absolute top-0 h-[2.5px] w-7 rounded-b-full bg-[#FF0080]"
              aria-hidden="true"
            />
          )}
          <span
            className={`flex size-7 items-center justify-center rounded-full transition-colors ${
              isShop ? "bg-[#FFE6F2]" : "bg-transparent"
            }`}
          >
            <Store
              className="size-[18px] shrink-0"
              strokeWidth={isShop ? 2.2 : 1.75}
            />
          </span>
          <span>Shop</span>
        </Link>

        {/* Cart (Elevated center brand button) */}
        <div className="flex flex-col items-center justify-end pb-2">
          <button
            type="button"
            onClick={() => dispatch(setCartDrawerOpen(true))}
            aria-label={`Open cart (${totalItems} items)`}
            className="relative -mt-5 flex size-[48px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-tr from-[#FF0080] to-[#FF3B9A] text-white shadow-[0_6px_18px_rgba(255,0,128,0.38)] ring-4 ring-white transition-transform active:scale-95"
          >
            <ShoppingBag className="size-[21px] shrink-0" strokeWidth={2} />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#292129] px-1 text-[9.5px] font-bold leading-none text-white ring-2 ring-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>
          <span className="mt-1 text-[10.5px] font-semibold leading-none text-[#FF0080]">
            Cart
          </span>
        </div>

        {/* Wishlist */}
        <Link href="/wishlist" className={navItemClass(isWishlist)}>
          {isWishlist && (
            <span
              className="absolute top-0 h-[2.5px] w-7 rounded-b-full bg-[#FF0080]"
              aria-hidden="true"
            />
          )}
          <span
            className={`flex size-7 items-center justify-center rounded-full transition-colors ${
              isWishlist ? "bg-[#FFE6F2]" : "bg-transparent"
            }`}
          >
            <Heart
              className="size-[18px] shrink-0"
              strokeWidth={isWishlist ? 2.2 : 1.75}
            />
          </span>
          <span>Wishlist</span>
        </Link>

        {/* Account */}
        <Link href="/login" className={navItemClass(isAccount)}>
          {isAccount && (
            <span
              className="absolute top-0 h-[2.5px] w-7 rounded-b-full bg-[#FF0080]"
              aria-hidden="true"
            />
          )}
          <span
            className={`flex size-7 items-center justify-center rounded-full transition-colors ${
              isAccount ? "bg-[#FFE6F2]" : "bg-transparent"
            }`}
          >
            <CircleUserRound
              className="size-[18px] shrink-0"
              strokeWidth={isAccount ? 2.2 : 1.75}
            />
          </span>
          <span>Account</span>
        </Link>
      </div>
    </nav>
  );
}
