"use client";

import { useMemo, useState } from "react";
import {
  INITIAL_CUSTOMER_REVIEWS,
  type CustomerReviewEntry,
} from "./reviewsData";
import { ReviewsHeroSummary } from "./ReviewsHeroSummary";
import { CustomerReviewCard } from "./CustomerReviewCard";
import { WriteReviewForm } from "./WriteReviewForm";

const CATEGORY_FILTERS = [
  "All",
  "Cleanser",
  "Toner",
  "Serum",
  "Moisturizer",
  "Sunscreen",
] as const;

type SortOrder = "helpful" | "newest" | "highest";

export default function ReviewsPageView() {
  const [reviews, setReviews] = useState<CustomerReviewEntry[]>(
    INITIAL_CUSTOMER_REVIEWS,
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("helpful");
  const [votedIds, setVotedIds] = useState<string[]>([]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 4.9;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const visibleReviews = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? reviews
        : reviews.filter((r) => r.category === selectedCategory);

    if (sortOrder === "highest") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    if (sortOrder === "helpful") {
      return [...filtered].sort((a, b) => b.helpfulCount - a.helpfulCount);
    }
    return filtered;
  }, [reviews, selectedCategory, sortOrder]);

  function handleToggleHelpful(id: string) {
    setVotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function scrollToWriteForm() {
    if (typeof document !== "undefined") {
      const el = document.getElementById("write-review");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      <ReviewsHeroSummary
        totalReviews={reviews.length}
        averageRating={averageRating}
        onWriteReviewClick={scrollToWriteForm}
      />

      {/* Filter & Sort Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_FILTERS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-[13px] font-medium transition sm:text-[14px] ${
                  active
                    ? "border-[#FF0080] bg-[#FF0080] text-white"
                    : "border-[#333333]/20 bg-white text-[#333333] hover:border-[#FF0080]/50 hover:text-[#FF0080]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          aria-label="Sort customer reviews"
          className="cursor-pointer rounded-full border border-[#333333]/20 bg-white px-4 py-2 text-[13px] text-[#1E1E1E] outline-none focus:border-[#FF0080] sm:text-[13.5px]"
        >
          <option value="helpful">Most Helpful</option>
          <option value="newest">Newest First</option>
          <option value="highest">Highest Rated</option>
        </select>
      </div>

      {/* Signature #F2E5EB Reviews Grid Container */}
      <div className="rounded-[18px] bg-[#F2E5EB] p-4 sm:rounded-[24px] sm:p-7">
        {visibleReviews.length === 0 ? (
          <div className="rounded-[16px] bg-white px-6 py-10 text-center">
            <p className="text-[16px] font-medium text-[#292129]">
              No reviews found in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="mt-3 cursor-pointer rounded-full bg-[#FF0080] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#e50073]"
            >
              Show All Reviews
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {visibleReviews.map((review) => (
              <CustomerReviewCard
                key={review.id}
                review={review}
                hasVoted={votedIds.includes(review.id)}
                onToggleHelpful={handleToggleHelpful}
              />
            ))}
          </div>
        )}
      </div>

      {/* Interactive Review Form */}
      <WriteReviewForm
        onAddReview={(entry) => setReviews((prev) => [entry, ...prev])}
      />
    </div>
  );
}
