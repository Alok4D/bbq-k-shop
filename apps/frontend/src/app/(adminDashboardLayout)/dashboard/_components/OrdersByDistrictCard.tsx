"use client";

import { useState } from "react";
import { DISTRICT_LEGEND, TOP_DISTRICTS } from "./dashboardData";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const RANGE_OPTIONS = ["Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

export default function OrdersByDistrictCard() {
  const [channel, setChannel] = useState("All");
  const [range, setRange] = useState("Last 30 Days");

  return (
    <section className="flex h-full flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-semibold text-[#292129]">
            Orders by District
          </h2>
          <p className="text-[12px] font-normal text-[#6B616B]">
            61 of 64 districts have orders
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

      <div className="flex flex-1 flex-col items-center gap-[24px] md:flex-row md:items-start">
        {/* Exact 64-district Bangladesh SVG Map from Figma */}
        <div className="relative h-[320px] w-full max-w-[332px] shrink-0 sm:h-[372px] md:w-[300px] xl:w-[332px]">
          <img
            src="/images/admin/bd-map.svg"
            alt="Orders by Bangladesh district map"
            width={350}
            height={392}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Top Districts Progress Bars */}
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[14px]">
          <p className="text-[14px] font-semibold text-[#292129]">
            Top Districts
          </p>

          {TOP_DISTRICTS.map((district) => (
            <div key={district.name} className="flex flex-col gap-[6px]">
              <div className="flex items-center justify-between text-[14px]">
                <span className="flex items-center gap-[10px]">
                  <span className="text-[12px] font-semibold text-[#FF0080]">
                    {district.rank}
                  </span>
                  <span className="font-medium text-[#292129]">
                    {district.name}
                  </span>
                </span>
                <span className="font-semibold text-[#292129]">
                  {district.orders} orders
                </span>
              </div>

              <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#F2E5EB]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${district.percent}%`,
                    backgroundColor: district.barColor,
                  }}
                />
              </div>
            </div>
          ))}

          <p className="text-[12px] font-normal text-[#9E8C99]">
            216 orders have no district found.
          </p>
        </div>
      </div>

      {/* Color Legend */}
      <div className="flex flex-wrap items-center gap-[18px]">
        {DISTRICT_LEGEND.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-[7px] text-[12px] text-[#333333]"
          >
            <span
              className="size-[14px] rounded-[4px] border border-[#E7DEE3]"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}
