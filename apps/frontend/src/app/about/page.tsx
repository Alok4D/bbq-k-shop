import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import AboutPageView from "./_components/AboutPageView";

export const metadata: Metadata = {
  title: "About Us | BBQ K Shop — Authentic K-Beauty & Skincare",
  description:
    "Learn about BBQ K Shop's mission to bring 100% genuine Korean skincare and beauty products to shoppers across Bangladesh.",
};

export default function AboutPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="About Us"
      badge="100% Authentic K-Beauty"
      titlePrefix="About"
      titleHighlight="BBQ K Shop"
      subtitle="Authentic Korean skincare and beauty formulas curated specifically for Bangladeshi skin types, delivered nationwide with trusted guidance."
    >
      <AboutPageView />
    </InfoPageShell>
  );
}
