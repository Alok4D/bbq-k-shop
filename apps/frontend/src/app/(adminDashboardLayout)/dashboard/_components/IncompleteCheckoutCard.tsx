"use client";

import { useState } from "react";
import { INCOMPLETE_CHECKOUT_STEPS } from "./dashboardData";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const RANGE_OPTIONS = ["Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

export default function IncompleteCheckoutCard() {
  const [channel, setChannel] = useState("All");
  const [range, setRange] = useState("Last 30 Days");

  return (
    <section className="flex h-full flex-col justify-between gap-[22px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-[2px]">
          <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
            Incomplete Checkout
          </h2>
          <p className="text-[12px] font-normal text-[#6B616B]">
            Checkout funnel — {range.toLowerCase()}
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

      <div className="flex flex-col gap-[22px]">
        {INCOMPLETE_CHECKOUT_STEPS.map((step) => (
          <div
            key={step.title}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-[16px]"
          >
            <div className="flex shrink-0 flex-col gap-[2px] sm:w-[190px]">
              <p className="text-[14px] font-medium leading-normal text-[#292129]">
                {step.title}
              </p>
              <p className="text-[12px] font-normal leading-normal text-[#6B616B]">
                {step.subtitle}
              </p>
            </div>

            <div className="relative h-[34px] min-w-0 flex-1 overflow-hidden rounded-[8px] bg-[#F2E5EB]">
              <div
                className="h-full rounded-[8px] transition-all duration-300"
                style={{
                  width: `${step.percent}%`,
                  backgroundColor: step.color,
                }}
                aria-label={`${step.title}: ${step.valueLabel}`}
              />
            </div>

            <div className="shrink-0 sm:w-[104px]">
              <p className="whitespace-nowrap text-[14px] font-semibold leading-normal text-[#292129]">
                {step.valueLabel}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
