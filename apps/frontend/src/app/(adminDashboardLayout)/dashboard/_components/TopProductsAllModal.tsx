"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { TopProductItem } from "./dashboardData";

interface TopProductsAllModalProps {
  open: boolean;
  onClose: () => void;
  products: TopProductItem[];
}

export default function TopProductsAllModal({
  open,
  onClose,
  products,
}: TopProductsAllModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const rankedProducts = useMemo(() => {
    const sorted = [...products]
      .sort((a, b) => b.soldCount - a.soldCount)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return sorted;
    return sorted.filter((item) => item.name.toLowerCase().includes(trimmed));
  }, [products, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292129]/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="top-products-modal-title"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-[640px] flex-col overflow-hidden rounded-[16px] border border-[#E7DEE3] bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#F1E8ED] px-5 py-4">
          <div className="min-w-0">
            <h3
              id="top-products-modal-title"
              className="text-[17px] font-semibold text-[#292129]"
            >
              Top selling products
            </h3>
            <p className="mt-0.5 text-[12px] text-[#6B616B]">
              Ranked from highest to lowest sold · {products.length} products
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6B616B] transition-colors hover:bg-[#FAF4F7] hover:text-[#292129]"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Search */}
        <div className="border-b border-[#F1E8ED] px-5 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              className="h-[38px] w-full rounded-[10px] border border-[#E7DEE3] bg-[#FDFBFC] pl-9 pr-3 text-[13px] text-[#292129] outline-none transition-colors placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:bg-white"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {rankedProducts.length === 0 ? (
            <p className="py-10 text-center text-[13px] text-[#6B616B]">
              No products matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="divide-y divide-[#F6EFF3]">
              {rankedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
                      product.rank === 1
                        ? "bg-[#FF0080] text-white"
                        : product.rank <= 3
                          ? "bg-[#FDEFF6] text-[#FF0080]"
                          : "bg-[#F5F1F3] text-[#6B616B]"
                    }`}
                  >
                    {product.rank}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    width={40}
                    height={40}
                    className="size-[40px] shrink-0 rounded-[8px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-[#292129]">
                      {product.name}
                    </p>
                    <p className="text-[12px] text-[#9E8C99]">{product.sold}</p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap text-[14px] font-semibold text-[#292129]">
                    {product.revenue}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#F1E8ED] bg-[#FDFBFC] px-5 py-3">
          <p className="text-[12px] text-[#6B616B]">
            Showing {rankedProducts.length} of {products.length} products
          </p>
          <Link
            href="/dashboard/reports/products"
            onClick={onClose}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#FF0080] hover:underline"
          >
            Open full product report
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
