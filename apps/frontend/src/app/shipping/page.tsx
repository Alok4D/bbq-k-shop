import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import ShippingPageView from "./_components/ShippingPageView";

export const metadata: Metadata = {
  title: "Shipping & Delivery | BBQ K Shop",
  description:
    "Fast nationwide Cash on Delivery shipping across Dhaka and all 64 districts of Bangladesh from BBQ K Shop.",
};

export default function ShippingPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="Shipping & Delivery"
      badge="Nationwide COD"
      titlePrefix="Shipping &"
      titleHighlight="Delivery"
      subtitle="Fast, reliable courier delivery across Bangladesh — ৳80 inside Dhaka (1–2 business days) and ৳150 outside Dhaka (2–4 business days)."
    >
      <ShippingPageView />
    </InfoPageShell>
  );
}
