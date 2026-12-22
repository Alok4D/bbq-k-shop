import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "../../(landing)/_components/Footer";
import ProductsBanner from "../../products/_components/ProductsBanner";
import ProductsCatalogView from "../../products/_components/ProductsCatalogView";
import ProductsInfoSection from "../../products/_components/ProductsInfoSection";
import {
  SLUG_TO_SKIN_CARE_TITLE,
  SLUG_TO_SKIN_CONCERNS,
} from "../_components/skinCareData";

interface SkinCareDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SkinCareDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const title =
    SLUG_TO_SKIN_CARE_TITLE[slug.toLowerCase()] ?? "Skin Care Products";
  return {
    title: `${title} | BBQ K Shop — Authentic K-Beauty & Skincare`,
  };
}

export default async function SkinCareDetailPage({
  params,
}: SkinCareDetailPageProps) {
  const { slug } = await params;
  const normalized = slug.toLowerCase();
  const initialSkinConcerns = SLUG_TO_SKIN_CONCERNS[normalized];
  const bannerAlt =
    SLUG_TO_SKIN_CARE_TITLE[normalized] ??
    "Skin Care — Original Korean Products";

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <ProductsBanner alt={bannerAlt} />
        <ProductsCatalogView initialSkinConcerns={initialSkinConcerns} />
        <ProductsInfoSection />
      </main>
      <Footer />
    </div>
  );
}
