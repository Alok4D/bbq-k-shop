import TopHeader from "../../(landing)/_components/TopHeader";
import MainHeader from "../../(landing)/_components/MainHeader";
import CategoryNavbar from "../../(landing)/_components/CategoryHeader";
import Footer from "../../(landing)/_components/Footer";
import { DEFAULT_SHOWCASE_PRODUCTS } from "../../(landing)/_components/ProductGridSection";
import {
  CATALOG_PRODUCTS,
  type CatalogProduct,
} from "../_components/productsData";
import ProductDetailView from "./_components/ProductDetailView";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

function resolveProductById(id: string): CatalogProduct {
  const fromCatalog = CATALOG_PRODUCTS.find((item) => item.id === id);
  if (fromCatalog) return fromCatalog;

  const fromShowcase = DEFAULT_SHOWCASE_PRODUCTS.find((item) => item.id === id);
  if (fromShowcase) {
    return {
      ...fromShowcase,
      mainCategory: "Skin care",
      category: "Serum",
      skinConcerns: ["Dullness"],
      inStock: true,
      onSale: true,
    };
  }

  return CATALOG_PRODUCTS[0]!;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = resolveProductById(id);
  const relatedProducts = CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id,
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <ProductDetailView
          product={product}
          relatedProducts={relatedProducts}
        />
      </main>
      <Footer />
    </div>
  );
}
