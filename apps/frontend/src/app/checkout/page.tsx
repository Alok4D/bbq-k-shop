import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import CheckoutPage from "./_components/CheckoutPage";

export const metadata: Metadata = {
  title: "Checkout | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Complete your BBQ K Shop order with Cash on Delivery across Bangladesh.",
};

export default function CheckoutRoutePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <CheckoutPage />
      </main>
      <Footer />
    </div>
  );
}
