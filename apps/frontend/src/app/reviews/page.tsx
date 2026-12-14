import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import ReviewsPageView from "./_components/ReviewsPageView";

export const metadata: Metadata = {
  title: "Customer Reviews | BBQ K Shop — Loved by Our Customers",
  description:
    "Read verified customer reviews and skincare feedback on authentic Korean skincare from shoppers across Bangladesh.",
};

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <ReviewsPageView />
      </main>
      <Footer />
    </div>
  );
}
