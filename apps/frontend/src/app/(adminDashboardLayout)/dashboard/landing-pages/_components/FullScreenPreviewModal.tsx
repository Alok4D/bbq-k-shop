"use client";

import { useEffect, useState } from "react";
import { Monitor, Smartphone, X } from "lucide-react";
import LandingTemplateRenderer from "@/components/landing-templates/LandingTemplateRenderer";
import {
  LP_TEMPLATES,
  type LandingTemplateId,
  type LpProductOption,
  type LpSectionItem,
} from "./landingPagesData";

interface FullScreenPreviewModalProps {
  open: boolean;
  onClose: () => void;
  templateId: LandingTemplateId;
  onSelectTemplate?: (id: LandingTemplateId) => void;
  product: LpProductOption;
  sections?: LpSectionItem[];
  slug: string;
}

export default function FullScreenPreviewModal({
  open,
  onClose,
  templateId,
  onSelectTemplate,
  product,
  sections,
  slug,
}: FullScreenPreviewModalProps) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-[#1F171C]/95 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Full screen template preview"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#292129] px-4 py-3 text-white sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {LP_TEMPLATES.map((tpl) => {
            const active = tpl.id === templateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onSelectTemplate?.(tpl.id)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                  active
                    ? "bg-[#FF0080] text-white"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                }`}
              >
                {tpl.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden text-[11.5px] text-white/60 md:inline">
            /landing/{slug || "product"}
          </span>

          <div className="inline-flex rounded-full bg-white/10 p-0.5 text-[11.5px] font-semibold">
            <button
              type="button"
              onClick={() => setDevice("desktop")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 ${
                device === "desktop"
                  ? "bg-[#FF0080] text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <Monitor className="size-3.5" /> Desktop
            </button>
            <button
              type="button"
              onClick={() => setDevice("mobile")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 ${
                device === "mobile"
                  ? "bg-[#FF0080] text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              <Smartphone className="size-3.5" /> Mobile
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full screen preview"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Viewport */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-6">
        <div
          className={`mx-auto overflow-hidden rounded-[14px] bg-white shadow-2xl transition-all duration-200 ${
            device === "mobile" ? "max-w-[390px]" : "max-w-[1320px]"
          }`}
        >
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
