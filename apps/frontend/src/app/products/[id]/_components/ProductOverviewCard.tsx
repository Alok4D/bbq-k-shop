import type { CatalogProduct } from "../../_components/productsData";

interface ProductOverviewCardProps {
  product: CatalogProduct;
  sizeLabel?: string;
}

const GUARANTEE_POINTS = [
  "100% Authentic Korean Product — imported from KOREA",
  "Delivered in 1–5 business days across Bangladesh",
  "Cash on Delivery • bKash • Nagad • Card",
  "Returns for damaged, defective or wrong items — report within 7 working days",
  "Delivery charge shown at checkout • 1–3 days in Dhaka, 2-5 days outside",
] as const;

export default function ProductOverviewCard({
  product,
  sizeLabel = "Standard 200ml",
}: ProductOverviewCardProps) {
  const primaryConcern = product.skinConcerns[0] ?? "Hydration";
  const skuCode = `GMK-${product.id.slice(-4).toUpperCase()}`;

  const specs = [
    { label: "Brand", value: product.brand, desktopOnly: false, isStatus: false },
    { label: "Category", value: product.category, desktopOnly: true, isStatus: false },
    { label: "Origin", value: "Korea", desktopOnly: false, isStatus: false },
    { label: "Size / Volume", value: sizeLabel, desktopOnly: false, isStatus: false },
    { label: "SKU", value: skuCode, desktopOnly: false, isStatus: false },
    {
      label: "Price in Bangladesh",
      value: `BDT ${product.price}`,
      desktopOnly: true,
      isStatus: false,
    },
    {
      label: "Availability",
      value: product.inStock ? "In Stock" : "Out of Stock",
      desktopOnly: false,
      isStatus: true,
    },
  ];

  return (
    <section className="mt-10 sm:mt-14">
      <div className="rounded-[16px] bg-[#F2E5EB] p-[14px] sm:p-[40px]">
        <div className="rounded-[8px] bg-white p-[16px] sm:rounded-[12px] sm:px-[36px] sm:py-[40px]">
          <div className="flex flex-col gap-[20px] sm:gap-[24px]">
            {/* Top Heading & Intro */}
            <div className="flex flex-col gap-[12px] sm:gap-[16px]">
              <h2 className="text-[16px] font-medium leading-[1.4] text-[#333333] sm:text-[32px]">
                What is {product.title}?
              </h2>
              <p className="text-[13px] font-normal leading-[1.5] text-[#333333]/80 sm:text-[18px] sm:leading-[1.6]">
                {product.title} is a {product.category.toLowerCase()} by{" "}
                {product.brand}, a KOREA beauty brand. It is formulated for all
                skin types. It addresses {primaryConcern.toLowerCase()}.
                Available at BBQ K Shop — Bangladesh&apos;s authentic Korean
                skincare store — at ৳{product.price} BDT, with delivery across
                all districts of Bangladesh.
              </p>
            </div>

            {/* Specifications, Best For / Guarantee, FAQ & Brand Story */}
            <div className="flex flex-col gap-[20px] sm:gap-[40px]">
              {/* Two-Column Specifications & Guarantee */}
              <div className="flex flex-col gap-[20px] lg:flex-row lg:items-start lg:gap-[101px]">
                {/* Left: Product Specifications */}
                <div className="flex w-full flex-col gap-[12px] sm:gap-[16px] lg:w-[420px] lg:shrink-0">
                  <h3 className="text-[16px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
                    Product Specifications
                  </h3>

                  <div className="flex flex-col gap-[10px] sm:gap-[12px]">
                    {specs.map((row, index) => {
                      const isLast = index === specs.length - 1;
                      return (
                        <div
                          key={row.label}
                          className={
                            row.desktopOnly
                              ? "hidden sm:flex sm:flex-col sm:gap-[12px]"
                              : "flex flex-col gap-[10px] sm:gap-[12px]"
                          }
                        >
                          <div className="flex items-center justify-between gap-4 text-[14px] font-normal leading-[1.3] sm:grid sm:grid-cols-[264px_1fr] sm:gap-0 sm:text-[16px]">
                            <span className="text-[#333333]/80">
                              {row.label}
                            </span>
                            <span
                              className={
                                row.isStatus
                                  ? product.inStock
                                    ? "text-[#1AA659]"
                                    : "text-red-600"
                                  : "text-[#333333]"
                              }
                            >
                              {row.value}
                            </span>
                          </div>
                          {!isLast && (
                            <div className="h-px w-full rounded-[30px] bg-[#D9D9D9] sm:h-[1.5px]" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Best For + Skin Concern + BBQ K Shop Guarantee */}
                <div className="flex flex-1 flex-col gap-[20px] sm:gap-[24px]">
                  <div className="flex flex-wrap items-center gap-[16px] sm:gap-[40px]">
                    <div className="flex flex-col gap-[10px]">
                      <span className="text-[16px] font-normal leading-[1.3] text-[#333333]">
                        Best For
                      </span>
                      <div className="flex min-w-[138px] items-center justify-center rounded-[60px] border border-[#FF0080]/50 bg-white px-[24px] py-[10px] text-[14px] font-medium leading-[1.3] text-[#FF0080] sm:h-[44px] sm:min-w-[152px] sm:py-[11px] sm:text-[16px]">
                        All Skin Types
                      </div>
                    </div>

                    <div className="flex flex-col gap-[10px]">
                      <span className="text-[16px] font-normal leading-[1.3] text-[#333333]">
                        Skin Concern
                      </span>
                      <div className="flex min-w-[138px] items-center justify-center rounded-[60px] border border-[#FF0080]/50 bg-white px-[24px] py-[10px] text-[14px] font-medium leading-[1.3] text-[#FF0080] sm:h-[44px] sm:min-w-[152px] sm:py-[11px] sm:text-[16px]">
                        {primaryConcern}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[12px] sm:gap-[14px]">
                    <h3 className="text-[16px] font-medium leading-[1.4] text-[#333333]">
                      BBQ K Shop Guarantee
                    </h3>

                    <ul className="flex flex-col gap-[12px]">
                      {GUARANTEE_POINTS.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-[6px] text-[14px] font-normal leading-[1.6] text-[#333333]/80 sm:items-center sm:gap-[8px]"
                        >
                          <img
                            src="/images/products/pink-flash.svg"
                            alt=""
                            width={20}
                            height={20}
                            className="mt-[4px] size-[15px] shrink-0 sm:mt-0 sm:size-[20px]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* FAQ & About Korean Skincare */}
              <div className="flex flex-col gap-[20px]">
                {/* Frequently Asked Questions */}
                <div className="flex flex-col gap-[10px] sm:gap-[12px]">
                  <h3 className="text-[14px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
                    Frequently Asked Questions about {product.title}
                  </h3>

                  <div className="rounded-[8px] border border-[#FF0080]/30 bg-[#FF0080]/10 p-[11px] sm:p-[19px]">
                    <div className="flex flex-col gap-[10px] sm:gap-[12px]">
                      <p className="text-[13px] font-normal leading-[1.4] text-black sm:text-[16px] sm:font-medium">
                        What is the price of {product.title} in Bangladesh?
                      </p>
                      <p className="text-[12px] font-normal leading-[1.4] text-[#333333]/80 sm:text-[14px]">
                        The current price of {product.title} is {product.price}{" "}
                        BDT at BBQ K Shop.
                      </p>
                    </div>
                  </div>
                </div>

                {/* About Korean Skincare */}
                <div className="flex flex-col gap-[8px] sm:gap-[14px]">
                  <h3 className="text-[16px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
                    About Korean Skincare at BBQ K Shop
                  </h3>
                  <p className="text-[13px] font-normal leading-[1.5] text-[#333333]/80 sm:text-[14px] sm:leading-[1.6]">
                    {product.title} is part of BBQ K Shop&apos;s curated
                    collection of authentic {product.category.toLowerCase()}{" "}
                    products available in Bangladesh. K-Beauty (Korean beauty)
                    is internationally recognised for its gentle, science-backed
                    formulations that target specific skin concerns without
                    compromising the skin barrier. BBQ K Shop sources products
                    directly from {product.brand} and other authorised
                    suppliers, guaranteeing 100% authenticity for every customer
                    across Bangladesh.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
