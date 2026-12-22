import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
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
      <SiteHeader />
      <main>
        <WishlistView />
      </main>
      <Footer />
    </div>
  );
}
