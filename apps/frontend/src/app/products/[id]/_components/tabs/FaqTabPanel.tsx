"use client";

import { useState } from "react";
import { buildFaqItems } from "./productTabData";

interface FaqTabPanelProps {
  productTitle: string;
}

export default function FaqTabPanel({ productTitle }: FaqTabPanelProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqItems = buildFaqItems(productTitle);

  return (
    <div className="flex flex-col gap-[20px] sm:gap-[24px]">
      <h3 className="text-[18px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
        Frequently Asked Questions
      </h3>

      <div className="w-full divide-y divide-[#333333]/16 border-b border-[#333333]/16">
        {faqItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="bg-white">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-[16px] text-left sm:py-[20px]"
              >
                <span className="text-[15px] font-medium leading-[1.4] text-[#333333] sm:text-[16px]">
                  {item.question}
                </span>
                <span className="flex size-[24px] shrink-0 items-center justify-center">
                  <img
                    src="/images/products/faq-arrow-down.svg"
                    alt=""
                    width={16}
                    height={9}
                    className={`h-[8.5px] w-[15.5px] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </span>
              </button>

              {isOpen && (
                <p className="max-w-[753px] pb-[16px] text-[13.5px] font-normal leading-[1.4] text-[#333333]/80 sm:text-[14px]">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
