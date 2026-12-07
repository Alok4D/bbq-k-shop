import CategoryNavbar from "./_components/CategoryHeader";
import ConsultExpert from "./_components/ConsultExpert";
import HeroSection from "./_components/HeroSection";
import MainHeader from "./_components/MainHeader";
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
    </div>
  );
}
