"use client";

import { useState } from "react";
import type { LpProductOption, LpSectionItem } from "./landingPagesData";

interface LandingTemplatePreviewProps {
  templateName: string;
  product: LpProductOption;
  slug: string;
  aboutSection?: LpSectionItem;
}

export default function LandingTemplatePreview({
  templateName,
  product,
  slug,
  aboutSection,
}: LandingTemplatePreviewProps) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const eyebrow = aboutSection?.eyebrow || "WHY YOU'LL LOVE IT";
  const heading = aboutSection?.heading || "Made for Bangladeshi skin & weather";
  const description =
    aboutSection?.description ||
    "Honey & macadamia oil soak in fast, keep skin soft for 48 hours and never feel sticky — even in Dhaka humidity.";
  const benefits = aboutSection?.benefits?.length
    ? aboutSection.benefits
    : ["Deep moisture", "Non-sticky", "500 ml value size"];

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex flex-wrap items-center gap-[10px]">
        <p className="text-[13.5px] font-semibold text-[#292129]">
          {templateName} preview
        </p>

        <div className="inline-flex rounded-full bg-[#F5EDF1] p-[3px] text-[11.5px] font-semibold">
          {(["desktop", "mobile"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setDevice(mode)}
              className={`cursor-pointer rounded-full px-[12px] py-[4px] capitalize transition-colors ${
                device === mode
                  ? "bg-[#FF0080] text-white"
                  : "text-[#6B616B] hover:text-[#292129]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Browser Frame Preview */}
      <div
        className={`mx-auto w-full overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white shadow-sm transition-all duration-200 ${
          device === "mobile" ? "max-w-[320px]" : "max-w-full"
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

        {/* Hero Preview */}
        <div
          className={`grid gap-4 p-4 ${
            device === "mobile" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          <div className="overflow-hidden rounded-[10px] bg-[#FCE7F1]">
            <img
              src={product.image}
              alt={product.name}
              width={260}
              height={180}
              className="h-[170px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-2.5">
            <h3 className="text-[15px] font-semibold leading-snug text-[#292129]">
              Deep moisture, zero stickiness.
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-[16px] font-semibold text-[#FF0080]">
                ৳{product.price.toLocaleString()}
              </span>
              <span className="text-[12px] text-[#9E8C99] line-through">
                ৳{product.regularPrice.toLocaleString()}
              </span>
            </div>
            <div className="rounded-[8px] bg-[#FF0080] py-2 text-center text-[12px] font-semibold text-white">
              Order Now — ৳{product.price.toLocaleString()}
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#292129]">
              <span>500 ml</span>
              <span>48 hrs</span>
              <span>4.8/5</span>
            </div>
          </div>
        </div>

        {/* About Preview */}
        <div className="border-t border-[#F0E7EC] px-4 py-3.5">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#FF0080]">
            {eyebrow}
          </p>
          <p className="mt-1 text-[14px] font-semibold text-[#292129]">
            {heading}
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-[#6B616B]">
            {description}
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {benefits.slice(0, 3).map((b, idx) => (
              <span
                key={`${b}-${idx}`}
                className="truncate rounded-md bg-[#FAF4F7] px-2 py-1 text-center text-[10.5px] font-medium text-[#292129]"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
