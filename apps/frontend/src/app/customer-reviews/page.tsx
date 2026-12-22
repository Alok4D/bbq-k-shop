import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import ReviewsPageView from "../reviews/_components/ReviewsPageView";

export const metadata: Metadata = {
  title: "Customer Reviews | BBQ K Shop — Loved by Our Customers",
  description:
    "Browse verified customer reviews on BBQ K Shop authentic Korean beauty products.",
};

export default function CustomerReviewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ReviewsPageView />
      </main>
      <Footer />
    </div>
  );
}
