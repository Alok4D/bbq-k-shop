"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { CartProductItem } from "@/store/cartSlice";

interface FloatingCartDrawerProps {
  open: boolean;
  items: CartProductItem[];
  totalItems: number;
  subtotal: number;
  onClose: () => void;
  onUpdateQty: (id: string, variantName: string | undefined, delta: number) => void;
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
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#290D1A]/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Drawer Panel */}
      <aside
        className={`relative z-10 flex h-full w-full max-w-[400px] transform-gpu flex-col bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7DEE3] bg-[#FFF5FA] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#FF0080] text-white">
              <ShoppingBag className="size-4" />
            </span>
            <div>
              <h2 className="text-[17px] font-semibold text-[#292129]">
                Your Shopping Bag
              </h2>
              <p className="text-[12px] text-[#6B616B]">
                {totalItems} {totalItems === 1 ? "item" : "items"} selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#E7DEE3] bg-white text-[#52454D] transition hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-[#FDEFF6] text-[#FF0080]">
                <ShoppingBag className="size-7" />
              </div>
              <h3 className="text-[18px] font-semibold text-[#292129]">
                Your bag is currently empty
              </h3>
              <p className="mt-1.5 max-w-[260px] text-[13.5px] leading-relaxed text-[#6B616B]">
                Add your favourite authentic Korean cleansers, serums, or combo
                sets to see them here.
              </p>
              <Link
                href="/products"
                onClick={onClose}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF0080] px-6 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
              >
                <span>Start Shopping</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-3.5">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.variantName ?? "default"}`}
                  className="flex gap-3 rounded-[14px] border border-[#E7DEE3] bg-white p-3"
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="relative size-[74px] shrink-0 overflow-hidden rounded-[10px] bg-[#F2E5EB]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="74px"
                      className="object-contain p-1.5"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="line-clamp-2 text-[13.5px] font-medium leading-snug text-[#292129] hover:text-[#FF0080]"
                        >
                          {item.title}
                        </Link>
                        {item.variantName ? (
                          <p className="mt-0.5 text-[11.5px] text-[#7A7278]">
                            {item.variantName}
                          </p>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id, item.variantName)}
                        aria-label={`Remove ${item.title}`}
                        className="shrink-0 cursor-pointer text-[#8A8A8A] transition hover:text-[#F04438]"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[14.5px] font-semibold text-[#FF0080]">
                        ৳{(item.price * item.quantity).toLocaleString()}
                      </span>

                      <div className="inline-flex items-center gap-1 rounded-full border border-[#E7DEE3] bg-[#FFF9FC] px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.id, item.variantName, -1)
                          }
                          aria-label="Decrease quantity"
                          className="flex size-6 cursor-pointer items-center justify-center rounded-full text-[#333333] hover:bg-[#FFE6F2]"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-6 text-center text-[12.5px] font-semibold text-[#292129]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.id, item.variantName, 1)
                          }
                          aria-label="Increase quantity"
                          className="flex size-6 cursor-pointer items-center justify-center rounded-full text-[#333333] hover:bg-[#FFE6F2]"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[#E7DEE3] bg-[#FFF9FC] p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[14px] text-[#52454D]">Subtotal</span>
            <span className="text-[20px] font-bold text-[#FF0080]">
              ৳{subtotal.toLocaleString()}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <Link
              href="/checkout"
              onClick={onClose}
              className="flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF0080] text-[15px] font-medium text-white transition hover:bg-[#e50073]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/cart"
              onClick={onClose}
              className="flex h-[42px] w-full items-center justify-center rounded-full border border-[#FF0080]/40 bg-white text-[13.5px] font-medium text-[#FF0080] transition hover:bg-[#FFE6F2]"
            >
              View Full Bag
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
