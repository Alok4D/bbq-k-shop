import BestSellerBanner from "./_components/BestSellerBanner";
import BestSellers from "./_components/BestSellers";
import CategoryNavbar from "./_components/CategoryHeader";
import CategoryProductSections from "./_components/CategoryProductSections";
import ConsultExpert from "./_components/ConsultExpert";
import HairCareBanners from "./_components/HairCareBanners";
import HeroSection from "./_components/HeroSection";
import MainHeader from "./_components/MainHeader";
import NewArrivals from "./_components/NewArrivals";
import NewArrivalsBanner from "./_components/NewArrivalsBanner";
import ShopBySkinType from "./_components/ShopBySkinType";
import TopCategories from "./_components/TopCategories";
import TopHeader from "./_components/TopHeader";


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
    </div>
  );
}
