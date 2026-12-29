"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ReportComboChart from "./_components/ReportComboChart";
import ReportHeader, { type SalesPeriodTab } from "./_components/ReportHeader";
import { ReportKpiGrid, StatusMetricStrip } from "./_components/ReportKpiCard";
import {
  COMPARISON_ROWS,
  DAILY_HOURLY_CHART,
  DAILY_STATUS_STRIP,
  MONTHLY_BREAKDOWN,
  MONTHLY_CHART,
  MONTHLY_STATUS_STRIP,
  WEEKLY_BREAKDOWN,
  WEEKLY_CHART,
  WEEKLY_STATUS_STRIP,
  YEARLY_BREAKDOWN,
  YEARLY_CHART,
  type BreakdownRow,
} from "./_components/reportsData";

function BreakdownTable({
  title,
  rows,
  footer,
}: {
  title: string;
  rows: BreakdownRow[];
  footer: string;
}) {
  return (
    <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
      <div className="px-[20px] py-[16px]">
        <h2 className="text-[16px] font-semibold text-[#292129]">{title}</h2>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left">
          <thead>
            <tr className="border-y border-[#F0E7EC] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
              <th className="px-[20px] py-[12px]">Date</th>
              <th className="px-3 py-[12px] text-right">Orders</th>
              <th className="px-3 py-[12px] text-right">Total</th>
              <th className="px-3 py-[12px] text-right">Delivered</th>
              <th className="px-3 py-[12px] text-right">In Progress</th>
              <th className="px-3 py-[12px] text-right">Pending</th>
              <th className="px-[20px] py-[12px] text-right">Cancelled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
            {rows.map((row) => (
              <tr key={row.date} className="hover:bg-[#FCF8FA]">
                <td className="px-[20px] py-[12px] font-medium text-[#292129]">
                  {row.date}
                  {row.badge && (
                    <span className="ml-2 rounded-full bg-[#FFE6F2] px-2 py-0.5 text-[10px] font-semibold text-[#FF0080]">
                      {row.badge}
                    </span>
                  )}
                </td>
                <td className="px-3 py-[12px] text-right text-[#292129]">
                  {row.orders.toLocaleString()}
                </td>
                <td className="px-3 py-[12px] text-right font-semibold text-[#292129]">
                  {row.total}
                </td>
                <td className="px-3 py-[12px] text-right text-[#292129]">
                  {row.delivered}
                </td>
                <td className="px-3 py-[12px] text-right text-[#292129]">
                  {row.inProgress}
                </td>
                <td className="px-3 py-[12px] text-right text-[#292129]">
                  {row.pending}
                </td>
                <td className="px-[20px] py-[12px] text-right text-[#292129]">
                  {row.cancelled}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-[#E7DEE3] px-[20px] py-[12px] text-[12px] text-[#6B616B]">
        {footer}
      </div>
    </section>
  );
}

export default function SalesReportsPage() {
  const [activeTab, setActiveTab] = useState<SalesPeriodTab>("daily");
  const [compMetric, setCompMetric] = useState<"sales" | "orders">("sales");

  return (
    <div className="flex w-full min-w-0 flex-col gap-[20px]">
      <ReportHeader activeTab={activeTab} onTabChange={setActiveTab} showTabs />

      {/* DAILY */}
      {activeTab === "daily" && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
            <div>
              <h2 className="text-[17px] font-semibold text-[#292129]">
                Daily Order Summary
              </h2>
              <p className="text-[12px] text-[#9E8C99]">03-12-2026</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous day"
                className="flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] text-[#6B616B] hover:border-[#FF0080]"
              >
                <ChevronLeft className="size-4" />
              </button>
              <input
                type="date"
                defaultValue="2026-12-03"
                className="h-[36px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px] font-medium text-[#292129]"
              />
              <button
                type="button"
                aria-label="Next day"
                className="flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] text-[#6B616B] hover:border-[#FF0080]"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[12px] text-[13px]">
            <span className="text-[#6B616B]">vs 02-12-2026</span>
            <span className="font-semibold text-[#292129]">
              Profit{" "}
              <span className="ml-1 rounded-full bg-[#F5EDF1] px-2.5 py-0.5 text-[12px]">
                + ৳ 1,860
              </span>
            </span>
            <span className="font-semibold text-[#292129]">
              Sales{" "}
              <span className="ml-1 rounded-full bg-[#F5EDF1] px-2.5 py-0.5 text-[12px]">
                + ৳ 6,540
              </span>
            </span>
          </div>

          <StatusMetricStrip items={DAILY_STATUS_STRIP} />

          <div className="grid grid-cols-1 gap-[18px] xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
            <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
              <h2 className="text-[16px] font-semibold text-[#292129]">
                Payments received
              </h2>
              <div className="rounded-[12px] bg-[#FF0080] p-[18px] text-white">
                <p className="text-[26px] font-semibold leading-tight">
                  ৳ 58,240
                </p>
                <p className="mt-1 text-[12px] text-white/90">
                  bKash · +৳ 4,120 vs 02-12-2026
                </p>
              </div>
              <dl className="flex flex-col gap-3 pt-1 text-[13.5px]">
                {[
                  { label: "Nagad", value: "৳ 21,860" },
                  { label: "Bank Transfer", value: "৳ 9,340" },
                  { label: "Cash on Delivery", value: "৳ 7,100" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between"
                  >
                    <dt className="text-[#292129]">{row.label}</dt>
                    <dd className="font-semibold text-[#292129]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <ReportComboChart
              title="Hourly orders"
              subtitle="03-12-2026 against 02-12-2026"
              data={DAILY_HOURLY_CHART}
              legend={["03-12-2026", "02-12-2026"]}
              barWidthClass="w-[min(16px,68%)]"
            />
          </div>
        </>
      )}

      {/* WEEKLY */}
      {activeTab === "weekly" && (
        <>
          <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
            <h2 className="text-[17px] font-semibold text-[#292129]">
              Weekly Summary
            </h2>
            <p className="text-[12px] text-[#9E8C99]">30 Nov – 6 Dec 2026</p>
          </div>

          <ReportKpiGrid
            items={[
              { label: "Total Sales", value: "৳ 6,54,320", sub: "4,860 orders", icon: "trend", bg: "#EFF6FF", color: "#2E90FA" },
              { label: "Delivered", value: "৳ 5,64,940", sub: "86.5% of orders delivered", icon: "delivered", bg: "#ECFDF3", color: "#2FA84F" },
              { label: "Daily Average", value: "৳ 93,474", sub: "Across 7 active days", icon: "trend", bg: "#F2EEFF", color: "#7C5CFF" },
              { label: "Best Day", value: "৳ 1,00,895", sub: "Friday 4 December 2026", icon: "cart", bg: "#FFF8E8", color: "#F59E0B" },
            ]}
          />

          <StatusMetricStrip items={WEEKLY_STATUS_STRIP} />

          <ReportComboChart
            title="Daily sales trend"
            subtitle="Order value by status, with a projection for the days still filling up"
            data={WEEKLY_CHART}
            showToggle
            legend={["Total", "In Progress", "Delivered", "Pending", "Cancelled"]}
          />

          <BreakdownTable
            title="Day by day breakdown"
            rows={WEEKLY_BREAKDOWN}
            footer="Total · 4,860 orders · ৳ 6,54,320"
          />
        </>
      )}

      {/* MONTHLY */}
      {(activeTab === "monthly" || activeTab === "custom") && (
        <>
          <div className="flex flex-col gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-semibold text-[#292129]">
                  {activeTab === "custom"
                    ? "Custom Range Summary"
                    : "Monthly Summary"}
                </h2>
                <p className="text-[12px] text-[#9E8C99]">
                  {activeTab === "custom"
                    ? "1 Nov – 30 Nov 2026"
                    : "November 2026"}
                </p>
              </div>
              {activeTab === "monthly" && (
                <div className="flex items-center gap-2">
                  <select className="h-[36px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[12.5px] font-medium">
                    <option>November</option>
                    <option>December</option>
                    <option>October</option>
                  </select>
                  <select className="h-[36px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[12.5px] font-medium">
                    <option>2026</option>
                    <option>2025</option>
                  </select>
                </div>
              )}
            </div>

            {activeTab === "custom" && (
              <div className="flex flex-col gap-3 border-t border-[#F0E7EC] pt-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10.5px] font-semibold uppercase text-[#2E90FA]">
                      Date Range
                    </span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="date"
                        defaultValue="2026-11-01"
                        className="h-[36px] min-w-0 flex-1 rounded-[8px] border border-[#E7DEE3] px-2 text-[12px]"
                      />
                      <span className="text-[#9E8C99]">–</span>
                      <input
                        type="date"
                        defaultValue="2026-11-30"
                        className="h-[36px] min-w-0 flex-1 rounded-[8px] border border-[#E7DEE3] px-2 text-[12px]"
                      />
                    </div>
                  </div>
                  {["UTM Medium", "Created From", "Customer Source"].map((lbl) => (
                    <label key={lbl} className="flex flex-col gap-1">
                      <span className="text-[10.5px] font-semibold uppercase text-[#9E8C99]">
                        {lbl}
                      </span>
                      <select className="h-[36px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[12.5px]">
                        <option>All</option>
                      </select>
                    </label>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                  <span className="font-semibold uppercase text-[#9E8C99]">
                    Quick Range
                  </span>
                  {["Last 7 days", "Last 30 days", "Last 90 days", "This month"].map(
                    (chip) => (
                      <button
                        key={chip}
                        type="button"
                        className="cursor-pointer rounded-full border border-[#E7DEE3] bg-white px-3 py-1 font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                      >
                        {chip}
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>

          <ReportKpiGrid
            items={[
              { label: "Total Sales", value: "৳ 24,86,300", sub: "18,420 orders", icon: "trend", bg: "#EFF6FF", color: "#2E90FA" },
              { label: "Delivered", value: "৳ 21,49,960", sub: "86.5% of orders delivered", icon: "delivered", bg: "#ECFDF3", color: "#2FA84F" },
              { label: "Daily Average", value: "৳ 82,877", sub: "Across 30 active days", icon: "trend", bg: "#F2EEFF", color: "#7C5CFF" },
              { label: "Best Day", value: "৳ 95,910", sub: "Thursday 19 November 2026", icon: "cart", bg: "#FFF8E8", color: "#F59E0B" },
            ]}
          />

          <StatusMetricStrip items={MONTHLY_STATUS_STRIP} />

          <ReportComboChart
            title="Daily sales trend"
            subtitle="Order value by status across November 2026"
            data={MONTHLY_CHART}
            showToggle
            barWidthClass="w-[min(22px,64%)]"
            legend={["Total", "In Progress", "Delivered", "Pending", "Cancelled"]}
          />

          <BreakdownTable
            title="Day by day breakdown"
            rows={MONTHLY_BREAKDOWN}
            footer="Total · 18,420 orders · ৳ 24,86,300"
          />
        </>
      )}

      {/* YEARLY */}
      {activeTab === "yearly" && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
            <div>
              <h2 className="text-[17px] font-semibold text-[#292129]">
                Yearly Summary
              </h2>
              <p className="text-[12px] text-[#9E8C99]">
                Month by month performance for 2026
              </p>
            </div>
            <select className="h-[36px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[12.5px] font-medium">
              <option>2026</option>
              <option>2025</option>
            </select>
          </div>

          <ReportKpiGrid
            items={[
              { label: "Total Sales", value: "৳ 2,64,85,300", sub: "1,96,540 orders", icon: "trend", bg: "#EFF6FF", color: "#2E90FA" },
              { label: "Delivered", value: "৳ 2,29,31,650", sub: "86.6% of orders delivered", icon: "delivered", bg: "#ECFDF3", color: "#2FA84F" },
              { label: "Monthly Average", value: "৳ 22,07,108", sub: "Across 12 active months", icon: "trend", bg: "#F2EEFF", color: "#7C5CFF" },
              { label: "Best Month", value: "৳ 28,23,990", sub: "December 2026", icon: "cart", bg: "#FFF8E8", color: "#F59E0B" },
            ]}
          />

          <ReportComboChart
            title="Monthly sales trend"
            subtitle="Order value by status across 2026"
            data={YEARLY_CHART}
            showToggle
            barWidthClass="w-[min(42px,62%)]"
            legend={["Total", "In Progress", "Delivered", "Pending", "Cancelled"]}
          />

          <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
            <div className="px-[20px] py-[16px]">
              <h2 className="text-[16px] font-semibold text-[#292129]">
                Month by month breakdown
              </h2>
            </div>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[740px] border-collapse text-left">
                <thead>
                  <tr className="border-y border-[#F0E7EC] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                    <th className="px-[20px] py-[12px]">Month</th>
                    <th className="px-3 py-[12px] text-right">Orders</th>
                    <th className="px-3 py-[12px] text-right">Total</th>
                    <th className="px-3 py-[12px] text-right">Delivered</th>
                    <th className="px-3 py-[12px] text-right">Cancelled</th>
                    <th className="px-3 py-[12px] text-right">Units</th>
                    <th className="px-[20px] py-[12px] text-right">Profit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
                  {YEARLY_BREAKDOWN.map((row) => (
                    <tr key={row.month} className="hover:bg-[#FCF8FA]">
                      <td className="px-[20px] py-[12px] font-medium text-[#292129]">
                        {row.month}
                        {row.badge && (
                          <span className="ml-2 rounded-full bg-[#FFE6F2] px-2 py-0.5 text-[10px] font-semibold text-[#FF0080]">
                            {row.badge}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-[12px] text-right">
                        {row.orders.toLocaleString()}
                      </td>
                      <td className="px-3 py-[12px] text-right font-semibold">
                        {row.total}
                      </td>
                      <td className="px-3 py-[12px] text-right">
                        {row.delivered.toLocaleString()}
                      </td>
                      <td className="px-3 py-[12px] text-right">
                        {row.cancelled.toLocaleString()}
                      </td>
                      <td className="px-3 py-[12px] text-right">
                        {row.units.toLocaleString()}
                      </td>
                      <td className="px-[20px] py-[12px] text-right font-semibold">
                        {row.profit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#E7DEE3] px-[20px] py-[12px] text-[12px] text-[#6B616B]">
              Total · 1,96,540 orders · ৳ 2,64,85,300
            </div>
          </section>
        </>
      )}

      {/* COMPARISON */}
      {activeTab === "comparison" && (
        <>
          <section className="flex flex-col gap-4 rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-semibold text-[#292129]">
                  Order Comparison Report
                </h2>
                <p className="text-[12px] text-[#9E8C99]">
                  1 – 4 Dec 2026 vs 27 – 30 Nov 2026
                </p>
              </div>

              <div className="inline-flex rounded-full bg-[#F5EDF1] p-[3px] text-[12px] font-semibold">
                <button
                  type="button"
                  onClick={() => setCompMetric("sales")}
                  className={`cursor-pointer rounded-full px-4 py-1 ${
                    compMetric === "sales"
                      ? "bg-[#FF0080] text-white"
                      : "text-[#6B616B]"
                  }`}
                >
                  Sales (৳)
                </button>
                <button
                  type="button"
                  onClick={() => setCompMetric("orders")}
                  className={`cursor-pointer rounded-full px-4 py-1 ${
                    compMetric === "orders"
                      ? "bg-[#FF0080] text-white"
                      : "text-[#6B616B]"
                  }`}
                >
                  Orders
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[10.5px] font-semibold uppercase text-[#FF0080]">
                  Current Period
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    defaultValue="2026-12-01"
                    className="h-[38px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px]"
                  />
                  <span className="text-[#9E8C99]">–</span>
                  <input
                    type="date"
                    defaultValue="2026-12-04"
                    className="h-[38px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px]"
                  />
                </div>
              </div>

              <button
                type="button"
                className="h-[38px] cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-white px-4 text-[12.5px] font-medium text-[#292129] hover:border-[#FF0080]"
              >
                Use previous period
              </button>

              <div className="flex flex-col gap-1.5">
                <span className="text-[10.5px] font-semibold uppercase text-[#F59E0B]">
                  Compare With
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    defaultValue="2026-11-27"
                    className="h-[38px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px]"
                  />
                  <span className="text-[#9E8C99]">–</span>
                  <input
                    type="date"
                    defaultValue="2026-11-30"
                    className="h-[38px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px]"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                    <th className="px-[20px] py-[13px]">Metric</th>
                    <th className="px-3 py-[13px]">Current · 1–4 Dec</th>
                    <th className="px-3 py-[13px]">Previous · 27–30 Nov</th>
                    <th className="px-[20px] py-[13px]">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric} className="hover:bg-[#FCF8FA]">
                      <td className="px-[20px] py-[16px] font-semibold text-[#292129]">
                        {row.metric}
                      </td>
                      <td className="px-3 py-[16px] font-semibold text-[#292129]">
                        {row.current}
                      </td>
                      <td className="px-3 py-[16px] text-[#6B616B]">
                        {row.previous}
                      </td>
                      <td className="px-[20px] py-[16px]">
                        <span className="inline-flex rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[12px] font-semibold text-[#15803D]">
                          {row.change}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#E7DEE3] px-[20px] py-[12px] text-[12px] text-[#9E8C99]">
              All figures are sample data
            </div>
          </section>
        </>
      )}
    </div>
  );
}
