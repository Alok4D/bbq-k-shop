"use client";

import ReportComboChart from "../_components/ReportComboChart";
import ReportHeader from "../_components/ReportHeader";
import { ReportKpiGrid } from "../_components/ReportKpiCard";
import { COURIER_PERFORMANCE } from "../_components/reportsData";

const WEEKLY_DELIVERIES = [
  { label: "Week 1", bar: 82, line: 74 },
  { label: "Week 2", bar: 89, line: 80 },
  { label: "Week 3", bar: 96, line: 84 },
  { label: "Week 4", bar: 93, line: 87 },
];

export default function CouriersReportPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[20px]">
      <ReportHeader />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
        <div>
          <h2 className="text-[17px] font-semibold text-[#292129]">
            Couriers Report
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
          { label: "Total Shipments", value: "16,622", sub: "in November", icon: "truck", bg: "#EFF6FF", color: "#2E90FA" },
          { label: "Delivered", value: "15,940", sub: "95.9% success rate", icon: "delivered", bg: "#ECFDF3", color: "#2FA84F" },
          { label: "Returned", value: "682", sub: "4.1% of shipments", icon: "repeat", bg: "#F2EEFF", color: "#7C5CFF" },
          { label: "COD Collected", value: "৳ 21,49,960", sub: "cash on delivery", icon: "card", bg: "#FFF8E8", color: "#F59E0B" },
        ]}
      />

      <div className="grid grid-cols-1 gap-[18px] xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Deliveries by courier
          </h2>
          <div className="rounded-[12px] bg-[#FF0080] p-[18px] text-white">
            <p className="text-[26px] font-semibold leading-tight">6,240</p>
            <p className="mt-1 text-[11.5px] text-white/90">
              Pathao · top courier in November
            </p>
          </div>
          <dl className="flex flex-col gap-3 pt-1 text-[13px]">
            {[
              { label: "Carrybee", value: "3,180" },
              { label: "eCourier", value: "2,860" },
              { label: "RedX", value: "2,340" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <dt className="text-[#292129]">{item.label}</dt>
                <dd className="font-semibold text-[#292129]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <ReportComboChart
          title="Weekly deliveries"
          subtitle="November 2026 against October 2026"
          data={WEEKLY_DELIVERIES}
          showToggle
          legend={["This Month", "Last Month"]}
          barWidthClass="w-[min(58px,60%)]"
        />
      </div>

      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="px-[20px] py-[16px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Courier performance
          </h2>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-y border-[#F0E7EC] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                <th className="px-[20px] py-[12px]">Courier</th>
                <th className="px-3 py-[12px] text-right">Shipments</th>
                <th className="px-3 py-[12px] text-right">Delivered</th>
                <th className="px-3 py-[12px] text-right">Returned</th>
                <th className="px-[20px] py-[12px] text-right">Success Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
              {COURIER_PERFORMANCE.map((row) => (
                <tr key={row.courier} className="hover:bg-[#FCF8FA]">
                  <td className="px-[20px] py-[14px] font-semibold text-[#292129]">
                    {row.courier}
                  </td>
                  <td className="px-3 py-[14px] text-right text-[#292129]">
                    {row.shipments.toLocaleString()}
                  </td>
                  <td className="px-3 py-[14px] text-right font-semibold text-[#292129]">
                    {row.delivered.toLocaleString()}
                  </td>
                  <td className="px-3 py-[14px] text-right text-[#292129]">
                    {row.returned}
                  </td>
                  <td className="px-[20px] py-[14px] text-right font-semibold text-[#292129]">
                    {row.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#E7DEE3] px-[20px] py-[12px] text-[12px] text-[#6B616B]">
          Total · 15,940 delivered · 95.9% success
        </div>
      </section>
    </div>
  );
}
