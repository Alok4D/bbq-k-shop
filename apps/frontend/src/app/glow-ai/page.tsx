import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import GlowAiView from "./_components/GlowAiView";

export const metadata: Metadata = {
  title: "Glow AI — Your Personal Skin Advisor | BBQ K Shop",
  description:
    "Take the 6-step Glow AI skin quiz to get a personalised K-beauty skincare routine tailored to your skin type, concerns, and budget.",
};

export default function GlowAiPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <GlowAiView />
      </main>
      <Footer />
    </div>
  );
}
