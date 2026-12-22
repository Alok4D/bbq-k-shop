import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import GlowAiView from "../glow-ai/_components/GlowAiView";

export const metadata: Metadata = {
  title: "Skin Quiz — Glow AI Routine Builder | BBQ K Shop",
  description:
    "Answer 6 quick questions about your skin type, concerns, sensitivity, and budget to receive a tailored K-beauty routine.",
};

export default function SkinQuizPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <GlowAiView />
      </main>
      <Footer />
    </div>
  );
}
