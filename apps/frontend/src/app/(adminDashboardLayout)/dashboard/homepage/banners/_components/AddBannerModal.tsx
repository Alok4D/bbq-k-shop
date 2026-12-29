"use client";

import { useEffect, useState } from "react";
import { AlertCircle, Image as ImageIcon, Link2, UploadCloud, X } from "lucide-react";

export interface BannerCardItem {
  id: string;
  order: number;
  title: string;
  url: string;
  image: string;
}

interface AddBannerModalProps {
  open: boolean;
  initial?: BannerCardItem | null;
  onClose: () => void;
  onSave: (banner: BannerCardItem) => void;
}

export default function AddBannerModal({
  open,
  initial,
  onClose,
  onSave,
}: AddBannerModalProps) {
  const [redirectUrl, setRedirectUrl] = useState("");
  const [title, setTitle] = useState("");
  const [ctaName, setCtaName] = useState("Shop now");
  const [description, setDescription] = useState("");
  const [displayOrder, setDisplayOrder] = useState("0");
  const [altText, setAltText] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [keywords, setKeywords] = useState("");

  useEffect(() => {
    if (open) {
      setRedirectUrl(initial?.url ?? "");
      setTitle(initial?.title ?? "");
      setCtaName("Shop now");
      setDescription("");
      setDisplayOrder(String(initial?.order ?? 0));
      setAltText("");
      setMetaTitle("");
      setMetaDesc("");
      setKeywords("");
    }
  }, [open, initial]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id ?? `bn-${Date.now()}`,
      order: Number(displayOrder) || 0,
      title: title.trim() || "New Carousel Banner",
      url: redirectUrl.trim() || "https://bbqkshop.com/",
      image: initial?.image ?? "/images/banner-img/right-top-banner.png",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={initial ? "Edit Main Carousel Banner" : "Add Main Carousel Banner"}
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[760px] overflow-y-auto rounded-[16px] bg-white p-[24px] shadow-2xl sm:p-[28px]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF0080]">
              New Banner
            </p>
            <div className="mt-0.5 flex items-center gap-2">
              <h2 className="text-[20px] font-semibold text-[#292129]">
                {initial ? "Edit Main Carousel Banner" : "Add Main Carousel Banner"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#E7DEE3] text-[#6B616B] hover:text-[#292129]"
              >
                <X className="size-3.5" />
              </button>
            </div>
            <p className="mt-0.5 text-[12.5px] text-[#6B616B]">
              Upload an image and set where visitors go when they click it.
            </p>
          </div>
        </div>

        <div className="mt-[20px] flex flex-col gap-[18px]">
          {/* Banner Image */}
          <div className="flex flex-col gap-[10px] rounded-[12px] border border-[#E7DEE3] p-[16px]">
            <div className="flex items-center gap-2.5">
              <span className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#FFE6F2] text-[#FF0080]">
                <ImageIcon className="size-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-[#292129]">
                  Banner Image <span className="text-[#F04438]">*</span>
                </p>
                <p className="text-[11.5px] text-[#9E8C99]">
                  JPG, PNG or WebP · 1280 × 520 px · Max 500 KB
                </p>
              </div>
            </div>

            <p className="text-[11.5px] leading-snug text-[#6B616B]">
              1280 × 520 px — this exact size is never cropped, on any device or
              in any banner variant. Other sizes are cropped from the centre.
            </p>

            <button
              type="button"
              className="h-[34px] cursor-pointer self-start rounded-[8px] border border-[#C7B8C1] bg-white px-3.5 text-[12px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Choose From Existing Media
            </button>

            <div className="flex flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-[#F2B8D3] bg-[#FFF5F9] px-4 py-8 text-center">
              <UploadCloud className="size-6 text-[#9E8C99]" />
              <p className="text-[12.5px] text-[#6B616B]">
                Drag &amp; Drop or Click to Upload
              </p>
            </div>
          </div>

          {/* Redirect URL */}
          <div className="flex flex-col gap-[10px] rounded-[12px] border border-[#E7DEE3] p-[16px]">
            <div className="flex items-center gap-2.5">
              <span className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#FFE6F2] text-[#FF0080]">
                <Link2 className="size-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-[#292129]">
                  Redirect URL <span className="text-[#F04438]">*</span>
                </p>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Where users land when they click the banner
                </p>
              </div>
            </div>

            <input
              type="text"
              value={redirectUrl}
              onChange={(e) => setRedirectUrl(e.target.value)}
              placeholder="https://yoursite.com/collection/summer-sale"
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          {/* Title & CTA */}
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Title
              </span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Shown on the hero banner"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                CTA name
              </span>
              <input
                value={ctaName}
                onChange={(e) => setCtaName(e.target.value)}
                placeholder="Shop now"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Description
            </span>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short line under the title"
              className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3.5 py-2.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          {/* Optional SEO */}
          <div className="flex flex-col gap-[14px] border-t border-[#F0E7EC] pt-[16px]">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
              Optional — Display &amp; SEO
            </p>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Display Order
                </span>
                <input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Image Alt Text
                </span>
                <input
                  value={altText}
                  maxLength={125}
                  onChange={(e) => setAltText(e.target.value)}
                  placeholder="Describe the banner image"
                  className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
            </div>

            {!altText && (
              <p className="flex items-center gap-1.5 text-[11.5px] text-[#F04438]">
                <AlertCircle className="size-3.5 shrink-0" />
                Missing — needed for Google Images and screen readers{" "}
                <span className="ml-1 text-[#9E8C99]">{altText.length}/125</span>
              </p>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Meta Title
              </span>
              <input
                value={metaTitle}
                maxLength={60}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Summer sale banner"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
              <span className="flex items-center gap-1.5 text-[11.5px] text-[#F04438]">
                <AlertCircle className="size-3.5 shrink-0" />
                Missing — Google will make up its own title{" "}
                <span className="ml-1 text-[#9E8C99]">{metaTitle.length}/60</span>
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Meta Description
              </span>
              <textarea
                rows={2}
                value={metaDesc}
                maxLength={160}
                onChange={(e) => setMetaDesc(e.target.value)}
                placeholder="Short description for search engines"
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3.5 py-2.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
              <span className="flex items-center gap-1.5 text-[11.5px] text-[#D97706]">
                <AlertCircle className="size-3.5 shrink-0" />
                Missing — Google will pick text from the page{" "}
                <span className="ml-1 text-[#9E8C99]">{metaDesc.length}/160</span>
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Keywords
              </span>
              <input
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="sale, summer, discount"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
              <span className="text-[11px] text-[#9E8C99]">
                Optional — Google ignores meta keywords; Bing and others may use
                them
              </span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E7EC] pt-[16px]">
          <p className="text-[11.5px] text-[#9E8C99]">
            Required: Banner image · Redirect URL
          </p>
          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={onClose}
              className="h-[40px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[40px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
            >
              {initial ? "Save Banner" : "Create Banner"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
