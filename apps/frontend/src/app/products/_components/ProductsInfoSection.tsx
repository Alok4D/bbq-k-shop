const BENEFITS = [
  "Authentic products from top global and local brands",
  "Easy navigation and secure online ordering",
  "Affordable prices and regular offers",
  "Fast, reliable delivery across Bangladesh",
  "Excellent customer support",
];

export default function ProductsInfoSection() {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="rounded-[16px] bg-[#F2E5EB] p-[14px] sm:p-[40px]">
          <div className="rounded-[12px] bg-white px-[16px] py-[20px] sm:px-[36px] sm:py-[40px]">
            <div className="flex flex-col gap-[24px] sm:gap-[40px]">
              {/* Discover Section */}
              <div className="flex flex-col gap-[12px] sm:gap-[16px]">
                <h2 className="text-[16px] font-medium leading-[1.4] text-[#FF0080] sm:text-[32px]">
                  Discover the Best Products for You
                </h2>
                <div className="flex flex-col gap-[12px] text-[13px] font-normal leading-[1.5] text-[#333333]/80 sm:gap-[16px] sm:text-[18px] sm:leading-[1.6]">
                  <p>
                    Welcome to BBQ K Shop — your one-stop destination for
                    authentic, high-quality products from trusted brands across
                    the globe. Whether you&apos;re searching for the latest
                    skincare essentials, beauty must-haves, or lifestyle
                    products, we&apos;ve curated a wide collection designed to
                    meet your needs and preferences.
                  </p>
                  <p>
                    Our goal is to make your shopping experience simple,
                    enjoyable, and reliable. You&apos;ll find products by brand
                    and skin concern, making it easy to explore and choose what
                    suits you best. Every item we offer is 100% genuine,
                    carefully sourced, and transparently priced — so you can
                    shop with confidence.
                  </p>
                </div>
              </div>

              {/* Why Shop With Us Section */}
              <div className="flex flex-col gap-[12px] sm:gap-[16px]">
                <h2 className="text-[16px] font-medium leading-[1.4] text-[#FF0080] sm:text-[32px]">
                  Why Shop With BBQ K Shop?
                </h2>

                <ul className="flex flex-col gap-[12px] sm:gap-[16px]">
                  {BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-[8px] text-[14px] font-normal leading-[1.6] text-[#333333]/80 sm:items-center sm:gap-[10px] sm:text-[18px]"
                    >
                      <img
                        src="/images/products/pink-flash.svg"
                        alt=""
                        className="mt-[2px] size-[20px] shrink-0 sm:mt-0 sm:size-[24px]"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <p className="hidden text-[18px] font-normal leading-[1.6] text-[#333333]/80 sm:block">
                  Start browsing today and discover your next favorite product —
                  because glowing skin, confidence, and self-care all start with
                  the right choice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
