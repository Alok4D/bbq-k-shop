import Link from "next/link";
import TopHeader from "../../(landing)/_components/TopHeader";
import MainHeader from "../../(landing)/_components/MainHeader";
import CategoryNavbar from "../../(landing)/_components/CategoryHeader";
import Footer from "../../(landing)/_components/Footer";
import ProductsCatalogView from "../../products/_components/ProductsCatalogView";
import { CATALOG_PRODUCTS } from "../../products/_components/productsData";
import { findBrandBySlug } from "../_components/brandsData";
import { BrandLogoArtwork } from "../_components/BrandLogoArtwork";

interface BrandDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BrandDetailPage({ params }: BrandDetailPageProps) {
  const { slug } = await params;
  const brand = findBrandBySlug(slug);
  const displayName =
    brand?.name ??
    slug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");

  const matchedProducts = CATALOG_PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === displayName.toLowerCase(),
  );

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <section className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 rounded-[20px] border border-[#FF0080]/15 bg-gradient-to-r from-[#FFE6F2] via-[#FFF5FA] to-[#FDEFF6] px-5 py-6 sm:flex-row sm:items-center sm:px-8 sm:py-8">
            <div className="max-w-[680px]">
              <nav
                aria-label="Breadcrumb"
                className="mb-2 flex items-center gap-2 text-[13px] text-[#666666]"
              >
                <Link href="/" className="hover:text-[#FF0080]">
                  Home
                </Link>
                <span>/</span>
                <Link href="/brands" className="hover:text-[#FF0080]">
                  Brands
                </Link>
                <span>/</span>
                <span className="font-medium text-[#FF0080]">
                  {displayName}
                </span>
              </nav>

              <h1 className="text-[26px] font-medium text-[#292129] sm:text-[36px]">
                Shop <span className="text-[#FF0080]">{displayName}</span>
              </h1>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#52454D] sm:text-[16px]">
                {brand?.tagline ??
                  `100% authentic ${displayName} skincare products curated for healthy, glowing skin.`}
              </p>

              {brand?.specialties && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {brand.specialties.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#FF0080]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {brand && (
              <div className="flex h-[84px] w-full shrink-0 items-center justify-center rounded-[14px] border border-[#FF0080]/20 bg-white px-6 sm:w-[240px]">
                <BrandLogoArtwork brand={brand} />
              </div>
            )}
          </div>
        </section>

        <ProductsCatalogView
          products={
            matchedProducts.length > 0 ? matchedProducts : CATALOG_PRODUCTS
          }
        />
      </main>
      <Footer />
    </div>
  );
}
