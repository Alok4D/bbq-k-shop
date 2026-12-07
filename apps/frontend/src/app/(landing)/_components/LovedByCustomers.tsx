import Link from "next/link";
import Image from "next/image";

interface CustomerReview {
  id: string;
  initials: string;
  name: string;
  location: string;
  quote: string;
  productName: string;
  productHref: string;
}

const DEFAULT_REVIEWS: CustomerReview[] = [
  {
    id: "review-1",
    initials: "NJ",
    name: "Nusrat Jahan",
    location: "Verified Buyer · Dhaka",
    quote:
      "“The COSRX cleanser I ordered is 100% authentic. My skin feels softer and clearer in just two weeks!”",
    productName: "MARY & MAY Tranexamic A...",
    productHref: "/products/mary-may-tranexamic",
  },
  {
    id: "review-2",
    initials: "NJ",
    name: "Nusrat Jahan",
    location: "Verified Buyer · Dhaka",
    quote:
      "“The COSRX cleanser I ordered is 100% authentic. My skin feels softer and clearer in just two weeks!”",
    productName: "MARY & MAY Tranexamic A...",
    productHref: "/products/mary-may-tranexamic",
  },
  {
    id: "review-3",
    initials: "NJ",
    name: "Nusrat Jahan",
    location: "Verified Buyer · Dhaka",
    quote:
      "“The COSRX cleanser I ordered is 100% authentic. My skin feels softer and clearer in just two weeks!”",
    productName: "MARY & MAY Tranexamic A...",
    productHref: "/products/mary-may-tranexamic",
  },
  {
    id: "review-4",
    initials: "NJ",
    name: "Nusrat Jahan",
    location: "Verified Buyer · Dhaka",
    quote:
      "“The COSRX cleanser I ordered is 100% authentic. My skin feels softer and clearer in just two weeks!”",
    productName: "MARY & MAY Tranexamic A...",
    productHref: "/products/mary-may-tranexamic",
  },
];

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <article className="flex h-full flex-col justify-between gap-[12px] rounded-[16px] bg-white p-[18px] lg:gap-[17px] lg:pb-[20px] lg:pt-[22px]">
      <div className="flex flex-col gap-[12px] lg:gap-[16px]">
        {/* Person Row */}
        <div className="flex items-center gap-[10px]">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] text-[13px] font-semibold text-white">
            {review.initials}
          </div>
          <div className="flex flex-col gap-[2px] leading-normal">
            <p className="text-[15px] font-semibold text-[#292129] lg:text-[16px] lg:font-medium">
              {review.name}
            </p>
            <p className="text-[12.5px] font-normal text-[#6B616B] lg:text-[13px] lg:text-[#7A7278]">
              {review.location}
            </p>
          </div>
        </div>

        {/* 5 Pink Stars */}
        <div
          className="flex items-center gap-[3px] lg:gap-[4px]"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <img
              key={index}
              src="/images/customers/star-pink.svg"
              alt=""
              width={15}
              height={15}
            />
          ))}
        </div>

        {/* Quote */}
        <p className="text-[13.5px] font-normal leading-[1.5] text-[#333333] lg:text-[14px] lg:leading-[1.6] lg:text-[#333333]/85">
          {review.quote}
        </p>
      </div>

      {/* Product Pill */}
      <Link
        href={review.productHref}
        className="flex items-center gap-[10px] rounded-[8px] bg-[#FF0080]/10 p-[6px] transition-colors hover:bg-[#FF0080]/15 lg:rounded-[10px] lg:p-[8px]"
      >
        <div className="relative size-[34px] shrink-0 overflow-hidden rounded-[6px] bg-white lg:size-[32px]">
          <Image
            src="/images/customers/product-thumb.png"
            alt={review.productName}
            fill
            sizes="34px"
            className="object-contain p-0.5"
          />
        </div>
        <span className="truncate text-[13px] font-medium text-[#333333] lg:font-normal lg:text-[#333333]/80">
          {review.productName}
        </span>
      </Link>
    </article>
  );
}

export default function LovedByCustomers() {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex flex-col items-center gap-[20px] rounded-[16px] bg-[#F2E5EB] p-[20px] lg:block lg:px-[34px] lg:py-[48px]">
          {/* Header Row */}
          <div className="flex w-full items-center justify-center lg:mb-[24px] lg:justify-between lg:gap-4">
            <h2 className="text-center text-[20px] font-medium leading-[1.3] tracking-normal text-[#333333] sm:text-[32px] lg:text-left lg:text-[40px] lg:leading-normal">
              <span>Loved by </span>
              <span className="text-[#FF0080]">Our Customers</span>
            </h2>

            <Link
              href="/reviews"
              className="hidden shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[24px] py-[12px] text-[16px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 lg:inline-flex"
            >
              <span>View all</span>
              <span className="inline-flex size-[24px] items-center justify-center">
                <img
                  src="/images/best-seller/arrow-right.svg"
                  alt=""
                  width={14}
                  height={17}
                  className="-rotate-90"
                />
              </span>
            </Link>
          </div>

          {/* Mobile/Tablet Marquee + Horizontal Slide */}
          <div className="w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
            <div className="animate-marquee-slide flex w-max gap-[12px]">
              {[...DEFAULT_REVIEWS, ...DEFAULT_REVIEWS].map((review, idx) => (
                <div key={`${review.id}-${idx}`} className="w-[280px] shrink-0">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Bottom View All Button */}
          <Link
            href="/reviews"
            className="inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 lg:hidden"
          >
            <span>View all</span>
            <span className="inline-flex size-[18px] items-center justify-center">
              <img
                src="/images/best-seller/arrow-right.svg"
                alt=""
                width={14}
                height={17}
                className="-rotate-90"
              />
            </span>
          </Link>

          {/* Desktop 4-Column Grid */}
          <div className="hidden lg:grid lg:grid-cols-4 lg:gap-[20px]">
            {DEFAULT_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
