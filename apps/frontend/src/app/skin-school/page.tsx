import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import SkinSchoolView from "./_components/SkinSchoolView";

export const metadata: Metadata = {
  title: "Skin School | BBQ K Shop — Learn & Glow",
  description:
    "A free skincare handbook from BBQ K Shop: learn about acne, pores, pigmentation, ingredients, and K-beauty routines in English and Bangla.",
};

export default function SkinSchoolPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <SkinSchoolView />
      </main>
      <Footer />
    </div>
  );
}
