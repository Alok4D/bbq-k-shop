"use client";

import { useState } from "react";
import FaqTabPanel from "./tabs/FaqTabPanel";
import HowToUseTabPanel from "./tabs/HowToUseTabPanel";
import IngredientsTabPanel from "./tabs/IngredientsTabPanel";
import ReviewsTabPanel from "./tabs/ReviewsTabPanel";
import {
  BENEFITS,
  WHY_CHOOSE_LEFT,
  WHY_CHOOSE_RIGHT,
} from "./tabs/productTabData";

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
  { id: "reviews", label: "Reviews (214)" },
];

export default function ProductDetailsTabs({
  title,
  brand,
  skinConcerns,
}: ProductDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("description");

  return (
    <section className="mt-8 rounded-[12px] border-[3px] border-[#FF0080]/30 bg-white p-4 sm:mt-10 sm:p-[34px]">
      {/* Tab Headers (Figma 215:810 / 202:698 / 203:841 / 203:899 / 203:1094) */}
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

      {/* Tab Body */}
      <div className="pt-[24px] text-[14px] font-normal leading-[1.6] text-[#333333]/80">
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

        {activeTab === "ingredients" && <IngredientsTabPanel />}

        {activeTab === "how-to-use" && <HowToUseTabPanel />}

        {activeTab === "faq" && <FaqTabPanel productTitle={title} />}

        {activeTab === "reviews" && <ReviewsTabPanel />}
      </div>
    </section>
  );
}
