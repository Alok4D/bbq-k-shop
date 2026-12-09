"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Minus, Plus, ShieldCheck, Truck, Sparkles } from "lucide-react";
import type { CatalogProduct } from "../../_components/productsData";
import ProductCard from "../../_components/ProductCard";

interface ProductDetailViewProps {
  product: CatalogProduct;
  relatedProducts: CatalogProduct[];
}

type DetailTab = "description" | "ingredients" | "how-to-use";

export default function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>("description");
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="w-full bg-white py-5 sm:py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] font-normal text-[#333333]/70 sm:mb-7 sm:text-[14px]"
        >
          <Link href="/" className="transition-colors hover:text-[#FF0080]">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link
            href="/products"
            className="transition-colors hover:text-[#FF0080]"
          >
            All Products
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="truncate font-medium text-[#333333]">
            {product.title}
          </span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Left: Product Image Gallery */}
          <div
            className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[16px] border border-[#333333]/10 ${product.imageBgClass}`}
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-8 drop-shadow-[0_14px_24px_rgba(0,0,0,0.18)] sm:p-12"
              priority
            />

            {product.hasMegaSaleBadge && (
              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[40px] bg-gradient-to-r from-[#E5274C] to-[#F86B21] px-4 py-1.5 text-[12px] font-normal text-white sm:left-6 sm:top-6 sm:text-[13px]">
                <img
                  src="/images/best-seller/flash-icon.svg"
                  alt=""
                  className="size-4"
                />
                <span>Winter Mega Sale</span>
              </div>
            )}

            <div className="absolute right-4 top-0 h-[58px] w-[49px] sm:right-6">
              <img
                src="/images/best-seller/discount-ribbon.svg"
                alt=""
                className="h-full w-full"
              />
              <div className="absolute inset-x-0 top-[8px] flex flex-col items-center justify-center leading-[1.2] text-white">
                <span className="text-[16px] font-normal">
                  {product.discountLabel}
                </span>
                <span className="text-[14px] font-normal">Off</span>
              </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              {/* Brand & Rating */}
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#FF0080]/10 px-3.5 py-1 text-[14px] font-medium text-[#FF0080]">
                  {product.brand}
                </span>

                <div className="flex items-center gap-1.5 text-[15px] font-normal text-[#333333]/80">
                  <img
                    src="/images/best-seller/star.svg"
                    alt=""
                    className="size-[18px]"
                  />
                  <span>
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-[22px] font-medium leading-[1.35] text-[#333333] sm:text-[30px]">
                {product.title}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-[26px] font-medium text-[#FF0080] sm:text-[32px]">
                  ৳{product.price}
                </span>
                <span className="text-[18px] font-normal text-[#333333]/60 line-through">
                  ৳{product.originalPrice}
                </span>
                <span className="rounded-full bg-[#FF0080]/12 px-2.5 py-0.5 text-[13px] font-medium text-[#FF0080]">
                  Save ৳{product.originalPrice - product.price}
                </span>
              </div>

              {/* Meta Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="rounded-[8px] border border-[#333333]/16 bg-[#F2E5EB]/50 px-3 py-1 text-[13px] font-normal text-[#333333]">
                  Category: {product.category}
                </span>
                <span className="rounded-[8px] border border-[#333333]/16 bg-[#F2E5EB]/50 px-3 py-1 text-[13px] font-normal text-[#333333]">
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
                {product.skinConcerns.map((concern) => (
                  <span
                    key={concern}
                    className="rounded-[8px] border border-[#333333]/16 bg-white px-3 py-1 text-[13px] font-normal text-[#333333]/80"
                  >
                    {concern}
                  </span>
                ))}
              </div>

              {/* Quantity & Actions */}
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex h-[48px] w-fit items-center rounded-[50px] border border-[#333333]/16 bg-white px-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex size-9 items-center justify-center rounded-full text-[#333333] transition-colors hover:bg-[#F2E5EB]"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-10 text-center text-[16px] font-medium text-[#333333]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex size-9 items-center justify-center rounded-full text-[#333333] transition-colors hover:bg-[#F2E5EB]"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>

                <div className="flex flex-1 items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex h-[48px] flex-1 items-center justify-center rounded-[70px] bg-[#FF0080] px-6 text-[16px] font-medium text-white transition-colors hover:bg-[#E00874]"
                  >
                    {addedToCart ? "Added to Bag!" : "Buy Now"}
                  </button>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    aria-label="Add to shopping bag"
                    className="flex size-[48px] shrink-0 items-center justify-center rounded-[70px] border border-[#FF0080]/50 bg-[#FF0080]/12 transition-colors hover:bg-[#FF0080]/20"
                  >
                    <img
                      src="/images/best-seller/bag-icon.svg"
                      alt=""
                      className="size-6"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-1 gap-3 rounded-[16px] bg-[#F2E5EB] p-4 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-[13px] font-normal text-[#333333]">
                <ShieldCheck className="size-5 shrink-0 text-[#FF0080]" />
                <span>100% Authentic K-Beauty</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] font-normal text-[#333333]">
                <Truck className="size-5 shrink-0 text-[#FF0080]" />
                <span>Fast Delivery Across BD</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] font-normal text-[#333333]">
                <Sparkles className="size-5 shrink-0 text-[#FF0080]" />
                <span>Dermatologist Tested</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs */}
        <div className="mt-10 rounded-[16px] border border-[#333333]/16 bg-white p-5 sm:mt-14 sm:p-8">
          <div className="flex flex-wrap gap-3 border-b border-[#333333]/16 pb-4">
            {(
              [
                { id: "description", label: "Description" },
                { id: "ingredients", label: "Key Ingredients" },
                { id: "how-to-use", label: "How to Use" },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-[40px] px-5 py-2 text-[14px] font-medium transition-colors sm:text-[16px] ${
                    active
                      ? "bg-[#FF0080] text-white"
                      : "bg-[#F2E5EB]/60 text-[#333333] hover:bg-[#F2E5EB]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="pt-5 text-[14px] font-normal leading-[1.7] text-[#333333]/80 sm:text-[16px]">
            {activeTab === "description" && (
              <p>
                {product.title} by {product.brand} is formulated with gentle,
                effective Korean skincare actives to nourish, hydrate, and
                support a healthy skin barrier. Ideal for daily routines
                targeting {product.skinConcerns.join(", ").toLowerCase()}.
              </p>
            )}
            {activeTab === "ingredients" && (
              <p>
                Enriched with Niacinamide, Panthenol, Centella Asiatica Extract,
                Hyaluronic Acid, and botanical soothing complexes to calm
                irritation and boost radiance without heaviness.
              </p>
            )}
            {activeTab === "how-to-use" && (
              <p>
                Apply an appropriate amount evenly onto clean skin morning and
                evening. Gently pat until fully absorbed, then follow with
                moisturizer or sunscreen during the day.
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-10 sm:mt-14">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[20px] font-medium text-[#333333] sm:text-[32px]">
                Related <span className="text-[#FF0080]">Products</span>
              </h2>
              <Link
                href="/products"
                className="text-[14px] font-medium text-[#FF0080] hover:underline sm:text-[16px]"
              >
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-[12px] sm:gap-4 lg:grid-cols-4 lg:gap-[20px]">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
