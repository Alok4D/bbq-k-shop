"use client";

import ReportComboChart from "../_components/ReportComboChart";
import ReportHeader from "../_components/ReportHeader";
import { ReportKpiGrid } from "../_components/ReportKpiCard";
import { PROFIT_LOSS_ROWS } from "../_components/reportsData";

const WEEKLY_PROFIT_CHART = [
  { label: "Week 1", bar: 82, line: 18 },
  { label: "Week 2", bar: 88, line: 20 },
  { label: "Week 3", bar: 93, line: 22 },
  { label: "Week 4", bar: 98, line: 24 },
];

export default function ProfitLossReportPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[20px]">
      <ReportHeader />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
        <div>
          <h2 className="text-[17px] font-semibold text-[#292129]">
            Profit &amp; Loss Report
          </h2>
          <p className="text-[12px] text-[#9E8C99]">November 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="h-[36px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[12.5px] font-medium">
            <option>November</option>
            <option>December</option>
          </select>
          <select className="h-[36px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[12.5px] font-medium">
            <option>2026</option>
          </select>
        </div>
      </div>

      <ReportKpiGrid
        items={[
          { label: "Total Revenue", value: "৳ 24,86,300", sub: "18,420 orders", icon: "trend", bg: "#EFF6FF", color: "#2E90FA" },
          { label: "Total Costs", value: "৳ 19,44,120", sub: "78.2% of revenue", icon: "wallet", bg: "#ECFDF3", color: "#2FA84F" },
          { label: "Net Profit", value: "৳ 5,42,180", sub: "21.8% margin", icon: "money", bg: "#F2EEFF", color: "#7C5CFF" },
          { label: "Profit Per Order", value: "৳ 29", sub: "+ 2.2% vs Oct 2026", icon: "card", bg: "#FFF8E8", color: "#F59E0B" },
        ]}
      />

      <div className="grid grid-cols-1 gap-[18px] xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Cost breakdown
          </h2>
          <div className="rounded-[12px] bg-[#FF0080] p-[18px] text-white">
            <p className="text-[24px] font-semibold leading-tight">
              ৳ 19,44,120
            </p>
            <p className="mt-1 text-[11.5px] text-white/90">
              Total costs · +৳ 1,39,010 vs Oct 2026
            </p>
          </div>
          <dl className="flex flex-col gap-3 pt-1 text-[13px]">
            {[
              { label: "Product Cost", value: "৳ 16,83,380" },
              { label: "Delivery Cost", value: "৳ 1,86,540" },
              { label: "Ad Spend", value: "৳ 74,200" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <dt className="text-[#292129]">{item.label}</dt>
                <dd className="font-semibold text-[#292129]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <ReportComboChart
          title="Weekly profit"
          subtitle="Revenue bars with net profit line"
          data={WEEKLY_PROFIT_CHART}
          showToggle
          legend={["Revenue", "Net Profit"]}
          barWidthClass="w-[min(58px,60%)]"
        />
      </div>

      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="px-[20px] py-[16px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Profit breakdown
          </h2>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-y border-[#F0E7EC] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                <th className="px-[20px] py-[12px]">Item</th>
                <th className="px-3 py-[12px]">Note</th>
                <th className="px-3 py-[12px] text-right">Amount</th>
                <th className="px-[20px] py-[12px] text-right">Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
              {PROFIT_LOSS_ROWS.map((row) => (
                <tr key={row.item} className="hover:bg-[#FCF8FA]">
                  <td className="px-[20px] py-[14px] font-semibold text-[#292129]">
                    {row.item}
                  </td>
                  <td className="px-3 py-[14px] text-[#6B616B]">{row.note}</td>
                  <td className="px-3 py-[14px] text-right font-semibold text-[#292129]">
                    {row.amount}
                  </td>
                  <td className="px-[20px] py-[14px] text-right font-semibold text-[#292129]">
                    {row.share}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#E7DEE3] px-[20px] py-[12px] text-[12px] text-[#6B616B]">
          Net Profit · ৳ 5,42,180 · Margin 21.8%
        </div>
      </section>
    </div>
  );
}
