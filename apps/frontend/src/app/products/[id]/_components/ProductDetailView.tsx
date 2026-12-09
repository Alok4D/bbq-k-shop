import Link from "next/link";
import type { CatalogProduct } from "../../_components/productsData";
import ProductCard from "../../_components/ProductCard";
import ProductDetailsTabs from "./ProductDetailsTabs";
import ProductGallery from "./ProductGallery";
import ProductOverviewCard from "./ProductOverviewCard";
import ProductPurchasePanel, {
  type ProductVariant,
} from "./ProductPurchasePanel";
import ProductTrustBadges from "./ProductTrustBadges";

interface ProductDetailViewProps {
  product: CatalogProduct;
  relatedProducts: CatalogProduct[];
  sameBrandProducts: CatalogProduct[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
  sameBrandProducts,
}: ProductDetailViewProps) {
  const galleryImages = [
    product.image,
    product.image,
    product.image,
  ];

  const variants: ProductVariant[] = [
    {
      id: "v-1",
      name: "Standard 200ml",
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      size: "200ml",
    },
    {
      id: "v-2",
      name: "Value Pack 500ml",
      price: Math.round(product.price * 1.35),
      originalPrice: Math.round(product.originalPrice * 1.35),
      image: product.image,
      size: "500ml",
    },
    {
      id: "v-3",
      name: "Travel Size 50ml",
      price: Math.round(product.price * 0.65),
      originalPrice: Math.round(product.originalPrice * 0.65),
      image: product.image,
      size: "50ml",
    },
  ];

  return (
    <div className="w-full bg-white py-5 sm:py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Top Two-Column Product Overview */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          <ProductGallery
            images={galleryImages}
            title={product.title}
            imageBgClass={product.imageBgClass}
            discountLabel={product.discountLabel}
            hasMegaSaleBadge={product.hasMegaSaleBadge}
          />

          <ProductPurchasePanel product={product} variants={variants} />
        </div>

        {/* 3 Trust Cards Row */}
        <ProductTrustBadges />

        {/* Tabbed Description / Ingredients / How to Use / FAQ / Reviews */}
        <ProductDetailsTabs
          title={product.title}
          brand={product.brand}
          skinConcerns={product.skinConcerns}
        />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-10 sm:mt-14">
            <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
              <h2 className="text-[20px] font-medium leading-[1.3] text-[#333333] sm:text-[32px] lg:text-[36px]">
                Related <span className="text-[#FF0080]">Products</span>
              </h2>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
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
            <div className="grid grid-cols-2 gap-[12px] sm:gap-4 lg:grid-cols-4 lg:gap-[20px]">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}

        {/* From Same Brand */}
        {sameBrandProducts.length > 0 && (
          <section className="mt-10 sm:mt-14">
            <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
              <h2 className="text-[20px] font-medium leading-[1.3] text-[#333333] sm:text-[32px] lg:text-[36px]">
                From Same <span className="text-[#FF0080]">Brand</span>
              </h2>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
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
            <div className="grid grid-cols-2 gap-[12px] sm:gap-4 lg:grid-cols-4 lg:gap-[20px]">
              {sameBrandProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Product Overview, Specifications, Guarantee & FAQ Card (Figma nodes 195:1047 & 200:1780) */}
        <ProductOverviewCard product={product} sizeLabel={variants[0]?.name} />
      </div>
    </div>
  );
}
