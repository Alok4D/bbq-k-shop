import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import ProductsBanner from "../products/_components/ProductsBanner";
import ProductsCatalogView from "../products/_components/ProductsCatalogView";
import ProductsInfoSection from "../products/_components/ProductsInfoSection";

export const metadata: Metadata = {
  title: "Skin Care | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Browse authentic Korean skin care products for acne, brightening, anti-aging, and hydration at BBQ K Shop.",
};

export default function SkinCareIndexPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ProductsBanner alt="Skin Care — Original Korean Products" />
        <ProductsCatalogView initialMainCategory="Skin care" />
        <ProductsInfoSection />
      </main>
      <Footer />
    </div>
  );
}
