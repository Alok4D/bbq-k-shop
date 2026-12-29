"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ReportHeader from "../_components/ReportHeader";
import { ReportKpiGrid } from "../_components/ReportKpiCard";
import { PRODUCT_REPORT_ROWS } from "../_components/reportsData";

export default function ProductReportPage() {
  const [category, setCategory] = useState("All Categories");

  const filtered =
    category === "All Categories"
      ? PRODUCT_REPORT_ROWS
      : PRODUCT_REPORT_ROWS.filter((r) => r.category === category);

  return (
    <div className="flex w-full min-w-0 flex-col gap-[20px]">
      <ReportHeader />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
        <div>
          <h2 className="text-[17px] font-semibold text-[#292129]">
            Product Report
          </h2>
          <p className="text-[12px] text-[#9E8C99]">
            Product Wise Summary · November 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-[38px] cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3 pr-9 font-medium"
            >
              {["All Categories", "Cleanser", "Hair Care", "Lip Care", "Essence", "Serum", "Toner"].map(
                (opt) => (
                  <option key={opt}>{opt}</option>
                ),
              )}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-[#6B616B]" />
          </div>

          <span className="text-[#6B616B]">Start Date</span>
          <input
            type="date"
            defaultValue="2026-11-01"
            className="h-[38px] rounded-[8px] border border-[#E7DEE3] px-3"
          />
          <span className="text-[#6B616B]">End Date</span>
          <input
            type="date"
            defaultValue="2026-11-30"
            className="h-[38px] rounded-[8px] border border-[#E7DEE3] px-3"
          />
        </div>
      </div>

      <ReportKpiGrid
        items={[
          { label: "Total Revenue", value: "৳ 24,86,300", sub: "18,420 orders", icon: "trend", bg: "#EFF6FF", color: "#2E90FA" },
          { label: "Units Sold", value: "20,630", sub: "1.12 units per order", icon: "delivered", bg: "#ECFDF3", color: "#2FA84F" },
          { label: "Top Product", value: "COSRX Cleanser", sub: "214 units sold", icon: "cart", bg: "#FFF8E8", color: "#F59E0B" },
          { label: "Products Sold", value: "1,486", sub: "of 2,348 in catalogue", icon: "tag", bg: "#F2EEFF", color: "#7C5CFF" },
        ]}
      />

      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="px-[20px] py-[16px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Product Wise Summary
          </h2>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-y border-[#F0E7EC] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                <th className="px-[20px] py-[12px]">Category</th>
                <th className="px-3 py-[12px]">SKU</th>
                <th className="px-3 py-[12px]">Product Details</th>
                <th className="px-3 py-[12px] text-right">Total Quantity</th>
                <th className="px-3 py-[12px] text-right">Price</th>
                <th className="px-[20px] py-[12px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
              {filtered.map((row) => (
                <tr key={row.sku} className="hover:bg-[#FCF8FA]">
                  <td className="whitespace-nowrap px-[20px] py-[14px] text-[#292129]">
                    {row.category}
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] font-medium text-[#292129]">
                    {row.sku}
                  </td>
                  <td className="px-3 py-[14px]">
                    <p className="font-semibold text-[#292129]">{row.name}</p>
                    <p className="text-[11.5px] text-[#9E8C99]">{row.meta}</p>
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-right font-semibold text-[#292129]">
                    {row.qty}
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-right">
                    <p className="font-semibold text-[#292129]">{row.price}</p>
                    <p className="text-[11.5px] text-[#9E8C99]">
                      {row.unitPrice}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-[20px] py-[14px] text-right">
                    <button
                      type="button"
                      className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-3 text-[12px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                    >
                      Actions
                      <ChevronDown className="size-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E7DEE3] px-[20px] py-[12px] text-[12px] text-[#6B616B]">
          Showing 1–{filtered.length} of 1,486 products · Total revenue ৳ 24,86,300
        </div>
      </section>
    </div>
  );
}
