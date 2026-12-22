import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import ReferAndEarnView from "./_components/ReferAndEarnView";

export const metadata: Metadata = {
  title: "Refer & Earn Rewards | BBQ K Shop",
  description:
    "Share your BBQ K Shop referral code to give friends ৳200 off their first Korean skincare order and earn ৳200 reward credit.",
};

export default function ReferAndEarnPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ReferAndEarnView />
      </main>
      <Footer />
    </div>
  );
}
