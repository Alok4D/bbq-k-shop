"use client";

import Link from "next/link";
import Image from "next/image";
import { ThumbsUp } from "lucide-react";
import type { CustomerReviewEntry } from "./reviewsData";

interface CustomerReviewCardProps {
  review: CustomerReviewEntry;
  hasVoted: boolean;
  onToggleHelpful: (id: string) => void;
}

export function CustomerReviewCard({
  review,
  hasVoted,
  onToggleHelpful,
}: CustomerReviewCardProps) {
  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-[16px] bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex flex-col gap-3.5">
        {/* Buyer Info */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] text-[13px] font-semibold text-white">
              {review.initials}
            </div>
            <div className="leading-snug">
              <p className="text-[15px] font-semibold text-[#292129] sm:text-[16px]">
                {review.name}
              </p>
              <p className="text-[12px] text-[#7A7278] sm:text-[13px]">
                {review.location}
              </p>
            </div>
          </div>

          <span className="shrink-0 text-[11.5px] text-[#8A8A8A]">
            {review.dateLabel}
          </span>
        </div>

        {/* Stars + Skin Type Tag */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="flex items-center gap-[3px]"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <img
                key={index}
                src="/images/customers/star-pink.svg"
                alt=""
                width={15}
                height={15}
                className={index < review.rating ? "opacity-100" : "opacity-25"}
              />
            ))}
          </div>

          <span className="rounded-full bg-[#FFF5FA] px-2.5 py-0.5 text-[11px] font-medium text-[#FF0080] border border-[#FF0080]/15">
            {review.skinType}
          </span>
        </div>

        {/* Quote */}
        <p className="text-[13.5px] leading-[1.58] text-[#333333]/85 sm:text-[14px]">
          {review.quote}
        </p>
      </div>

      {/* Product Pill & Helpful */}
      <div className="flex flex-col gap-2.5 pt-1">
        <Link
          href={review.productHref}
          className="flex items-center gap-2.5 rounded-[10px] bg-[#FF0080]/10 p-2 transition-colors hover:bg-[#FF0080]/15"
        >
          <div className="relative size-[34px] shrink-0 overflow-hidden rounded-[6px] bg-white">
            <Image
              src={review.productImage}
              alt={review.productName}
              fill
              sizes="34px"
              className="object-contain p-0.5"
            />
          </div>
          <span className="truncate text-[13px] font-medium text-[#333333]/90">
            {review.productName}
          </span>
        </Link>

        <div className="flex items-center justify-between text-[12px] text-[#6B616B]">
          <span>{review.category}</span>
          <button
            type="button"
            onClick={() => onToggleHelpful(review.id)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 transition ${
              hasVoted
                ? "bg-[#FFE6F2] font-medium text-[#FF0080]"
                : "hover:bg-[#F5F5F5] text-[#6B616B]"
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>
              Helpful ({review.helpfulCount + (hasVoted ? 1 : 0)})
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
