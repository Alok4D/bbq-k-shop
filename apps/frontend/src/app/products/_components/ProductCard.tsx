"use client";

import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { addCartItem } from "@/store/cartSlice";
import type { ProductCardItem } from "@/app/(landing)/_components/ProductGridSection";

interface ProductCardProps {
  product: ProductCardItem;
  onAddToCart?: (product: ProductCardItem) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(
      addCartItem({
        id: product.id,
        title: product.title,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        href: product.href,
      }),
    );
    onAddToCart?.(product);
  };
  return (
    <article className="group flex flex-col rounded-[12px] border border-[#333333]/16 bg-white p-[9px] transition-shadow hover:shadow-md sm:rounded-[16px] sm:p-[13px]">
      {/* Product Image Box */}
      <Link
        href={product.href}
        className={`relative block h-[150px] w-full overflow-hidden rounded-[8px] sm:h-[260px] sm:rounded-[12px] ${product.imageBgClass}`}
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-2.5 drop-shadow-[0_9px_16px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-[1.04] sm:p-4"
        />

        {/* Top-Left Mega Sale Badge */}
        {product.hasMegaSaleBadge && (
          <div className="absolute left-[8px] top-[8px] inline-flex items-center gap-[3px] rounded-[40px] bg-gradient-to-r from-[#E5274C] to-[#F86B21] px-[8px] py-[4px] text-[8px] leading-[1.4] text-white sm:left-[14px] sm:top-[14px] sm:gap-[4px] sm:px-[14px] sm:py-[6px] sm:text-[12px]">
            <img
              src="/images/best-seller/flash-icon.svg"
              alt=""
              className="size-[10px] sm:size-[18px]"
            />
            <span className="whitespace-nowrap">Winter Mega Sale</span>
          </div>
        )}

        {/* Top-Right Discount Ribbon */}
        <div className="absolute right-[8px] top-0 h-[33px] w-[32px] sm:right-[14px] sm:h-[58px] sm:w-[49px]">
          <img
            src="/images/best-seller/discount-ribbon.svg"
            alt=""
            className="h-full w-full"
          />
          <div className="absolute inset-x-0 top-[4px] flex flex-col items-center justify-center leading-[1.15] text-white sm:top-[8px] sm:leading-[1.2]">
            <span className="text-[8px] font-normal sm:text-[16px]">
              {product.discountLabel}
            </span>
            <span className="text-[8px] font-normal sm:text-[14px]">Off</span>
          </div>
        </div>
      </Link>

      {/* Product Details */}
      <div className="mt-[10px] flex flex-1 flex-col justify-between gap-[10px] sm:mt-[14px] sm:gap-[14px]">
        <div className="flex flex-col gap-[6px]">
          {/* Brand & Rating */}
          <div className="flex items-center justify-between gap-1 text-[12px] leading-[1.4] sm:gap-2 sm:text-[16px]">
            <span className="truncate font-normal text-[#FF0080]">
              {product.brand}
            </span>
            <div className="flex shrink-0 items-center gap-[4px] text-[#333333]/80 sm:gap-[6px]">
              <img
                src="/images/best-seller/star.svg"
                alt=""
                className="size-[13px] sm:size-[18px]"
              />
              <span className="whitespace-nowrap">
                {product.rating} ({product.reviewCount})
              </span>
            </div>
          </div>

          {/* Title & Price */}
          <div className="flex flex-col gap-[6px] sm:gap-[10px]">
            <Link href={product.href}>
              <h3 className="line-clamp-2 text-[14px] font-medium leading-[1.35] tracking-normal text-[#333333] transition-colors group-hover:text-[#FF0080] sm:text-[18px] sm:leading-[1.4]">
                {product.title}
              </h3>
            </Link>

            <div className="flex items-center gap-[6px] leading-[1.4] sm:gap-[9px]">
              <span className="text-[16px] font-medium text-[#FF0080] sm:text-[20px]">
                ৳{product.price}
              </span>
              <span className="text-[12px] font-normal text-[#333333]/80 line-through sm:text-[16px]">
                ৳{product.originalPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-[8px] sm:gap-[14px]">
          <Link
            href={product.href}
            className="flex h-[34px] flex-1 items-center justify-center rounded-[70px] bg-[#FF0080] px-2 text-[13px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874] sm:h-[44px] sm:px-4 sm:text-[16px]"
          >
            Buy Now
          </Link>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.title} to cart`}
            className="flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-[70px] border border-[#FF0080]/50 bg-[#FF0080]/12 transition-colors hover:bg-[#FF0080]/20 sm:size-[44px]"
          >
            <img
              src="/images/best-seller/bag-icon.svg"
              alt=""
              className="size-[18px] sm:size-[24px]"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
