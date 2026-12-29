"use client";

import { useState } from "react";
import { ORDER_STATUS_DATA } from "./dashboardData";
import DonutChart from "./DonutChart";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const PERIOD_OPTIONS = ["Today", "Last 7 Days", "Last 30 Days"] as const;

export default function OrderStatusCard() {
  const [channel, setChannel] = useState("All");
  const [period, setPeriod] = useState("Today");

  const totalOrders = ORDER_STATUS_DATA.reduce((sum, s) => sum + s.count, 0);

  return (
    <section className="flex h-full flex-col rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold leading-tight text-[#292129]">
            Order Status
          </h2>
          <p className="mt-0.5 text-[12px] font-normal text-[#6B616B]">
            All statuses · {period.toLowerCase()}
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
            value={period}
            options={PERIOD_OPTIONS}
            onChange={setPeriod}
            variant="pill"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-[20px]">
        <DonutChart
          segments={ORDER_STATUS_DATA.map((s) => ({
            label: s.label,
            value: s.count,
            color: s.color,
          }))}
          size={190}
          strokeWidth={32}
          centerValue={totalOrders.toLocaleString()}
          centerLabel="Orders"
        />

        <ul className="flex w-full min-w-0 flex-1 flex-col gap-[16px]">
          {ORDER_STATUS_DATA.map((status) => (
            <li
              key={status.label}
              className="flex items-center justify-between gap-3 text-[14px]"
            >
              <span className="flex min-w-0 items-center gap-[8px] text-[#333333]">
                <span
                  className="size-[10px] shrink-0 rounded-full"
                  style={{ backgroundColor: status.color }}
                  aria-hidden="true"
                />
                <span className="truncate">{status.label}</span>
              </span>

              <span className="flex shrink-0 items-baseline gap-[8px] whitespace-nowrap">
                <span className="font-medium text-[#292129]">
                  {status.count}
                </span>
                <span className="text-[12px] text-[#9E8C99]">
                  ({status.amount})
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
