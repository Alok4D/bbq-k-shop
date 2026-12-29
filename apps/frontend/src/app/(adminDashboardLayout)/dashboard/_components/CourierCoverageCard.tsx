"use client";

import { useState } from "react";
import { COURIER_COVERAGE } from "./dashboardData";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const RANGE_OPTIONS = ["Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

export default function CourierCoverageCard() {
  const [channel, setChannel] = useState("All");
  const [range, setRange] = useState("Last 30 Days");

  return (
    <section className="flex h-full flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      <div className="flex flex-col gap-[10px]">
        <div>
          <h2 className="text-[18px] font-semibold text-[#292129]">
            Courier Coverage
          </h2>
          <p className="text-[12px] font-normal text-[#6B616B]">
            10,432 orders — {range.toLowerCase()}
          </p>
        </div>

        <div className="flex items-center justify-end gap-[10px]">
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

      <div className="flex flex-col gap-[18px]">
        {COURIER_COVERAGE.map((courier) => (
          <div key={courier.label} className="flex flex-col gap-[7px]">
            <div className="flex items-center justify-between text-[14px]">
              <span className="font-normal text-[#333333]">
                {courier.label}
              </span>
              <span className="font-medium text-[#292129]">
                {courier.count}
              </span>
            </div>

            <div className="h-[10px] w-full overflow-hidden rounded-full bg-[#F2E5EB]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.max(3, courier.percent)}%`,
                  backgroundColor: courier.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-[18px]">
        <div className="h-px w-full bg-[#E7DEE3]" />

        <div className="grid grid-cols-2 gap-[16px]">
          <div className="flex flex-col gap-[4px] rounded-[8px] bg-[#FBF5F8] p-[14px]">
            <p className="text-[12px] font-normal text-[#6B616B]">Cancelled</p>
            <p className="text-[18px] font-semibold text-[#F04438] sm:text-[20px]">
              994 · 9.5%
            </p>
          </div>
          <div className="flex flex-col gap-[4px] rounded-[8px] bg-[#FBF5F8] p-[14px]">
            <p className="text-[12px] font-normal text-[#6B616B]">Returned</p>
            <p className="text-[18px] font-semibold text-[#292129] sm:text-[20px]">
              9 · 0.1%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
