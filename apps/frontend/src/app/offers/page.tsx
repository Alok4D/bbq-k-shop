import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import OffersPageView from "./_components/OffersPageView";

export const metadata: Metadata = {
  title: "Winter Mega Sale & Offers | BBQ K Shop",
  description:
    "Discover active K-beauty discount vouchers, Winter Mega Sale markdowns, and limited-time skincare deals on BBQ K Shop.",
};

export default function OffersPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <OffersPageView />
      </main>
      <Footer />
    </div>
  );
}
