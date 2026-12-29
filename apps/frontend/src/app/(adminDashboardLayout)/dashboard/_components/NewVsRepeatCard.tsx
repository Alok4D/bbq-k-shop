"use client";

import { useState } from "react";
import { NEW_VS_REPEAT_DATA } from "./dashboardData";
import DonutChart from "./DonutChart";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const RANGE_OPTIONS = ["Today", "Last 7 Days", "Last 30 Days"] as const;

export default function NewVsRepeatCard() {
  const [channel, setChannel] = useState("All");
  const [range, setRange] = useState("Today");

  const donutSegments = NEW_VS_REPEAT_DATA.map((item) => ({
    label: item.label,
    value: item.count,
    color: item.color,
  }));

  return (
    <section className="flex h-full flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-[2px]">
          <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
            New vs Repeat
          </h2>
          <p className="text-[12px] font-normal text-[#6B616B]">
            500 orders {range.toLowerCase()}
          </p>
        </div>

        <div className="flex items-center gap-[10px]">
          <FilterDropdown
            value={channel}
            options={CHANNEL_OPTIONS}
            onChange={setChannel}
            variant="rounded"
          />
          <FilterDropdown
            value={range}
            options={RANGE_OPTIONS}
            onChange={setRange}
            variant="pill"
          />
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center py-1">
        <DonutChart
          segments={donutSegments}
          size={176}
          strokeWidth={24}
          centerValue="500"
          centerLabel="Orders"
        />
      </div>

      <div className="flex flex-col gap-[9px]">
        {NEW_VS_REPEAT_DATA.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-[9px]">
              <span
                className="size-[9px] shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="text-[14px] font-normal text-[#333333]">
                {item.label}
              </span>
            </div>
            <span className="whitespace-nowrap text-[14px] font-medium text-[#292129]">
              {item.count} · {item.percent}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
