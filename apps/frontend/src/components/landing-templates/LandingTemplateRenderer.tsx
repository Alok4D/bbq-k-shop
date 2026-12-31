"use client";

import type {
  LandingTemplateId,
  LpProductOption,
  LpSectionItem,
} from "./landingTemplateTypes";
import TemplateModernV2 from "./TemplateModernV2";
import TemplateVariantA from "./TemplateVariantA";
import TemplateVariantB from "./TemplateVariantB";
import TemplateVariantC from "./TemplateVariantC";
import TemplateVariantD from "./TemplateVariantD";
import TemplateWireframe from "./TemplateWireframe";

interface LandingTemplateRendererProps {
  templateId: LandingTemplateId;
  product: LpProductOption;
  sections?: LpSectionItem[];
  previewMode?: "desktop" | "mobile";
}

export default function LandingTemplateRenderer({
  templateId,
  product,
  sections,
  previewMode,
}: LandingTemplateRendererProps) {
  switch (templateId) {
    case "wireframe":
      return (
        <TemplateWireframe
          product={product}
          sections={sections}
          previewMode={previewMode}
        />
      );
    case "modern-v2":
      return (
        <TemplateModernV2
          product={product}
          sections={sections}
          previewMode={previewMode}
        />
      );
    case "variant-a":
      return (
        <TemplateVariantA
          product={product}
          sections={sections}
          previewMode={previewMode}
        />
      );
    case "variant-b":
      return (
        <TemplateVariantB
          product={product}
          sections={sections}
          previewMode={previewMode}
        />
      );
    case "variant-c":
      return (
        <TemplateVariantC
          product={product}
          sections={sections}
          previewMode={previewMode}
        />
      );
    case "variant-d":
      return (
        <TemplateVariantD
          product={product}
          sections={sections}
          previewMode={previewMode}
        />
      );
  }
}
