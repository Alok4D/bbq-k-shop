import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import ProductsBanner from "./_components/ProductsBanner";
import ProductsCatalogView from "./_components/ProductsCatalogView";
import ProductsInfoSection from "./_components/ProductsInfoSection";

export const metadata: Metadata = {
  title: "All Products | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Browse authentic Korean skincare, makeup, hair care, and bath & body products at BBQ K Shop.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ProductsBanner />
        <ProductsCatalogView />
        <ProductsInfoSection />
      </main>
      <Footer />
    </div>
  );
}
