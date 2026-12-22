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
          <div className="relative flex min-h-[185px] sm:min-h-[380px] lg:col-span-7 lg:min-h-[470px] items-center overflow-hidden rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-[#FCD6E8] via-[#F9B8D8] to-[#D9388A]">
            {/* Background Image */}
            <Image
              src={mainBannerImg}
              alt="Authentic K-Beauty Skincare Products"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-[75%_bottom] sm:object-right-bottom"
            />

            {/* Subtle left readability overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FCE1EE]/90 via-[#FCE1EE]/55 to-transparent sm:via-transparent" />

        
          </div>

          {/* Right Stacked Banners (Horizontal Slide on Mobile/Tablet, Vertical Stack on Desktop) */}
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

         
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}