import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import WishlistView from "./_components/WishlistView";

export const metadata: Metadata = {
  title: "My Wishlist | BBQ K Shop",
  description:
    "View and manage your saved Korean skincare products on BBQ K Shop.",
};

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <WishlistView />
      </main>
      <Footer />
    </div>
  );
}
