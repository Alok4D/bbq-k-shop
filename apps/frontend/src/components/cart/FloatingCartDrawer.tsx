"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { CartProductItem } from "@/store/cartSlice";

interface FloatingCartDrawerProps {
  open: boolean;
  items: CartProductItem[];
  totalItems: number;
  subtotal: number;
  onClose: () => void;
  onUpdateQty: (
    id: string,
    variantName: string | undefined,
    delta: number,
  ) => void;
  onRemoveItem: (id: string, variantName: string | undefined) => void;
}

export function FloatingCartDrawer({
  open,
  items,
  totalItems,
  subtotal,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: FloatingCartDrawerProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-[visibility] duration-300 ${
        open
          ? "pointer-events-auto visible"
          : "pointer-events-none invisible"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="Shopping Cart"
    >
      {/* Semi-Transparent Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Right-Side Slide-Out Drawer Panel */}
      <aside
        className={`relative z-10 flex h-[100dvh] w-[90%] max-w-[448px] transform-gpu flex-col rounded-bl-[10px] rounded-tl-[10px] bg-white p-6 shadow-2xl transition-transform duration-300 ease-out sm:w-[448px] sm:p-8 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-[18px] font-semibold text-[#292129]">
            Shopping Cart{" "}
            <span className="font-semibold text-[#FF0080]">
              ({totalItems})
            </span>
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="flex size-[40px] cursor-pointer items-center justify-center rounded-full bg-white text-[#292129] shadow-md transition duration-300 hover:text-[#FF0080]"
          >
            <X className="size-5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-[#FFE6F2] text-[#FF0080]">
              <ShoppingBag className="size-8" strokeWidth={1.6} />
            </div>
            <h3 className="mt-3 text-[16px] font-bold text-[#42526B]">
              Your shopping cart is empty
            </h3>
            <Link
              href="/products"
              onClick={onClose}
              tabIndex={open ? 0 : -1}
              className="mt-[42px] flex h-[48px] w-full items-center justify-center rounded-full bg-[#FF0080] px-4 text-[15px] font-semibold text-white transition hover:bg-[#E00874]"
            >
              Explore Products!
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto pr-1">
              <ul className="divide-y divide-[#F2E5EB]">
                {items.map((item) => (
                  <li
                    key={`${item.id}-${item.variantName ?? "default"}`}
                    className="flex gap-3.5 py-4"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      tabIndex={open ? 0 : -1}
                      className="relative size-[92px] shrink-0 overflow-hidden rounded-[8px] bg-[#F2E5EB]"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="92px"
                        className="object-contain p-1.5"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={item.href}
                            onClick={onClose}
                            tabIndex={open ? 0 : -1}
                            className="line-clamp-2 text-[14px] font-medium leading-snug text-[#292129] hover:text-[#FF0080]"
                          >
                            {item.title}
                          </Link>
                          <p className="mt-0.5 text-[12px] text-[#7A7278]">
                            {item.variantName ?? item.brand ?? "Standard"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id, item.variantName)}
                          aria-label={`Remove ${item.title}`}
                          tabIndex={open ? 0 : -1}
                          className="shrink-0 cursor-pointer p-1 text-[#7A7278] transition hover:text-[#F04438]"
                        >
                          <X className="size-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.id, item.variantName, -1)
                            }
                            aria-label="Decrease quantity"
                            tabIndex={open ? 0 : -1}
                            className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#FFF5FA] text-[#292129] transition hover:bg-[#FFE6F2]"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-7 text-center text-[13.5px] font-semibold text-[#292129]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.id, item.variantName, 1)
                            }
                            aria-label="Increase quantity"
                            tabIndex={open ? 0 : -1}
                            className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#FFF5FA] text-[#292129] transition hover:bg-[#FFE6F2]"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>

                        <span className="text-[15px] font-semibold text-[#FF0080]">
                          ৳{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex items-center justify-between text-[14px] text-[#52454D]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#292129]">
                  ৳{subtotal.toLocaleString()}
                </span>
              </div>

              <div className="rounded-full bg-[#FFF5FA] px-3 py-1.5 text-center text-[12px] text-[#6B616B]">
                Shipping charges calculated at checkout.
              </div>

              <div className="flex items-center justify-between border-t border-[#E7DEE3] pt-3 text-[16px] font-semibold text-[#292129]">
                <span>Total</span>
                <span className="text-[#FF0080]">
                  ৳{subtotal.toLocaleString()}
                </span>
              </div>

              <div className="mt-1 flex flex-col gap-3">
                <Link
                  href="/checkout"
                  onClick={onClose}
                  tabIndex={open ? 0 : -1}
                  className="flex h-[54px] w-full items-center justify-center rounded-full border border-[#FFE6F2] bg-[#FF0080] text-[16px] font-semibold text-white transition duration-150 hover:bg-[#E00874]"
                >
                  Checkout
                </Link>

                <Link
                  href="/cart"
                  onClick={onClose}
                  tabIndex={open ? 0 : -1}
                  className="flex h-[54px] w-full items-center justify-center rounded-full bg-[#FFE6F2] text-[16px] font-semibold text-[#FF0080] transition duration-150 hover:bg-[#FFD4EA]"
                >
                  View Cart
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
