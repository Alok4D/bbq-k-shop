"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Clock, Copy, Sparkles, Tag, Zap } from "lucide-react";
import ProductCard from "@/app/products/_components/ProductCard";
import { CATALOG_PRODUCTS } from "@/app/products/_components/productsData";

interface VoucherCode {
  code: string;
  discount: string;
  minSpend: string;
  description: string;
}

const VOUCHERS: VoucherCode[] = [
  {
    code: "GLOW50",
    discount: "৳50 OFF",
    minSpend: "Min. order ৳1,000",
    description: "Valid on all cleansers, toners, and sunscreens.",
  },
  {
    code: "WINTER18",
    discount: "18% OFF",
    minSpend: "Winter Mega Sale",
    description: "Extra seasonal markdown on featured serums & body care.",
  },
  {
    code: "BBQNEW100",
    discount: "৳100 OFF",
    minSpend: "Min. order ৳1,800",
    description: "Welcome offer on your first authentic K-beauty order.",
  },
];

type OfferTab = "all" | "mega-sale" | "under-1700" | "combo-picks";

export default function OffersPageView() {
  const [activeTab, setActiveTab] = useState<OfferTab>("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(21 * 3600 + 57 * 60 + 19);
  const [cartNotice, setCartNotice] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const discountedProducts = CATALOG_PRODUCTS.filter((p) => {
    if (activeTab === "mega-sale") return p.hasMegaSaleBadge;
    if (activeTab === "under-1700") return p.price <= 1700;
    if (activeTab === "combo-picks") return p.onSale;
    return p.originalPrice > p.price;
  }).slice(0, 12);

  function handleCopyVoucher(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      {/* Winter Mega Sale Hero */}
      <section className="mb-8 rounded-[22px] bg-gradient-to-r from-[#FF0080] via-[#E52766] to-[#F86B21] p-6 text-white sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[660px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-[12px] font-medium backdrop-blur-xs">
              <Zap className="h-3.5 w-3.5 fill-current" />
              Winter Mega Sale · Limited Time
            </span>
            <h1 className="mt-3 text-[28px] font-semibold leading-tight sm:text-[40px]">
              Flat Deals &amp; Mega Savings Up to 50% Off
            </h1>
            <p className="mt-2 text-[14px] text-white/90 sm:text-[16px]">
              Claim an instant voucher code below or grab marked-down authentic
              Korean skincare before stock sells out.
            </p>
          </div>

          {/* Countdown */}
          <div className="flex flex-col items-start gap-2 rounded-[16px] bg-white/15 px-5 py-4 backdrop-blur-xs lg:items-end">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/90">
              <Clock className="h-3.5 w-3.5" />
              Offer ends in
            </span>
            <div className="flex items-center gap-2 text-[22px] font-bold tracking-wide sm:text-[26px]">
              <span className="rounded-lg bg-white px-2.5 py-1 text-[#FF0080]">
                {hrs}
              </span>
              <span>:</span>
              <span className="rounded-lg bg-white px-2.5 py-1 text-[#FF0080]">
                {mins}
              </span>
              <span>:</span>
              <span className="rounded-lg bg-white px-2.5 py-1 text-[#FF0080]">
                {secs}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Voucher Codes */}
      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[20px] font-semibold text-[#1E1E1E] sm:text-[24px]">
            Active <span className="text-[#FF0080]">Promo Vouchers</span>
          </h2>
          <Link
            href="/checkout"
            className="text-[13.5px] font-medium text-[#FF0080] hover:underline"
          >
            Apply at Checkout →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {VOUCHERS.map((voucher) => {
            const copied = copiedCode === voucher.code;
            return (
              <div
                key={voucher.code}
                className="flex flex-col justify-between rounded-[16px] border border-dashed border-[#FF0080]/45 bg-[#FFF9FC] p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF0080] px-3 py-1 text-[12px] font-semibold text-white">
                      <Tag className="h-3 w-3" />
                      {voucher.discount}
                    </span>
                    <span className="text-[12px] font-medium text-[#52454D]">
                      {voucher.minSpend}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] text-[#333333]">
                    {voucher.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-[10px] border border-[#FF0080]/20 bg-white px-3.5 py-2">
                  <span className="font-mono text-[15px] font-semibold tracking-wider text-[#292129]">
                    {voucher.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyVoucher(voucher.code)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FFE6F2] px-3 py-1 text-[12px] font-medium text-[#FF0080] transition hover:bg-[#FF0080] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Pills + Toast */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "All Deals" },
              { id: "mega-sale", label: "Winter Mega Sale" },
              { id: "under-1700", label: "Under ৳1,700" },
              { id: "combo-picks", label: "Top Markdowns" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition sm:text-[14px] ${
                activeTab === tab.id
                  ? "border-[#FF0080] bg-[#FF0080] text-white"
                  : "border-[#333333]/20 bg-white text-[#333333] hover:border-[#FF0080]/50 hover:text-[#FF0080]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {cartNotice ? (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-4 py-1.5 text-[13px] font-medium text-[#15803D]">
            <Sparkles className="h-4 w-4" />
            <span>{cartNotice} added to cart!</span>
          </div>
        ) : null}
      </div>

      {/* Discounted Products Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {discountedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(p) => {
              setCartNotice(p.title);
              setTimeout(() => setCartNotice(null), 2000);
            }}
          />
        ))}
      </div>
    </div>
  );
}
