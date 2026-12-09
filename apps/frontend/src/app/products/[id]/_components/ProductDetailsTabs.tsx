"use client";

import { useState } from "react";

type DetailTab = "description" | "ingredients" | "how-to-use" | "faq" | "reviews";

interface ProductDetailsTabsProps {
  title: string;
  brand: string;
  skinConcerns: string[];
}

const TABS: { id: DetailTab; label: string }[] = [
  { id: "description", label: "Description" },
  { id: "ingredients", label: "Ingredients" },
  { id: "how-to-use", label: "How to Use" },
  { id: "faq", label: "FAQ" },
  { id: "reviews", label: "Reviews (0)" },
];

const BENEFITS = [
  "Provides intense hydration and nourishment for dry, dull skin",
  "Softens and smooths rough texture for a healthy glow",
  "Supports overnight skin barrier repair and moisture retention",
  "Infused with gentle Korean botanicals and antioxidants",
  "Lightweight, fast-absorbing formula suitable for daily use",
];

const WHY_CHOOSE = [
  "Formulated with clinically proven K-beauty actives for skin protection",
  "Trusted Korean skincare brand loved worldwide",
  "Dermatologically tested and suitable for all skin types",
  "100% original product imported directly from Korea",
];

export default function ProductDetailsTabs({
  title,
  brand,
  skinConcerns,
}: ProductDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("description");

  return (
    <div className="mt-8 rounded-[16px] border border-[#FF0080]/30 bg-white p-5 sm:mt-10 sm:p-8">
      {/* Tab Headers */}
      <div className="flex flex-wrap gap-5 border-b border-[#333333]/12 sm:gap-8">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3.5 text-[14px] font-medium transition-colors sm:text-[16px] ${
                active
                  ? "text-[#FF0080] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#FF0080]"
                  : "text-[#333333]/75 hover:text-[#FF0080]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="pt-6 text-[14px] font-normal leading-[1.65] text-[#333333]/80 sm:text-[15px]">
        {activeTab === "description" && (
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="mb-2 text-[16px] font-medium text-[#333333]">
                About
              </h3>
              <p>
                {title} by {brand} is a nourishing Korean beauty essential
                crafted to deeply hydrate, soften, and protect your skin.
                Specially formulated to address{" "}
                {skinConcerns.join(", ").toLowerCase()}, it leaves your skin
                feeling refreshed, smooth, and naturally radiant.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-[16px] font-medium text-[#333333]">
                Benefits
              </h3>
              <ul className="flex flex-col gap-2.5">
                {BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <img
                      src="/images/products/pink-flash.svg"
                      alt=""
                      className="mt-1 size-[16px] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[16px] font-medium text-[#333333]">
                Why Choose {title}
              </h3>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-x-8">
                {WHY_CHOOSE.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <img
                      src="/images/products/pink-flash.svg"
                      alt=""
                      className="mt-1 size-[16px] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "ingredients" && (
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-medium text-[#333333]">
              Key Ingredients
            </h3>
            <p>
              Water, Glycerin, Butylene Glycol, Niacinamide, Panthenol,
              Centella Asiatica Extract, Sodium Hyaluronate, Honey Extract,
              Macadamia Ternifolia Seed Oil, Allantoin, Tocopherol (Vitamin E).
            </p>
          </div>
        )}

        {activeTab === "how-to-use" && (
          <div className="flex flex-col gap-3">
            <h3 className="text-[16px] font-medium text-[#333333]">
              How to Use
            </h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Cleanse your skin thoroughly and pat dry with a soft towel.</li>
              <li>
                Take an appropriate amount and apply evenly over the target
                area.
              </li>
              <li>
                Gently massage or pat until fully absorbed into the skin.
              </li>
              <li>Use daily morning and evening for best results.</li>
            </ol>
          </div>
        )}

        {activeTab === "faq" && (
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-medium text-[#333333]">
                Is this product 100% authentic?
              </p>
              <p className="mt-1">
                Yes! Every product at BBQ K Shop is 100% genuine and sourced
                directly from authorized Korean distributors.
              </p>
            </div>
            <div>
              <p className="font-medium text-[#333333]">
                How long does delivery take?
              </p>
              <p className="mt-1">
                Inside Dhaka delivery takes 1–2 business days, and outside
                Dhaka takes 2–4 business days with Cash on Delivery available.
              </p>
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="py-4 text-center">
            <p className="text-[16px] font-medium text-[#333333]">
              No customer reviews yet
            </p>
            <p className="mt-1 text-[14px] text-[#333333]/70">
              Be the first to share your experience with {title}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
