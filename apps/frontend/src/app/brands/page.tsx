import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import BrandsPageView from "./_components/BrandsPageView";

export const metadata: Metadata = {
  title: "Our Brands | BBQ K Shop — Authentic Korean Skincare",
  description:
    "Explore authentic Korean beauty and derm skincare brands including COSRX, ANUA, Beauty of Joseon, SKIN1004, Medicube, Jumiso, Kundal, and Laneige.",
};

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <BrandsPageView />
      </main>
      <Footer />
    </div>
  );
}
