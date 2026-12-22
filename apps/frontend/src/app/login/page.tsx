import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../(landing)/_components/Footer";
import AuthPageView from "./_components/AuthPageView";

export const metadata: Metadata = {
  title: "Log In / Sign Up | BBQ K Shop",
  description:
    "Sign in or create your BBQ K Shop account to manage wishlists, order tracking, and exclusive skincare rewards.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <AuthPageView />
      </main>
      <Footer />
    </div>
  );
}
