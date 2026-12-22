import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import FaqPageView from "./_components/FaqPageView";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | BBQ K Shop",
  description:
    "Answers to common questions about product authenticity, Cash on Delivery, shipping charges, returns, and Glow AI consultations at BBQ K Shop.",
};

export default function FaqPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="FAQ"
      badge="Help Center"
      titlePrefix="Frequently Asked"
      titleHighlight="Questions"
      subtitle="Everything you need to know about ordering authentic K-Beauty products, delivery across Bangladesh, and our 7-day support guarantee."
    >
      <FaqPageView />
    </InfoPageShell>
  );
}
