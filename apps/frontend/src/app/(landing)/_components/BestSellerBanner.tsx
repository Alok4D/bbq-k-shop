import Link from "next/link";
import Image from "next/image";

interface BestSellerBannerProps {
  href?: string;
}

export default function BestSellerBanner({
  href = "/products",
}: BestSellerBannerProps) {
  return (
    <section className="w-full bg-white py-4 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <Link
          href={href}
          className="group relative block w-full aspect-[353/120] overflow-hidden rounded-[12px] bg-white sm:aspect-[1282/256] sm:rounded-[16px]"
        >
          <Image
            src="/images/promo-banner/promo-banner.png"
            alt="Best Seller — গ্রাহকদের ভালোবাসায় সেরা পছন্দ"
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
            priority={true}
            draggable={false}
          />
        </Link>
      </div>
    </section>
  );
}
