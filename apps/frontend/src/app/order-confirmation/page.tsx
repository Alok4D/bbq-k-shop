import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import OrderConfirmationView from "./_components/OrderConfirmationView";

export const metadata: Metadata = {
  title: "Order Placed Successfully | BBQ K Shop",
  description:
    "Your BBQ K Shop order has been placed. View your order summary or complete an optional advance payment.",
};

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#FDF8FB]">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <OrderConfirmationView />
      </main>
      <Footer />
    </div>
  );
}
