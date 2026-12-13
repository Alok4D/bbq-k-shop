import TopHeader from "../../(landing)/_components/TopHeader";
import MainHeader from "../../(landing)/_components/MainHeader";
import CategoryNavbar from "../../(landing)/_components/CategoryHeader";
import Footer from "../../(landing)/_components/Footer";
import ProductsBanner from "../../products/_components/ProductsBanner";
import ProductsCatalogView from "../../products/_components/ProductsCatalogView";
import ProductsInfoSection from "../../products/_components/ProductsInfoSection";

const SLUG_TO_MAIN_CATEGORY: Record<string, string> = {
  "skin-care": "Skin care",
  "skin-care-essentials": "Skin care",
  "make-up": "Make Up",
  "color-cosmetics": "Make Up",
  "hair-care": "Hair Care",
  "bath-and-body": "Bath & Body Care",
  "mom-and-baby": "Mom & Baby Care",
  accessories: "Accessories",
};

const SLUG_TO_SUB_CATEGORY: Record<string, string> = {
  cleansers: "Cleanser",
  cleanser: "Cleanser",
  toners: "Toner",
  toner: "Toner",
  serums: "Serum",
  serum: "Serum",
  moisturizers: "Moisturizer",
  moisturizer: "Moisturizer",
  sunscreens: "Sunscreen",
  sunscreen: "Sunscreen",
  "eye-cream": "Eye Cream",
};

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const normalized = slug.toLowerCase();
  const initialMainCategory = SLUG_TO_MAIN_CATEGORY[normalized];
  const initialCategory = SLUG_TO_SUB_CATEGORY[normalized];

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <ProductsBanner />
        <ProductsCatalogView
          initialMainCategory={initialMainCategory}
          initialCategory={initialCategory}
        />
        <ProductsInfoSection />
      </main>
      <Footer />
    </div>
  );
}
