import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import CheckoutPage from "../checkout/_components/CheckoutPage";

export const metadata: Metadata = {
  title: "Shopping Cart | BBQ K Shop — Authentic K-Beauty",
  description:
    "Review your BBQ K Shop bag, apply coupon or referral codes, and complete your Cash on Delivery order.",
};

export default function CartRoutePage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <CheckoutPage />
      </main>
      <Footer />
    </div>
  );
}
