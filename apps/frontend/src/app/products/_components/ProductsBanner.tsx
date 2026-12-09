import Image from "next/image";

interface ProductsBannerProps {
  alt?: string;
}

export default function ProductsBanner({
  alt = "All Products — Original Korean Products",
}: ProductsBannerProps) {
  return (
    <section className="w-full bg-white pt-4 pb-2 sm:pt-6 sm:pb-4">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="relative w-full aspect-[353/120] overflow-hidden rounded-[12px] bg-[#DAD8D8] sm:aspect-[1282/260] sm:rounded-[16px]">
          {/* Mobile Banner (Figma node 172:3580) */}
          <Image
            src="/images/products/all-products-mobile-banner.png"
            alt={alt}
            fill
            sizes="100vw"
            className="object-cover sm:hidden"
            priority
            draggable={false}
          />

          {/* Desktop Banner (Figma node 167:255) */}
          <Image
            src="/images/products/all-products-banner.png"
            alt={alt}
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="hidden object-cover sm:block"
            priority
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
