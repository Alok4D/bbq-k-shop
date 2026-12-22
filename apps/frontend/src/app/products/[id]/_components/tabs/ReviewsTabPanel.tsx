"use client";

import { useState } from "react";
import { PRODUCT_REVIEWS, RATING_BREAKDOWN } from "./productTabData";

export default function ReviewsTabPanel() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll
    ? PRODUCT_REVIEWS
    : PRODUCT_REVIEWS.slice(0, 4);

  return (
    <div className="flex flex-col gap-[24px]">
      <h3 className="text-[18px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
        Customer Reviews
      </h3>

      {/* Rating Summary + Distribution Bars (Figma 203:1168) */}
      <div className="flex flex-col items-start justify-center gap-6 lg:flex-row lg:items-start lg:gap-[120px] xl:gap-[160px]">
        <div className="flex shrink-0 items-center gap-[24px] sm:gap-[37px]">
          <span className="text-[36px] font-semibold leading-[1.2] text-[#333333] sm:text-[40px]">
            4.8
          </span>
          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[6px]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <img
                  key={idx}
                  src="/images/products/review-star.svg"
                  alt=""
                  width={20}
                  height={19}
                  className="h-[19px] w-[20px] shrink-0"
                />
              ))}
            </div>
            <p className="text-[14px] font-normal leading-[1.4] text-[#333333]/80 sm:text-[16px]">
              Based on 214 reviews
            </p>
          </div>
        </div>

        <div className="flex w-full max-w-[511px] flex-col gap-[12px]">
          {RATING_BREAKDOWN.map((row) => (
            <div key={row.stars} className="flex items-center gap-[13px]">
              <div className="flex w-[32px] shrink-0 items-center gap-[6px]">
                <span className="text-[14px] font-normal leading-[1.3] text-[#333333]/80 sm:text-[16px]">
                  {row.stars}
                </span>
                <img
                  src="/images/products/review-star.svg"
                  alt=""
                  width={15}
                  height={14}
                  className="h-[14.5px] w-[15.2px] shrink-0"
                />
              </div>

              <div className="h-[10px] flex-1 overflow-hidden rounded-[30px] bg-[#FF0080]/16">
                {row.percent > 0 && (
                  <div
                    style={{ width: `${row.percent}%` }}
                    className="h-full rounded-[40px] bg-[#FF0080]"
                  />
                )}
              </div>

              <span className="w-[38px] shrink-0 text-right text-[14px] font-normal leading-[1.3] text-[#333333]/80 sm:text-[16px]">
                {row.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Cards (Figma 203:1271) */}
      <div className="flex flex-col gap-[16px]">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="rounded-[8px] border border-[#333333]/16 bg-white p-4 sm:p-[19px]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-[10px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[40px] bg-[#FF0080] text-[16px] font-medium leading-none text-white">
                  {review.initial}
                </span>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[15px] font-medium leading-[1.4] text-[#333333] sm:text-[16px]">
                    {review.author}
                  </span>
                  <div className="flex items-center gap-[4px]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <img
                        key={idx}
                        src="/images/products/review-star.svg"
                        alt=""
                        width={15}
                        height={14}
                        className="h-[14.5px] w-[15.2px] shrink-0"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <span className="shrink-0 text-[13px] font-normal leading-[1.3] text-[#333333]/80 sm:text-[16px]">
                {review.date}
              </span>
            </div>

            <div className="mt-[16px] flex flex-col gap-[8px] sm:mt-[20px] sm:gap-[10px]">
              <h4 className="text-[15px] font-medium leading-[1.4] text-black sm:text-[16px]">
                {review.title}
              </h4>
              <p className="text-[13.5px] font-normal leading-[1.4] text-[#333333]/80 sm:text-[14px]">
                {review.comment}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Load More Reviews Button (Figma 203:1305) */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-[50px] border border-[#FF0080] bg-white px-[20px] py-[11px] text-[15px] font-medium leading-[1.4] text-[#FF0080] transition-colors hover:bg-[#FFE6F2] sm:text-[16px]"
        >
          {showAll ? "Show Less Reviews" : "Load More Reviews"}
        </button>
      </div>
    </div>
  );
}
