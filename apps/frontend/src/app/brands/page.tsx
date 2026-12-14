import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import BrandsPageView from "./_components/BrandsPageView";

export const metadata: Metadata = {
  title: "Our Brands | BBQ K Shop — Authentic Korean Skincare",
  description:
    "Explore authentic Korean beauty and derm skincare brands including COSRX, ANUA, Beauty of Joseon, SKIN1004, Medicube, Jumiso, Kundal, and Laneige.",
};

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <BrandsPageView />
      </main>
      <Footer />
    </div>
  );
}
