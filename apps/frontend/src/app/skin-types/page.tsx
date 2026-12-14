import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import SkinTypesPageView from "./_components/SkinTypesPageView";

export const metadata: Metadata = {
  title: "Shop by Skin Type | BBQ K Shop — Authentic K-Beauty",
  description:
    "Choose your skin type to explore tailored Korean cleansers, serums, moisturizers, and sunscreens made for Normal, Oily, Dry, Sensitive, Damaged, and Combination skin.",
};

export default function SkinTypesPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <SkinTypesPageView />
      </main>
      <Footer />
    </div>
  );
}
