import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import CategoriesPageView from "../categories/_components/CategoriesPageView";

export const metadata: Metadata = {
  title: "All Categories | BBQ K Shop",
  description:
    "Explore all Korean skincare, makeup, hair care, bath & body, mom & baby care, and accessory categories at BBQ K Shop.",
};

export default function CategoryIndexPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <CategoriesPageView />
      </main>
      <Footer />
    </div>
  );
}
