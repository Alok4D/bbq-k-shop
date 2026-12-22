"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { FAQ_CATEGORIES, GENERAL_FAQS } from "./faqData";

export default function FaqPageView() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof FAQ_CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(GENERAL_FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return GENERAL_FAQS.filter((item) => {
      const categoryMatch =
        selectedCategory === "All" || item.category === selectedCategory;
      const queryMatch =
        !normalized ||
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized);
      return categoryMatch && queryMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {/* Search + Category Filter Pills */}
      <div className="flex flex-col gap-4 rounded-[16px] border border-[#E7DEE3] bg-white p-4 sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#8A7A82]" />
          <input
            id="faq-search-input"
            name="faqSearch"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. delivery, COD, authentic, refund)..."
            aria-label="Search FAQ"
            className="h-[46px] w-full rounded-full border border-[#E7DEE3] bg-[#FFF9FC] pr-4 pl-10 text-[14px] text-[#292129] placeholder:text-[#8A7A82] outline-none transition-colors focus:border-[#FF0080] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FAQ_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[#FF0080] text-white"
                    : "bg-[#FDF2F7] text-[#333333] hover:bg-[#FFE6F2] hover:text-[#FF0080]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion List */}
      <div className="overflow-hidden rounded-[16px] border border-[#E7DEE3] bg-white px-5 sm:px-7">
        {filteredFaqs.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-[16px] font-medium text-[#292129]">
              No matching questions found
            </p>
            <p className="mt-1 text-[13.5px] text-[#52454D]">
              Try another keyword or switch back to All categories.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E7DEE3]">
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left sm:py-5"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-[11.5px] font-semibold uppercase tracking-wide text-[#FF0080]">
                        {item.category}
                      </span>
                      <span className="text-[15px] font-medium text-[#292129] sm:text-[16px]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`size-5 shrink-0 text-[#52454D] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FF0080]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="max-w-[820px] pb-5 text-[14px] leading-[1.65] text-[#52454D]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
