"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import LandingTemplateRenderer from "@/components/landing-templates/LandingTemplateRenderer";
import {
  INITIAL_LANDING_PAGES,
  LP_PRODUCTS,
  loadLandingPages,
  type LandingPageRecord,
} from "@/components/landing-templates/landingTemplateTypes";

export default function PublicLandingPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const [record, setRecord] = useState<LandingPageRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const pages = loadLandingPages();
    const found =
      pages.find((p) => p.slug === slug) ??
      INITIAL_LANDING_PAGES.find((p) => p.slug === slug) ??
      pages[0] ??
      INITIAL_LANDING_PAGES[0]!;
    setRecord(found);
    setLoaded(true);
  }, [slug]);

  if (!loaded || !record) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF5FA] text-[14px] text-[#6B616B]">
        Loading landing page…
      </div>
    );
  }

  const product =
    LP_PRODUCTS.find((p) => p.id === record.productId) ?? LP_PRODUCTS[0]!;

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <LandingTemplateRenderer
        templateId={record.templateId}
        product={product}
        sections={record.sections}
      />
    </main>
  );
}
