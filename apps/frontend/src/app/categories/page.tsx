import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import CategoriesPageView from "./_components/CategoriesPageView";

export const metadata: Metadata = {
  title: "All Categories | BBQ K Shop — Authentic Korean Skincare",
  description:
    "Browse all main beauty categories and Korean skincare routine steps including Skin Care, Make Up, Hair Care, Bath & Body, Mom & Baby, and Accessories.",
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <CategoriesPageView />
      </main>
      <Footer />
    </div>
  );
}
