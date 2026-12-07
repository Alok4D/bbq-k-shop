import ArticlesSection from "./_components/ArticlesSection";
import BestSellerBanner from "./_components/BestSellerBanner";
import BestSellers from "./_components/BestSellers";
import BrandStorySection from "./_components/BrandStorySection";
import CategoryNavbar from "./_components/CategoryHeader";
import CategoryProductSections from "./_components/CategoryProductSections";
import ConsultExpert from "./_components/ConsultExpert";
import Footer from "./_components/Footer";
import HairCareBanners from "./_components/HairCareBanners";
import HeroSection from "./_components/HeroSection";
import LovedByCustomers from "./_components/LovedByCustomers";
import MainHeader from "./_components/MainHeader";
import NewArrivals from "./_components/NewArrivals";
import NewArrivalsBanner from "./_components/NewArrivalsBanner";
import OurBrands from "./_components/OurBrands";
import ProductGridSection, {
  DEFAULT_SHOWCASE_PRODUCTS,
} from "./_components/ProductGridSection";
import ShopBySkinType from "./_components/ShopBySkinType";
import TopCategories from "./_components/TopCategories";
import TopHeader from "./_components/TopHeader";

const FOUR_HAIR_CARE_PRODUCTS = DEFAULT_SHOWCASE_PRODUCTS.slice(0, 4);

export default function Page() {
  return (
    <div className="min-h-screen">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <HeroSection />
      <TopCategories />
      <ConsultExpert />
      <ShopBySkinType />
      <BestSellerBanner />
      <BestSellers />
      <NewArrivalsBanner />
      <NewArrivals />
      <CategoryProductSections />
      <HairCareBanners />
      <ProductGridSection
        titlePrefix="Shop From"
        titleHighlight="Hair Care"
        products={FOUR_HAIR_CARE_PRODUCTS}
        viewAllHref="/category/hair-care"
      />
      <LovedByCustomers />
      <ArticlesSection />
      <BrandStorySection />
      <OurBrands />
      <Footer />
    </div>
  );
}
