"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2 } from "lucide-react";
import type { RootState } from "@/store";
import {
  hydrateCart,
  removeCartItem,
  setCartDrawerOpen,
  updateCartItemQuantity,
  type CartProductItem,
} from "@/store/cartSlice";
import { FloatingCartBadge } from "./FloatingCartBadge";
import { FloatingCartDrawer } from "./FloatingCartDrawer";

const STORAGE_KEY = "bbq_k_shop_cart_v1";

export default function FloatingCartWidget() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { items, drawerOpen } = useSelector((state: RootState) => state.cart);
  const [hydrated, setHydrated] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Rehydrate persisted cart once on client mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartProductItem[];
        if (Array.isArray(parsed)) {
          dispatch(hydrateCart(parsed));
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, [dispatch]);

  // Save cart changes after initial hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  // Lock body scroll & handle Escape while drawer is open
  useEffect(() => {
    if (!drawerOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dispatch(setCartDrawerOpen(false));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, dispatch]);

  const totalItems = items.reduce(
    (sum: number, item: { quantity: number }) => sum + item.quantity,
    0,
  );
  const subtotal = items.reduce(
    (sum: number, item: { price: number; quantity: number }) =>
      sum + item.price * item.quantity,
    0,
  );

  const hideBadgeOnRoute =
    pathname === "/checkout" || pathname === "/cart";

  const handleRemove = (id: string, variantName: string | undefined) => {
    dispatch(removeCartItem({ id, variantName }));
    setToastMessage("Item has been removed from cart");
    setTimeout(() => setToastMessage(null), 2600);
  };

  return (
    <>
      {!hideBadgeOnRoute && (
        <FloatingCartBadge
          totalItems={totalItems}
          subtotal={subtotal}
          onClick={() => dispatch(setCartDrawerOpen(true))}
        />
      )}

      <FloatingCartDrawer
        open={drawerOpen}
        items={items}
        totalItems={totalItems}
        subtotal={subtotal}
        onClose={() => dispatch(setCartDrawerOpen(false))}
        onUpdateQty={(id, variantName, delta) =>
          dispatch(updateCartItemQuantity({ id, variantName, delta }))
        }
        onRemoveItem={handleRemove}
      />

      {/* Bottom-Right Pill Toast matching Elegance */}
      <div
        className={`pointer-events-none fixed bottom-[76px] right-4 z-[60] flex max-w-[330px] items-center gap-2 rounded-[140px] bg-[#290D1A] px-5 py-3 text-[13.5px] font-medium text-white shadow-[0_9px_16px_rgba(0,0,0,0.28)] transition-all duration-300 md:bottom-5 md:right-5 ${
          toastMessage
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="size-4 shrink-0 text-[#FF0080]" />
        <span>{toastMessage}</span>
      </div>
    </>
  );
}
