import Link from "next/link";
import TopHeader from "../../(landing)/_components/TopHeader";
import MainHeader from "../../(landing)/_components/MainHeader";
import CategoryNavbar from "../../(landing)/_components/CategoryHeader";
import Footer from "../../(landing)/_components/Footer";
import ProductsCatalogView from "../../products/_components/ProductsCatalogView";
import { CATALOG_PRODUCTS } from "../../products/_components/productsData";
import { findSkinTypeBySlug } from "../../skin-types/_components/skinTypesData";

interface SkinTypeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function SkinTypeDetailPage({
  params,
}: SkinTypeDetailPageProps) {
  const { slug } = await params;
  const matched = findSkinTypeBySlug(slug);
  const title =
    matched?.title ??
    slug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");

  const filteredProducts = matched
    ? CATALOG_PRODUCTS.filter((p) =>
        p.skinConcerns.includes(matched.concernFilter),
      )
    : CATALOG_PRODUCTS;

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <section className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-12 xl:px-16">
          <div className="rounded-[20px] border border-[#FF0080]/15 bg-gradient-to-r from-[#FFE6F2] via-[#FFF5FA] to-[#FDEFF6] px-5 py-6 sm:px-8 sm:py-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-2 flex items-center gap-2 text-[13px] text-[#666666]"
            >
              <Link href="/" className="hover:text-[#FF0080]">
                Home
              </Link>
              <span>/</span>
              <Link href="/skin-types" className="hover:text-[#FF0080]">
                Skin Types
              </Link>
              <span>/</span>
              <span className="font-medium text-[#FF0080]">{title}</span>
            </nav>

            <h1 className="text-[26px] font-medium text-[#333333] sm:text-[36px]">
              Picked for <span className="text-[#FF0080]">{title} Skin</span>
            </h1>
            <p className="mt-1.5 text-[14px] text-[#52454D] sm:text-[16px]">
              {matched?.description ??
                "Dermatologist-curated Korean skincare essentials selected for your skin profile."}
            </p>
          </div>
        </section>

        <ProductsCatalogView
          products={
            filteredProducts.length > 0 ? filteredProducts : CATALOG_PRODUCTS
          }
        />
      </main>
      <Footer />
    </div>
  );
}
