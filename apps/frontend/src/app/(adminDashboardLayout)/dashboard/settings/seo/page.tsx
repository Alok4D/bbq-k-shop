"use client";

import { useState, type FormEvent } from "react";
import { Check, Globe } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export default function AdminSeoSettingsPage() {
  const [siteTitle, setSiteTitle] = useState(
    "BBQ K Shop — Authentic K-Beauty & Skincare in Bangladesh",
  );
  const [metaDescription, setMetaDescription] = useState(
    "Shop 100% genuine Korean skincare and beauty products in Bangladesh — cleansers, serums, sunscreens & more.",
  );
  const [keywords, setKeywords] = useState(
    "korean skincare bangladesh, k-beauty, cosrx, sunscreen, serum, bbq k shop",
  );
  const [ogImage, setOgImage] = useState("/images/og-cover.png");
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("SEO settings updated successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="SEO Settings"
        subtitle="Manage default search engine metadata and social sharing preview."
        showControls={false}
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
      >
        <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
          <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
            <Globe className="size-4" />
          </span>
          <div>
            <h2 className="text-[15.5px] font-semibold text-[#292129]">
              Global Search Metadata
            </h2>
            <p className="text-[12.5px] text-[#6B616B]">
              Used as fallback metadata across storefront pages.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="seo-title"
            className="text-[13px] font-medium text-[#292129]"
          >
            Default Meta Title
          </label>
          <input
            id="seo-title"
            type="text"
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            required
            className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="seo-desc"
            className="text-[13px] font-medium text-[#292129]"
          >
            Meta Description
          </label>
          <textarea
            id="seo-desc"
            rows={3}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            required
            className="rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] py-[10px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="seo-keywords"
            className="text-[13px] font-medium text-[#292129]"
          >
            Keywords (comma separated)
          </label>
          <input
            id="seo-keywords"
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="seo-og"
            className="text-[13px] font-medium text-[#292129]"
          >
            Open Graph (OG) Image URL
          </label>
          <input
            id="seo-og"
            type="text"
            value={ogImage}
            onChange={(e) => setOgImage(e.target.value)}
            className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save SEO Settings
          </button>
        </div>
      </form>
    </div>
  );
}
