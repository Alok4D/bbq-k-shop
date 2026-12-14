import Link from "next/link";
import { MessageSquarePlus, ShieldCheck } from "lucide-react";
import { RATING_BREAKDOWN } from "./reviewsData";

interface ReviewsHeroSummaryProps {
  totalReviews: number;
  averageRating: number;
  onWriteReviewClick: () => void;
}

export function ReviewsHeroSummary({
  totalReviews,
  averageRating,
  onWriteReviewClick,
}: ReviewsHeroSummaryProps) {
  return (
    <section className="mb-8 rounded-[20px] bg-[#F2E5EB] p-5 sm:rounded-[24px] sm:p-8 lg:p-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-2 text-[13px] text-[#666666]"
      >
        <Link href="/" className="hover:text-[#FF0080]">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-[#FF0080]">Customer Reviews</span>
      </nav>

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Title & Rating Score */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[12px] font-medium text-[#FF0080]">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% Verified Buyers Across Bangladesh
          </span>

          <h1 className="mt-3 text-[26px] font-medium leading-[1.2] text-[#333333] sm:text-[36px] lg:text-[42px]">
            <span>Loved by </span>
            <span className="text-[#FF0080]">Our Customers</span>
          </h1>

          <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-[#52454D] sm:text-[16px]">
            Real skincare transformations, texture notes, and delivery feedback
            from shoppers using authentic K-beauty from BBQ K Shop.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onWriteReviewClick}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF0080] px-6 py-3 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
            >
              <MessageSquarePlus className="h-4 w-4" />
              <span>Write a Review</span>
            </button>

            <Link
              href="/products"
              className="inline-flex items-center rounded-full border border-[#FF0080]/40 bg-white px-5 py-3 text-[14px] font-medium text-[#FF0080] transition hover:bg-[#FFF5FA]"
            >
              Browse Products →
            </Link>
          </div>
        </div>

        {/* Right Rating Overview Card */}
        <div className="rounded-[16px] bg-white p-5 shadow-xs lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#333333]/10 pb-4">
            <div>
              <p className="text-[36px] font-semibold leading-none text-[#292129]">
                {averageRating.toFixed(1)}
                <span className="text-[18px] font-normal text-[#7A7278]">
                  {" "}
                  / 5.0
                </span>
              </p>
              <div className="mt-2 flex items-center gap-1" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <img
                    key={i}
                    src="/images/customers/star-pink.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                ))}
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-[16px] font-semibold text-[#FF0080]">
                {totalReviews + 2400}+ Reviews
              </p>
              <p className="text-[12.5px] text-[#6B616B]">
                98% would recommend
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            {RATING_BREAKDOWN.map((row) => (
              <div
                key={row.stars}
                className="flex items-center gap-2.5 text-[12.5px] text-[#52454D]"
              >
                <span className="w-8 shrink-0 font-medium">{row.stars} ★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F2E5EB]">
                  <div
                    className="h-full rounded-full bg-[#FF0080]"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-9 shrink-0 text-right text-[#7A7278]">
                  {row.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
