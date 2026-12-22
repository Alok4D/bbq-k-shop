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

const WHY_CHOOSE_LEFT = [
  "Formulated with clinically proven K-beauty actives for antioxidant protection",
  "Gentle daily care that helps maintain a healthy skin barrier",
  "Dermatologically tested and suitable for all skin types",
];

const WHY_CHOOSE_RIGHT = [
  "Trusted K-beauty product loved worldwide",
  "100% authentic product imported directly from Korea",
];

export default function ProductDetailsTabs({
  title,
  brand,
  skinConcerns,
}: ProductDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("description");

  return (
    <section className="mt-8 rounded-[12px] border-[3px] border-[#FF0080]/30 bg-white p-4 sm:mt-10 sm:p-[34px]">
      {/* Tab Headers (Figma 215:810) */}
      <div className="border-b border-[#333333]/16">
        <div
          role="tablist"
          aria-label="Product details"
          className="flex items-center gap-[22px] overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-[40px]"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 pb-[7px] text-[14.5px] font-medium leading-[1.4] transition-colors sm:text-[16px] ${
                  active
                    ? "text-[#FF0080] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-[30px] after:bg-[#FF0080]"
                    : "text-[#333333]/80 hover:text-[#FF0080]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Body (Figma 215:820) */}
      <div className="pt-[20px] text-[14px] font-normal leading-[1.6] text-[#333333]/80">
        {activeTab === "description" && (
          <div className="flex flex-col gap-[24px]">
            {/* About */}
            <div className="flex flex-col gap-[12px]">
              <h3 className="text-[16px] font-medium leading-[1.4] text-[#333333]">
                About
              </h3>
              <p className="max-w-[1166px] leading-[1.6] text-[#333333]/80">
                {title} by {brand} is a nourishing Korean beauty essential
                crafted to deeply hydrate, soften, and protect your skin.
                Specially formulated to address{" "}
                {skinConcerns.join(", ").toLowerCase()}, it helps repair and
                revitalize skin for a smooth, healthy glow.
              </p>
            </div>

            <div className="flex flex-col gap-[22px]">
              {/* Benefits */}
              <div className="flex flex-col gap-[14px]">
                <h3 className="text-[16px] font-medium leading-[1.4] text-[#333333]">
                  Benefits
                </h3>
                <ul className="flex flex-col gap-[12px]">
                  {BENEFITS.map((item) => (
                    <li key={item} className="flex items-start gap-[8px]">
                      <img
                        src="/images/products/benefit-check.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="mt-[1px] size-[20px] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why Choose */}
              <div className="flex flex-col gap-[14px]">
                <h3 className="text-[16px] font-medium leading-[1.4] text-[#333333]">
                  Why Choose {title}
                </h3>
                <div className="grid grid-cols-1 gap-[12px] md:max-w-[900px] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-x-[56px] lg:gap-x-[88px]">
                  <ul className="flex flex-col gap-[12px]">
                    {WHY_CHOOSE_LEFT.map((item) => (
                      <li key={item} className="flex items-start gap-[8px]">
                        <img
                          src="/images/products/benefit-check.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="mt-[1px] size-[20px] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-col gap-[12px]">
                    {WHY_CHOOSE_RIGHT.map((item) => (
                      <li key={item} className="flex items-start gap-[8px]">
                        <img
                          src="/images/products/benefit-check.svg"
                          alt=""
                          width={20}
                          height={20}
                          className="mt-[1px] size-[20px] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
    </section>
  );
}
