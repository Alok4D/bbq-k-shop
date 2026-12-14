import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import ComboPageView from "./_components/ComboPageView";

export const metadata: Metadata = {
  title: "Skincare Combo Sets & Routine Bundles | BBQ K Shop",
  description:
    "Shop curated K-beauty skincare combo bundles and save up to 30% on cleansers, serums, moisturizers, and sunscreens.",
};

export default function ComboPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <ComboPageView />
      </main>
      <Footer />
    </div>
  );
}
