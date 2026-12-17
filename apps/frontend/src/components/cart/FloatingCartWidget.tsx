"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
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

  // Close drawer with Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dispatch(setCartDrawerOpen(false));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, dispatch]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Avoid overlapping checkout forms
  const hideBadgeOnRoute =
    pathname === "/checkout" || pathname === "/cart";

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
        onRemoveItem={(id, variantName) =>
          dispatch(removeCartItem({ id, variantName }))
        }
      />
    </>
  );
}
