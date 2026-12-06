import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Sparkle } from "lucide-react";

interface HeroSectionProps {
  mainBannerImg?: string;
  sunscreenBannerImg?: string;
  serumBannerImg?: string;
  whatsappHref?: string;
}

export default function HeroSection({
  mainBannerImg = "/images/banner-img/left-banner.png",
  sunscreenBannerImg = "/images/banner-img/right-top-banner.png",
  serumBannerImg = "/images/banner-img/right-buttom-banner.png",
  whatsappHref = "https://wa.me/8801XXXXXXXXX",
}: HeroSectionProps) {
  return (
    <section className="w-full bg-white py-3 sm:py-5">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left Main Banner */}
          <div className="relative flex min-h-[300px] sm:min-h-[420px] lg:col-span-7 lg:min-h-[470px] items-center overflow-hidden rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-[#FCD6E8] via-[#F9B8D8] to-[#D9388A]">
            {/* Background Image */}
            <Image
              src={mainBannerImg}
              alt="Authentic K-Beauty Skincare Products"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-right-bottom"
            />

            {/* Subtle left readability overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FCE1EE]/90 via-[#FCE1EE]/55 to-transparent sm:via-transparent" />

            {/* Content */}
            <div className="relative z-10 max-w-[460px] p-5 sm:p-9 lg:p-10">
              {/* Top Pill Badge */}
              <span className="inline-block rounded-full bg-[#F04992] px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-[13px] font-medium text-white shadow-xs">
                Winter Mega Sale— UP to 50% Off
              </span>

              {/* Main Heading */}
              <h1 className="mt-3.5 sm:mt-5 text-[22px] sm:text-[30px] lg:text-[34px] font-semibold leading-[1.3] sm:leading-[1.36] tracking-normal text-[#333333]">
                Authentic K-Beauty for
                <br />
                Healthy, Glowing Skin
              </h1>

              {/* Subtext */}
              <p className="mt-2.5 sm:mt-4 max-w-[340px] sm:max-w-[380px] text-[12.5px] sm:text-[14px] lg:text-[15px] leading-[1.55] sm:leading-[1.6] text-[#4A4A4A]">
                100% genuine Korean skincare – cleansers, serums, sunscreens
                &amp; more, delivered nationwide.
              </p>

              {/* CTA Buttons */}
              <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#FF0A85] px-4 py-2 sm:px-6 sm:py-3 text-[12.5px] sm:text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#FF0A85] bg-[#FF7AB8]/35 px-4 py-2 sm:px-6 sm:py-3 text-[12.5px] sm:text-[14px] font-medium text-[#D8006C] backdrop-blur-[2px] transition-colors hover:bg-[#FF7AB8]/50"
                >
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" strokeWidth={1.5} />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              {/* Trust Line */}
              <div className="mt-4 sm:mt-5 flex items-center gap-1.5 text-[11.5px] sm:text-[13.5px] font-medium text-[#D8006C]">
                <Sparkle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 fill-current" strokeWidth={1.5} />
                <span>BBQ K Shop Trusted K-Beauty in Bangladesh</span>
              </div>
            </div>
          </div>

          {/* Right Stacked Banners (Horizontal Scroll on Mobile/Tablet, Vertical Stack on Desktop) */}
          <div className="flex flex-row gap-3.5 overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:col-span-5 lg:flex-col lg:gap-5 lg:overflow-visible">
            {/* Top Right: Sunscreen Essentials */}
            <div className="relative flex min-h-[185px] sm:min-h-[215px] min-w-[84%] sm:min-w-[360px] lg:min-w-0 flex-1 snap-start items-start overflow-hidden rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-[#89C2E8] via-[#C9E3F5] to-[#F3F8FC] p-5 sm:p-6">
              <Image
                src={sunscreenBannerImg}
                alt="Sunscreen Essentials"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-right"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#A5D1EE]/80 via-[#C9E3F5]/35 to-transparent sm:via-transparent" />

              <div className="relative z-10 flex w-full max-w-[282px] flex-col items-start gap-[20px]">
                <div className="flex flex-col gap-2">
                  <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-medium leading-[1.2] tracking-normal text-[#291A21] sm:whitespace-nowrap">
                    Sunscreen Essentials
                  </h2>
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.5] text-[#374151]">
                    SPF 50+ PA++++ protection for Bangladeshi weather – from ৳980
                  </p>
                </div>
                <Link
                  href="/category/sunscreens"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF0A85] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#E00874]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>

            {/* Bottom Right: New Serum Arrivals */}
            <div className="relative flex min-h-[185px] sm:min-h-[215px] min-w-[84%] sm:min-w-[360px] lg:min-w-0 flex-1 snap-start items-start overflow-hidden rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-[#F7D7CE] via-[#F2C3B5] to-[#D99B87] p-5 sm:p-6">
              <Image
                src={serumBannerImg}
                alt="New Serum Arrivals"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-right"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6DDD6]/85 via-[#F6DDD6]/35 to-transparent sm:via-transparent" />

              <div className="relative z-10 flex w-full max-w-[282px] flex-col items-start gap-[20px]">
                <div className="flex flex-col gap-2">
                  <h2 className="text-[22px] sm:text-[24px] lg:text-[28px] font-medium leading-[1.2] tracking-normal text-[#291A21] sm:whitespace-nowrap">
                    New Serum Arrivals
                  </h2>
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.5] text-[#4B3F3B]">
                    Niacinamide, Vitamin C &amp; Centella ampoules just landed
                  </p>
                </div>
                <Link
                  href="/category/serums"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF0A85] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#E00874]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}