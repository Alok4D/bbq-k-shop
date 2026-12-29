"use client";

import { useState } from "react";
import { ORDER_SOURCE_DATA } from "./dashboardData";
import DonutChart from "./DonutChart";
import FilterDropdown from "./FilterDropdown";

const PERIOD_OPTIONS = ["Today", "Last 7 Days", "Last 30 Days"] as const;

export default function OrderSourceCard() {
  const [period, setPeriod] = useState("Today");

  const chartSegments = ORDER_SOURCE_DATA.filter((s) => s.label !== "Total");

  return (
    <section className="flex h-full flex-col rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold leading-tight text-[#292129]">
            Order Source
          </h2>
          <p className="mt-0.5 text-[12px] font-normal text-[#6B616B]">
            Where orders came from · {period.toLowerCase()}
          </p>
        </div>

        <FilterDropdown
          value={period}
          options={PERIOD_OPTIONS}
          onChange={setPeriod}
          variant="pill"
        />
      </div>

      <div className="flex justify-center py-1">
        <DonutChart
          segments={chartSegments.map((s) => ({
            label: s.label,
            value: s.count,
            color: s.color,
          }))}
          size={220}
          strokeWidth={36}
          centerValue="710"
          centerLabel="Orders"
        />
      </div>

      <div className="mt-[18px] grid grid-cols-2 gap-[10px] sm:grid-cols-3">
        {ORDER_SOURCE_DATA.map((source) => (
          <div
            key={source.label}
            className="flex flex-col gap-[6px] rounded-[8px] border border-[#E7DEE3] bg-[#FBF5F8] p-[12px]"
          >
            <p className="truncate text-[11.5px] font-normal text-[#6B616B]">
              {source.label}
            </p>
            <div className="flex items-center gap-[8px]">
              <span
                className="h-[16px] w-[3px] shrink-0 rounded-full"
                style={{ backgroundColor: source.color }}
                aria-hidden="true"
              />
              <span className="flex items-baseline gap-[6px] whitespace-nowrap">
                <span className="text-[16px] font-semibold leading-none text-[#292129]">
                  {source.count}
                </span>
                <span className="text-[11px] font-normal text-[#9E8C99]">
                  ({source.amount})
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
