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

export default function LovedByCustomers() {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="rounded-[16px] bg-[#F2E5EB] px-4 py-8 sm:px-[34px] sm:py-[48px]">
          {/* Header Row */}
          <div className="mb-6 flex items-center justify-between gap-4 sm:mb-[24px]">
            <h2 className="text-[26px] font-medium leading-normal tracking-normal text-[#333333] sm:text-[32px] lg:text-[40px]">
              <span>Loved by Our </span>
              <span className="text-[#FF0080]">Customers</span>
            </h2>

            <Link
              href="/reviews"
              className="inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-4 py-2 text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
            >
              <span>View all</span>
              <span className="inline-flex size-[20px] items-center justify-center sm:size-[24px]">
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

          {/* 4 Review Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[20px]">
            {DEFAULT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between gap-[17px] rounded-[16px] bg-white px-[18px] pb-[20px] pt-[22px]"
              >
                <div className="flex flex-col gap-[16px]">
                  {/* Person Row */}
                  <div className="flex items-center gap-[10px]">
                    <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] text-[13px] font-semibold text-white">
                      {review.initials}
                    </div>
                    <div className="flex flex-col gap-[2px] leading-normal">
                      <p className="text-[16px] font-medium text-[#292129]">
                        {review.name}
                      </p>
                      <p className="text-[13px] font-normal text-[#7A7278]">
                        {review.location}
                      </p>
                    </div>
                  </div>

                  {/* 5 Pink Stars */}
                  <div
                    className="flex items-center gap-[4px]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <img
                        key={index}
                        src="/images/customers/star-pink.svg"
                        alt=""
                        width={16}
                        height={15}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-[14px] font-normal leading-[1.6] text-[#333333]/85">
                    {review.quote}
                  </p>
                </div>

                {/* Product Pill */}
                <Link
                  href={review.productHref}
                  className="flex items-center gap-[10px] rounded-[10px] bg-[#FF0080]/10 p-[8px] transition-colors hover:bg-[#FF0080]/15"
                >
                  <div className="relative size-[32px] shrink-0 overflow-hidden rounded-[6px] bg-white">
                    <Image
                      src="/images/customers/product-thumb.png"
                      alt={review.productName}
                      fill
                      sizes="32px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <span className="truncate text-[13px] font-normal text-[#333333]/80">
                    {review.productName}
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
