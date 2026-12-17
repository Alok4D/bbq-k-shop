import type { Metadata } from "next";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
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
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />
      <main>
        <AppointmentPageView />
      </main>
      <Footer />
    </div>
  );
}
