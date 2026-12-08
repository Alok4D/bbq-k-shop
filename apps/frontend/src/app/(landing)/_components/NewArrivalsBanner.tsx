import Link from "next/link";
import Image from "next/image";

interface NewArrivalsBannerProps {
  href?: string;
}

export default function NewArrivalsBanner({
  href = "/products?sort=newest",
}: NewArrivalsBannerProps) {
  return (
    <section className="w-full bg-white py-4 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <Link
          href={href}
          className="group relative block w-full aspect-[354/120] overflow-hidden rounded-[12px] bg-white sm:aspect-[1282/256] sm:rounded-[16px]"
        >
          {/* Mobile Banner */}
          <Image
            src="/images/promo-banner/new-arrivals-mobile-banner.png"
            alt="Shop Now — Shop by Category"
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.01] sm:hidden"
            priority={true}
            draggable={false}  
          />

          {/* Desktop/Tablet Banner */}
          <Image
            src="/images/promo-banner/new-arrivals-banner.png"
            alt="New Arrivals — নতুন কালেকশন সবার আগে"
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="hidden object-cover transition-transform duration-300 group-hover:scale-[1.01] sm:block"
            priority={true}
            draggable={false} 
          />
        </Link>
      </div>
    </section>
  );
}
