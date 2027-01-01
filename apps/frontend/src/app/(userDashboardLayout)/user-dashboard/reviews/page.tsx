"use client";

import { useState } from "react";
import { Star, Trash2 } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";
import UserStatusBadge from "../../_components/UserStatusBadge";

interface UserReviewRow {
  id: string;
  productName: string;
  date: string;
  rating: number;
  comment: string;
  status: "Published" | "Pending";
}

const INITIAL_REVIEWS: UserReviewRow[] = [
  {
    id: "rev-1",
    productName: "COSRX Salicylic Acid Daily Gentle Cleanser 150ml",
    date: "26 Dec 2026",
    rating: 5,
    comment:
      "Super gentle on acne-prone skin and leaves my face clean without feeling tight. 100% authentic packaging!",
    status: "Published",
  },
  {
    id: "rev-2",
    productName: "Kundal Honey & Macadamia Pure Body Lotion",
    date: "18 Dec 2026",
    rating: 4,
    comment:
      "Lovely cherry blossom scent and absorbs quickly. Great hydration for winter.",
    status: "Published",
  },
];

export default function UserReviewsPage() {
  const [reviews, setReviews] = useState<UserReviewRow[]>(INITIAL_REVIEWS);

  const handleDelete = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="My Reviews"
        subtitle="Manage product reviews and ratings you have shared."
      />

      {reviews.length === 0 ? (
        <div className="w-full rounded-[12px] border border-[#E7DEE3] bg-white p-[32px] text-center text-[14px] text-[#6B616B]">
          You have not submitted any product reviews yet.
        </div>
      ) : (
        <div className="flex w-full flex-col gap-[16px]">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex w-full flex-col gap-3 rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-semibold text-[#292129]">
                    {review.productName}
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[#9E8C99]">
                    Reviewed on {review.date}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <UserStatusBadge
                    label={review.status}
                    tone={review.status === "Published" ? "green" : "amber"}
                  />
                  <button
                    type="button"
                    onClick={() => handleDelete(review.id)}
                    aria-label="Delete review"
                    className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] text-[#6B616B] hover:border-[#DC2626] hover:text-[#DC2626]"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`size-4 ${
                      idx < review.rating
                        ? "fill-[#F59E0B] text-[#F59E0B]"
                        : "text-[#E7DEE3]"
                    }`}
                  />
                ))}
              </div>

              <p className="text-[13.5px] leading-relaxed text-[#6B616B]">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
