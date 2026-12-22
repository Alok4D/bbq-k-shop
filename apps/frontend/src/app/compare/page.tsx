import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import ComparePageView from "./_components/ComparePageView";

export const metadata: Metadata = {
  title: "Compare Products | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Compare up to 4 Korean skincare and beauty products side by side — price, skin type, targets, and usage.",
};

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ComparePageView />
      </main>
      <Footer />
    </div>
  );
}
