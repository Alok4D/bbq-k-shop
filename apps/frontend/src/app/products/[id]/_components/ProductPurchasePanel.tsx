"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addCartItem } from "@/store/cartSlice";
import {
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import type { CatalogProduct } from "../../_components/productsData";

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  size: string;
}

interface ProductPurchasePanelProps {
  product: CatalogProduct;
  variants: ProductVariant[];
}

function formatTime(totalSeconds: number) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hrs)} : ${pad(mins)} : ${pad(secs)}`;
}

export default function ProductPurchasePanel({
  product,
  variants,
}: ProductPurchasePanelProps) {
  const dispatch = useDispatch();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    variants[0]!,
  );
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(21 * 3600 + 57 * 60 + 19);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const savings = Math.max(0, selectedVariant.originalPrice - selectedVariant.price);

  const handleAddToCart = () => {
    dispatch(
      addCartItem({
        id: product.id,
        title: product.title,
        brand: product.brand,
        price: selectedVariant.price,
        originalPrice: selectedVariant.originalPrice,
        image: selectedVariant.image,
        href: product.href,
        variantName: selectedVariant.name,
        quantity,
      }),
    );
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1800);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => { });
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Brand & Rating */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[16px] font-medium text-[#FF0080] sm:text-[18px]">
          {product.brand}
        </span>
        <div className="flex items-center gap-1.5 text-[14px] font-normal text-[#333333]/80 sm:text-[15px]">
          <img
            src="/images/best-seller/star.svg"
            alt=""
            className="size-[17px]"
          />
          <span>
            {product.rating} ({product.reviewCount})
          </span>
        </div>
      </div>

      {/* Product Title */}
      <h1 className="text-[22px] font-medium leading-[1.35] text-[#333333] sm:text-[28px]">
        {product.title}
      </h1>

      {/* Price, In Stock & Mobile Save Badge */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="text-[24px] font-medium leading-none text-[#FF0080] sm:text-[28px]">
          ৳{selectedVariant.price}
        </span>
        <span className="text-[16px] font-normal text-[#333333]/60 line-through sm:text-[18px]">
          ৳{selectedVariant.originalPrice}
        </span>
        <span
          className={`rounded-[6px] border px-2.5 py-1 text-[12px] font-medium leading-none ${product.inStock
              ? "border-[#16A34A]/50 bg-[#16A34A]/8 text-[#16A34A]"
              : "border-red-400 bg-red-50 text-red-600"
            }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </span>
        {savings > 0 && (
          <span className="rounded-[6px] border border-[#16A34A]/30 bg-[#E8F8EE] px-2.5 py-1 text-[12px] font-medium leading-none text-[#16A34A] sm:hidden">
            Save ৳{savings}
          </span>
        )}
      </div>

      {/* Mobile: Slim Single-Line Countdown Info Strip (no button-like pills) */}
      <div className="flex items-center justify-between gap-2 rounded-[8px] border border-[#FF0080]/20 bg-[#FFF5FA] px-3 py-2 sm:hidden">
        <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#FF0080]">
          <Clock className="size-[13.5px] shrink-0" strokeWidth={2} />
          <span>Winter Mega Sale</span>
        </div>
        <div className="flex items-center gap-1 text-[11.5px] font-medium tabular-nums text-[#333333]">
          <span className="text-[#333333]/70">Ends in</span>
          <span className="rounded-[4px] bg-white px-1.5 py-0.5 text-[#FF0080] shadow-2xs ring-1 ring-[#FF0080]/15">
            {formatTime(secondsLeft)}
          </span>
        </div>
      </div>

      {/* Tablet / Desktop: Original Two-Column Savings & Countdown Pills */}
      <div className="hidden sm:grid sm:grid-cols-2 sm:gap-3">
        <div className="rounded-[40px] bg-[#E8F8EE] px-4 py-2.5 text-center text-[13px] font-medium text-[#16A34A]">
          You save ৳{savings}
        </div>
        <div className="rounded-[40px] bg-[#FFE6F2] px-4 py-2.5 text-center text-[13px] font-medium text-[#FF0080]">
          Winter Mega Sale ends in {formatTime(secondsLeft)}
        </div>
      </div>

      {/* Short Description */}
      <p className="text-[14px] font-normal leading-[1.6] text-[#333333]/80">
        {product.title} by {product.brand} is a nourishing Korean beauty
        treatment that deeply hydrates, softens, and revitalizes skin for a
        healthy, radiant glow throughout the day.
      </p>

      {/* Variant Selector */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <div>
            <span className="font-normal text-[#333333]/70">VARIANT: </span>
            <span className="font-medium text-[#333333]">
              {selectedVariant.name}
            </span>
          </div>
          <Link
            href="/products"
            className="font-medium text-[#FF0080] hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-3">
          {variants.map((variant) => {
            const active = variant.id === selectedVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedVariant(variant)}
                className={`flex shrink-0 items-center gap-[7px] rounded-[8px] border bg-white px-[9px] py-[6px] text-left transition-all ${
                  active
                    ? "border-[#FF0080]/70 ring-1 ring-[#FF0080]/30"
                    : "border-[#333333]/16 hover:border-[#FF0080]/50"
                }`}
              >
                <div className="relative flex size-[40px] shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-[#F2E5EB]">
                  <Image
                    src={variant.image}
                    alt={variant.name}
                    width={30}
                    height={33}
                    className="h-[33px] w-[30px] object-contain drop-shadow-[0_9px_16px_rgba(0,0,0,0.25)]"
                  />
                </div>
                <div className="flex min-w-0 flex-col items-start gap-[3px]">
                  <p className="whitespace-nowrap text-[14px] font-normal leading-[1.4] text-[#333333]">
                    {variant.name}
                  </p>
                  <div className="flex items-center gap-[10px]">
                    <span className="whitespace-nowrap text-[14px] font-medium leading-[1.3] text-[#FF0080]">
                      ৳{variant.price}
                    </span>
                    <span className="whitespace-nowrap text-[12px] font-normal leading-[1.3] text-[#333333]/80 line-through decoration-[#5C5C5C]">
                      ৳{variant.originalPrice}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity + Buy Now + Add to Cart */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <div className="inline-flex h-[46px] items-center rounded-[40px] border border-[#333333]/16 bg-white px-2">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex size-8 items-center justify-center rounded-full text-[#333333] transition-colors hover:bg-[#F2E5EB]"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-[15px] font-medium text-[#333333]">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex size-8 items-center justify-center rounded-full text-[#333333] transition-colors hover:bg-[#F2E5EB]"
          >
            <Plus className="size-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="flex h-[46px] min-w-[130px] flex-1 items-center justify-center rounded-[40px] bg-[#FF0080] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#E00874]"
        >
          {addedToCart ? "Added!" : "Buy Now"}
        </button>

        <button
          type="button"
          onClick={handleAddToCart}
          className="flex h-[46px] min-w-[140px] flex-1 items-center justify-center gap-2 rounded-[40px] border border-[#FF0080] bg-[#FF0080]/10 px-5 text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/20"
        >
          <ShoppingBag className="size-4" />
          <span>ADD TO CART</span>
        </button>
      </div>

      {/* Order by Phone or Chat (Desktop Figma 976:2012, Mobile Figma 977:2076) */}
      <div className="flex flex-nowrap items-center justify-between gap-2 sm:justify-start sm:gap-[24px]">
        <span className="whitespace-nowrap text-[14.5px] font-normal leading-[1.4] text-[#333333] min-[370px]:text-[16px]">
          Order by phone or chat:
        </span>

        <div className="flex shrink-0 items-center gap-[12px] sm:gap-[16px]">
          <a
            href="tel:01723914141"
            aria-label="Call 01723-914141"
            className="inline-flex size-[48px] shrink-0 items-center justify-center rounded-[60px] border border-[#19A659] bg-white text-[16px] font-medium leading-[1.4] text-[#19A659] transition-colors hover:bg-[#19A659]/8 sm:h-[48px] sm:w-auto sm:gap-[9px] sm:px-[22px] sm:py-[11px]"
          >
            <span className="flex size-[24px] shrink-0 items-center justify-center">
              <img
                src="/images/products/order-call-mobile.svg"
                alt=""
                width={21}
                height={21}
                className="size-[20.5px] shrink-0 object-contain sm:hidden"
              />
              <img
                src="/images/products/order-call.svg"
                alt=""
                width={21}
                height={21}
                className="hidden size-[20.5px] shrink-0 object-contain sm:block"
              />
            </span>
            <span className="hidden whitespace-nowrap sm:inline">
              01723-914141
            </span>
          </a>

          <a
            href={`https://wa.me/8801723914141?text=${encodeURIComponent(
              `Hello, I want to order: ${product.title} (${selectedVariant.name}) x${quantity}`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order via WhatsApp"
            className="inline-flex size-[48px] shrink-0 items-center justify-center rounded-[60px] border border-[#19A659] bg-white text-[16px] font-medium leading-[1.4] text-[#19A659] transition-colors hover:bg-[#19A659]/8 sm:h-[48px] sm:w-auto sm:gap-[9px] sm:px-[22px] sm:py-[11px]"
          >
            <span className="flex size-[24px] shrink-0 items-center justify-center">
              <img
                src="/images/products/order-whatsapp-mobile.svg"
                alt=""
                width={24}
                height={24}
                className="size-[24px] shrink-0 object-contain sm:hidden"
              />
              <img
                src="/images/products/order-whatsapp.svg"
                alt=""
                width={24}
                height={24}
                className="hidden size-[24px] shrink-0 object-contain sm:block"
              />
            </span>
            <span className="hidden whitespace-nowrap sm:inline">
              WhatsApp
            </span>
          </a>
        </div>
      </div>

      {/* Specs Metadata Strip */}
      <div className="grid grid-cols-3 gap-3 rounded-[12px] bg-[#F5F5F5] px-4 py-3 sm:grid-cols-6">
        <div>
          <p className="text-[11px] font-normal text-[#333333]/60">Brand</p>
          <p className="mt-0.5 truncate text-[13px] font-medium text-[#333333]">
            {product.brand}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-normal text-[#333333]/60">Origin</p>
          <p className="mt-0.5 text-[13px] font-medium text-[#333333]">Korea</p>
        </div>
        <div>
          <p className="text-[11px] font-normal text-[#333333]/60">Code</p>
          <p className="mt-0.5 text-[13px] font-medium text-[#333333]">
            BBQ-{product.id.slice(-4).toUpperCase()}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-normal text-[#333333]/60">Size</p>
          <p className="mt-0.5 text-[13px] font-medium text-[#333333]">
            {selectedVariant.size}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-normal text-[#333333]/60">Category</p>
          <p className="mt-0.5 truncate text-[13px] font-medium text-[#333333]">
            {product.category}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-normal text-[#333333]/60">Status</p>
          <p className="mt-0.5 flex items-center gap-1 text-[13px] font-medium text-[#16A34A]">
            <span className="size-1.5 rounded-full bg-[#16A34A]" />
            <span>{product.inStock ? "In Stock" : "Out"}</span>
          </p>
        </div>
      </div>

      {/* Wishlist & Share (Figma node 200:1476) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1 sm:justify-start sm:gap-[86px]">
        <button
          type="button"
          onClick={() => setWishlisted((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center gap-[8px] text-[14px] font-normal leading-[1.4] text-[#333333] transition-colors hover:text-[#FF0080]"
        >
          <span className="relative flex size-[20px] shrink-0 items-center justify-center">
            {wishlisted ? (
              <Heart className="size-[18px] fill-[#FF0080] text-[#FF0080]" />
            ) : (
              <img
                src="/images/products/wishlist-heart.svg"
                alt=""
                width={17.3242}
                height={16.4986}
                className="block shrink-0"
              />
            )}
          </span>
          <span className="whitespace-nowrap">
            {wishlisted ? "Added to wishlist" : "Add to wishlist"}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-[8px]">
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy product link"
            className="flex size-[30px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] bg-[#FFD6EA]/50 transition-colors hover:bg-[#FFD6EA]"
          >
            {copiedLink ? (
              <Check className="size-[15px] text-[#16A34A]" />
            ) : (
              <img
                src="/images/products/share-link.svg"
                alt=""
                width={16}
                height={16}
                className="block size-[16px] shrink-0"
              />
            )}
          </button>
          <a
            href={`https://wa.me/8801723914141?text=${encodeURIComponent(
              `Check out ${product.title} at BBQ K Shop!`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-[4px] bg-[#FFD6EA]/50 transition-colors hover:bg-[#FFD6EA]"
          >
            <img
              src="/images/products/share-whatsapp.svg"
              alt=""
              width={16}
              height={16}
              className="block size-[16px] shrink-0"
            />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-[4px] bg-[#FFD6EA]/50 transition-colors hover:bg-[#FFD6EA]"
          >
            <span className="inline-flex size-[16px] -scale-y-100 items-center justify-center">
              <img
                src="/images/products/share-facebook.svg"
                alt=""
                width={16}
                height={16}
                className="block size-[16px] shrink-0"
              />
            </span>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Instagram"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-[4px] bg-[#FFD6EA]/50 transition-colors hover:bg-[#FFD6EA]"
          >
            <img
              src="/images/products/share-instagram.svg"
              alt=""
              width={16}
              height={16}
              className="block size-[16px] shrink-0"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
