import Link from "next/link";
import Image from "next/image";

interface HairCareBannersProps {
  leftHref?: string;
  topRightHref?: string;
  bottomRightHref?: string;
}

export default function HairCareBanners({
  leftHref = "/brands/kundal",
  topRightHref = "/brands/ryo",
  bottomRightHref = "/category/hair-care",
}: HairCareBannersProps) {
  return (
    <section className="w-full bg-white py-4 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2 lg:gap-[20px]">
          {/* Top/Left Large Banner */}
          <Link
            href={leftHref}
            className="group relative block h-[250px] w-full overflow-hidden rounded-[12px] bg-[#F2E5EB] sm:h-auto sm:aspect-[630/500] lg:rounded-[16px]"
          >
            <Image
              src="/images/featured-banners/banner-left.png"
              alt="KUNDAL Honey & Macadamia — Deep nourishment for dry, damaged hair"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Bottom/Right Banners: Horizontal Scroll on Mobile/Tablet, Vertical Stack on Desktop */}
          <div className="flex flex-row gap-[16px] overflow-x-auto snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-[20px] lg:overflow-visible">
            <Link
              href={topRightHref}
              className="group relative block h-[120px] w-[278px] shrink-0 snap-start overflow-hidden rounded-[12px] bg-[#F2E5EB] sm:h-[160px] sm:w-[360px] lg:h-auto lg:w-full lg:aspect-[630/240] lg:rounded-[16px]"
            >
              <Image
                src="/images/featured-banners/banner-top-right.png"
                alt="RYO Hair Loss Care — Ginseng strength for stronger roots"
                fill
                sizes="(max-width: 1024px) 278px, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <Link
              href={bottomRightHref}
              className="group relative block h-[120px] w-[278px] shrink-0 snap-start overflow-hidden rounded-[12px] bg-[#F2E5EB] sm:h-[160px] sm:w-[360px] lg:h-auto lg:w-full lg:aspect-[630/240] lg:rounded-[16px]"
            >
              <Image
                src="/images/featured-banners/banner-bottom-right.png"
                alt="Scalp Care & Anti Hair Loss — Cica care for a calm, healthy scalp"
                fill
                sizes="(max-width: 1024px) 278px, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
