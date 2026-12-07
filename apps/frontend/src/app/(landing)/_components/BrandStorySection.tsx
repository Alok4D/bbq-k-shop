import Link from "next/link";

const POPULAR_CATEGORIES = [
  { label: "Cleansers", href: "/category/cleansers" },
  { label: "Toners", href: "/category/toners" },
  { label: "Serums", href: "/category/serums" },
  { label: "Moisturizers", href: "/category/moisturizers" },
  { label: "Sunscreens", href: "/category/sunscreens" },
  { label: "Sheet Masks", href: "/category/sheet-masks" },
  { label: "Skincare Kits", href: "/category/skincare-kits" },
  { label: "All Products", href: "/products" },
];

export default function BrandStorySection() {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="rounded-[16px] bg-[#F2E5EB] p-[14px] sm:p-8 lg:p-[40px]">
          <div className="flex flex-col items-center gap-6 rounded-[12px] bg-white px-[14px] py-[20px] sm:gap-[40px] sm:px-[36px] sm:py-[40px]">
            {/* Block 1: Welcome */}
            <div className="flex w-full flex-col items-center gap-[16px] sm:gap-[24px]">
              <div className="flex max-w-[755px] flex-col items-center gap-[12px] text-center sm:gap-[20px]">
                <div className="flex flex-col items-center gap-[10px] sm:gap-[16px]">
                  <h2 className="text-[16px] font-medium leading-[1.4] text-[#333333] sm:text-[28px] lg:text-[32px]">
                    Welcome to BBQ K Shop Buy Authentic{" "}
                    <span className="text-[#FF0080]">Korean Skincare</span>{" "}
                    Products in{" "}
                    <span className="text-[#FF0080]">Bangladesh</span>
                  </h2>
                  <p className="text-[14px] font-normal leading-[1.5] text-[#333333] sm:text-[18px] sm:leading-[1.4] sm:text-[#FF0080]">
                    Discover Authentic K-Beauty Products for Healthy, Glowing
                    Skin
                  </p>
                </div>
                <div className="h-[2px] w-[86px] rounded-[30px] bg-[#FF0080] sm:h-[4px] sm:w-[125px]" />
              </div>

              <div className="flex w-full flex-col gap-[12px] text-[13px] font-normal leading-[1.5] text-[#333333]/80 sm:gap-[16px] sm:text-[18px] sm:leading-[1.6]">
                <p>
                  If you are looking for authentic Korean skincare products in
                  Bangladesh, BBQ K Shop is your trusted online destination for
                  premium K-Beauty. We bring carefully selected Korean skincare
                  products from trusted global brands so you can achieve
                  healthy, radiant, and naturally glowing skin.
                </p>
                <p>
                  Korean skincare has gained worldwide popularity because of its
                  innovative ingredients, gentle formulations, and effective
                  results. From deep hydration to brightening and acne care,
                  Korean beauty products focus on improving overall skin health.
                  At Glowmeko, you can explore a wide range of authentic
                  K-Beauty products designed to help Bangladeshi customers build
                  an effective skincare routine with confidence.
                </p>
              </div>
            </div>

            {/* Block 2: Authentic Korean Skincare */}
            <div className="flex w-full flex-col items-center gap-[16px] sm:gap-[20px]">
              <h3 className="text-center text-[16px] font-medium leading-[1.4] text-[#333333] sm:text-[28px] lg:text-[32px]">
                Authentic <span className="text-[#FF0080]">Korean Skincare</span>{" "}
                for Healthy, Glowing Skin
              </h3>

              <div className="flex w-full flex-col gap-[12px] text-[13px] font-normal leading-[1.5] text-[#333333]/80 sm:gap-[16px] sm:text-[18px] sm:leading-[1.6]">
                <p>
                  At Glowmeko, every product is selected to ensure authenticity,
                  quality, and visible results. Our online store offers a
                  complete range of Korean skincare essentials including
                  cleansers, toners, serums, moisturizers, sunscreens, sheet
                  masks, and skincare kits. These products are formulated with
                  powerful ingredients such as Hyaluronic Acid, Niacinamide,
                  Centella Asiatica, Snail Mucin, Ceramides, and Vitamin C that
                  help hydrate, repair, and brighten the skin.
                </p>
                <p>
                  Whether your skin is oily, dry, combination, sensitive, or
                  acne-prone, you can find suitable skincare solutions at
                  Glowmeko. Korean skincare focuses on maintaining the skin
                  barrier, boosting hydration, and improving overall skin
                  texture for long-term results.
                </p>
              </div>
            </div>

            {/* Block 3: Popular Categories */}
            <div className="flex w-full flex-col items-center gap-[16px] sm:gap-[28px]">
              <div className="flex w-full flex-col items-center gap-[16px] sm:gap-[24px]">
                <h3 className="text-center text-[16px] font-medium leading-[1.4] text-[#333333] sm:text-[28px] lg:text-[32px]">
                  Popular categories available at BBQ K Shop:
                </h3>

                <div className="flex w-full flex-wrap items-center justify-center gap-[10px] sm:gap-[20px]">
                  {POPULAR_CATEGORIES.map((category) => (
                    <Link
                      key={category.label}
                      href={category.href}
                      className="inline-flex items-center justify-center rounded-[30px] border border-[#FF0080] bg-[#FF0080]/16 px-[12px] py-[6px] text-center text-[14px] font-normal leading-[1.4] text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[20px] sm:py-[10px] sm:text-[16px] sm:font-medium"
                    >
                      {category.label}
                    </Link>
                  ))}
                </div>
              </div>

              <p className="hidden text-center text-[14px] font-normal leading-[1.4] text-[#333333]/80 sm:block">
                These carefully curated products help create a balanced skincare
                routine that keeps your skin smooth, hydrated, and glowing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
