import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import AppointmentPageView from "./_components/AppointmentPageView";

export const metadata: Metadata = {
  title: "Skincare Consultation Form — Book Appointment | BBQ K Shop",
  description:
    "Book a personalized 1-on-1 skincare consultation with our BBQ K Shop beauty experts.",
};

export default function AppointmentPage() {
  return (
    <div className="min-h-screen bg-[#FDF8FA]">
      <SiteHeader />
      <main>
        <AppointmentPageView />
      </main>
      <Footer />
    </div>
  );
}
