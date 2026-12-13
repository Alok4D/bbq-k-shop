import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import StoreLocationsSection from "../contact/_components/StoreLocationsSection";

export const metadata: Metadata = {
  title: "Store Locations | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Visit our BBQ K Shop flagship store in Dhanmondi, Dhaka for authentic Korean skincare and beauty essentials.",
};

export default function StoresPage() {
  return (
    <div className="min-h-screen bg-[#FBF5F8]">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main className="w-full bg-[#FBF5F8] py-8 sm:py-[44px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-16">
          <div className="mx-auto max-w-[1280px]">
            <StoreLocationsSection showHeading={true} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
