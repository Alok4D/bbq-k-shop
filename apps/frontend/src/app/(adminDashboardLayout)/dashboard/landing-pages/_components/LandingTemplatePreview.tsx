"use client";

import { useState } from "react";
import { Maximize2, Monitor, Smartphone } from "lucide-react";
import LandingTemplateRenderer from "@/components/landing-templates/LandingTemplateRenderer";
import type {
  LandingTemplateId,
  LpProductOption,
  LpSectionItem,
} from "./landingPagesData";

interface LandingTemplatePreviewProps {
  templateId: LandingTemplateId;
  templateName: string;
  product: LpProductOption;
  slug: string;
  sections?: LpSectionItem[];
  onOpenFullScreen: () => void;
}

export default function LandingTemplatePreview({
  templateId,
  templateName,
  product,
  slug,
  sections,
  onOpenFullScreen,
}: LandingTemplatePreviewProps) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex flex-wrap items-center justify-between gap-[10px]">
        <div className="flex flex-wrap items-center gap-[10px]">
          <p className="text-[13.5px] font-semibold text-[#292129]">
            {templateName} live preview
          </p>

          <div className="inline-flex rounded-full bg-[#F5EDF1] p-[3px] text-[11.5px] font-semibold">
            <button
              type="button"
              onClick={() => setDevice("desktop")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-[12px] py-[4px] transition-colors ${
                device === "desktop"
                  ? "bg-[#FF0080] text-white"
                  : "text-[#6B616B] hover:text-[#292129]"
              }`}
            >
              <Monitor className="size-3" /> Desktop
            </button>
            <button
              type="button"
              onClick={() => setDevice("mobile")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-[12px] py-[4px] transition-colors ${
                device === "mobile"
                  ? "bg-[#FF0080] text-white"
                  : "text-[#6B616B] hover:text-[#292129]"
              }`}
            >
              <Smartphone className="size-3" /> Mobile
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenFullScreen}
          className="inline-flex h-[30px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#E7DEE3] bg-white px-2.5 text-[11.5px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
        >
          <Maximize2 className="size-3" /> Full Screen
        </button>
      </div>

      {/* Scrollable Browser Frame Preview */}
      <div
        className={`mx-auto w-full overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white shadow-sm transition-all duration-200 ${
          device === "mobile" ? "max-w-[360px]" : "max-w-full"
        }`}
      >
        {/* Browser Chrome */}
        <div className="flex items-center gap-2 border-b border-[#F0E7EC] bg-[#FAF4F7] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#FF5F56]" />
            <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="size-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <div className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-0.5 text-[11px] text-[#6B616B]">
            bbqkshop.com/landing/{slug || "product"}
          </div>
        </div>

        {/* Real Template Rendered Inside Scrollable Viewport */}
        <div className="max-h-[540px] overflow-y-auto">
          <LandingTemplateRenderer
            templateId={templateId}
            product={product}
            sections={sections}
            previewMode={device}
          />
        </div>
      </div>
    </div>
  );
}
