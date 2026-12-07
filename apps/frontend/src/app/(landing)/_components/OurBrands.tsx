import Link from "next/link";

interface BrandLogoConfig {
  id: string;
  href: string;
  singleSrc?: string;
  singleClass?: string;
  boxClass?: string;
  logomarkSrc?: string;
  logomarkClass?: string;
  logotypeSrc?: string;
  logotypeClass?: string;
}

const BRAND_LOGOS: BrandLogoConfig[] = [
  {
    id: "brand-1",
    href: "/brands/cosrx",
    singleSrc: "/images/brands/53217.svg",
    singleClass: "h-[30px] w-[169px]",
  },
  {
    id: "brand-2",
    href: "/brands/anua",
    boxClass: "h-[35px] w-[200px]",
    logomarkSrc: "/images/brands/6c6d7.svg",
    logomarkClass: "inset-[0_84.44%_11.11%_0]",
    logotypeSrc: "/images/brands/39857.svg",
    logotypeClass: "inset-[9.6%_0_1.51%_21.01%]",
  },
  {
    id: "brand-3",
    href: "/brands/beauty-of-joseon",
    boxClass: "h-[39px] w-[191px]",
    logomarkSrc: "/images/brands/f798d.svg",
    logomarkClass: "inset-[0_77.08%_18.37%_0]",
    logotypeSrc: "/images/brands/5d8e7.svg",
    logotypeClass: "inset-[29.06%_0.08%_1.49%_26.25%]",
  },
  {
    id: "brand-4",
    href: "/brands/skin1004",
    boxClass: "h-[30px] w-[163px]",
    logomarkSrc: "/images/brands/cb938.svg",
    logomarkClass: "inset-[0_81.65%_0_0]",
    logotypeSrc: "/images/brands/f0afe.svg",
    logotypeClass: "inset-[17.5%_0_4.2%_22.75%]",
  },
  {
    id: "brand-5",
    href: "/brands/medicube",
    boxClass: "h-[30px] w-[162px]",
    logomarkSrc: "/images/brands/cd971.svg",
    logomarkClass: "inset-[0_81.48%_0_0]",
    logotypeSrc: "/images/brands/bdf5b.svg",
    logotypeClass: "inset-[17.5%_0_0_24.07%]",
  },
  {
    id: "brand-6",
    href: "/brands/jumiso",
    boxClass: "h-[30px] w-[161px]",
    logomarkSrc: "/images/brands/72418.svg",
    logomarkClass: "inset-[0_81.4%_0_0]",
    logotypeSrc: "/images/brands/8fe37.svg",
    logotypeClass: "inset-[12.5%_0.13%_9.2%_24.19%]",
  },
  {
    id: "brand-7",
    href: "/brands/kundal",
    boxClass: "h-[30px] w-[164px]",
    logomarkSrc: "/images/brands/4cac6.svg",
    logomarkClass: "inset-[0_81.84%_0_0]",
    logotypeSrc: "/images/brands/a37cf.svg",
    logotypeClass: "inset-[10%_0_5%_25.11%]",
  },
  {
    id: "brand-8",
    href: "/brands/cerave",
    boxClass: "h-[25px] w-[189px]",
    logomarkSrc: "/images/brands/4ebd4.svg",
    logomarkClass: "inset-[0_81.3%_0_0]",
    logotypeSrc: "/images/brands/6e70f.svg",
    logotypeClass: "inset-[20.59%_0.27%_24.56%_22.59%]",
  },
  {
    id: "brand-9",
    href: "/brands/the-ordinary",
    boxClass: "h-[28px] w-[155px]",
    logomarkSrc: "/images/brands/ea3f0.svg",
    logomarkClass: "inset-[0_81.98%_0_0]",
    logotypeSrc: "/images/brands/34a8a.svg",
    logotypeClass: "inset-[10%_0_2.5%_23.42%]",
  },
  {
    id: "brand-10",
    href: "/brands/ryo",
    boxClass: "h-[35px] w-[181px]",
    logomarkSrc: "/images/brands/117ea.svg",
    logomarkClass: "inset-[0_85.51%_0_0]",
    logotypeSrc: "/images/brands/c7eb0.svg",
    logotypeClass: "inset-[15%_0_2.5%_21.26%]",
  },
  {
    id: "brand-11",
    href: "/brands/mary-may",
    boxClass: "h-[28px] w-[182px]",
    logomarkSrc: "/images/brands/0c91a.svg",
    logomarkClass: "inset-[0_84.62%_0_0]",
    logotypeSrc: "/images/brands/619f7.svg",
    logotypeClass: "inset-[17.32%_0.21%_17.32%_20.06%]",
  },
  {
    id: "brand-12",
    href: "/brands/laneige",
    singleSrc: "/images/brands/0fd44.svg",
    singleClass: "h-[28px] w-[212px]",
  },
];

export default function OurBrands() {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header Row */}
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-[30px]">
          <h2 className="text-[20px] font-medium leading-[1.3] tracking-normal text-[#333333] sm:text-[32px] sm:leading-normal lg:text-[40px]">
            <span>Our </span>
            <span className="text-[#FF0080]">Brands</span>
          </h2>

          <Link
            href="/brands"
            className="inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
          >
            <span>View all</span>
            <span className="inline-flex size-[18px] items-center justify-center sm:size-[24px]">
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

        {/* 12 Brand Cards Grid */}
        <div className="grid grid-cols-2 gap-[15px] sm:grid-cols-3 lg:grid-cols-4 lg:gap-[20px]">
          {BRAND_LOGOS.map((brand) => (
            <Link
              key={brand.id}
              href={brand.href}
              className="flex h-[62px] items-center justify-center overflow-hidden rounded-[8px] border border-[#FF0080]/20 bg-[#FF0080]/[0.06] px-3 transition-colors hover:bg-[#FF0080]/12 sm:h-[100px] sm:px-4"
            >
              {brand.singleSrc ? (
                <div className={`relative max-w-full scale-[0.72] sm:scale-100 ${brand.singleClass}`}>
                  <img
                    src={brand.singleSrc}
                    alt={brand.id}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className={`relative max-w-full scale-[0.72] sm:scale-100 ${brand.boxClass}`}>
                  {brand.logomarkSrc && (
                    <div className={`absolute ${brand.logomarkClass}`}>
                      <img
                        src={brand.logomarkSrc}
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  {brand.logotypeSrc && (
                    <div className={`absolute ${brand.logotypeClass}`}>
                      <img
                        src={brand.logotypeSrc}
                        alt={brand.id}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
