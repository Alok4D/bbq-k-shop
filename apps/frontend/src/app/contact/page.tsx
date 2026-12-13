import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import ContactPageView from "./_components/ContactPageView";

export const metadata: Metadata = {
  title: "Contact Us | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Questions about an order, a product, or your skin? Send us a message or visit one of our BBQ K Shop stores.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FBF5F8]">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <ContactPageView />
      </main>
      <Footer />
    </div>
  );
}
