import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import BestSellerPageView from "./_components/BestSellerPageView";

export const metadata: Metadata = {
  title: "Best Sellers — Most Loved K-Beauty | BBQ K Shop",
  description:
    "Explore BBQ K Shop's top-rated and best-selling authentic Korean skincare products loved across Bangladesh.",
};

export default function BestSellerPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <BestSellerPageView />
      </main>
      <Footer />
    </div>
  );
}
