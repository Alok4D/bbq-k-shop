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
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-[20px]">
          {/* Left Large Banner */}
          <Link
            href={leftHref}
            className="group relative block aspect-[630/500] w-full overflow-hidden rounded-[16px] bg-[#F2E5EB]"
          >
            <Image
              src="/images/featured-banners/banner-left.png"
              alt="KUNDAL Honey & Macadamia — Deep nourishment for dry, damaged hair"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Right Stacked Banners */}
          <div className="flex flex-col gap-4 lg:gap-[20px]">
            <Link
              href={topRightHref}
              className="group relative block aspect-[630/240] w-full overflow-hidden rounded-[16px] bg-[#F2E5EB]"
            >
              <Image
                src="/images/featured-banners/banner-top-right.png"
                alt="RYO Hair Loss Care — Ginseng strength for stronger roots"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <Link
              href={bottomRightHref}
              className="group relative block aspect-[630/240] w-full overflow-hidden rounded-[16px] bg-[#F2E5EB]"
            >
              <Image
                src="/images/featured-banners/banner-bottom-right.png"
                alt="Scalp Care & Anti Hair Loss — Cica care for a calm, healthy scalp"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
