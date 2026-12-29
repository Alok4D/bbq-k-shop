"use client";

import FilterDropdown from "./FilterDropdown";

interface DashboardHeaderProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  range: string;
  onRangeChange: (val: string) => void;
}

const DATE_RANGES = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
] as const;

export default function DashboardHeader({
  searchQuery,
  onSearchChange,
  range,
  onRangeChange,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-[2px]">
        <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
          Dashboard
        </h1>
        <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
          Welcome back — here is what is happening in your shop today.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-[10px]">
        <div className="flex h-[40px] w-full items-center gap-[8px] rounded-[8px] border border-[#9E8C99] bg-white pl-[14px] pr-3 focus-within:border-[#FF0080] sm:w-[260px]">
          <img
            src="/images/admin/search.svg"
            alt=""
            width={20}
            height={20}
            className="size-[20px] shrink-0"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search orders, products..."
            aria-label="Search orders, products"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[#292129] placeholder:text-[#6B616B] focus:outline-none"
          />
        </div>

        <FilterDropdown
          value={range}
          options={DATE_RANGES}
          onChange={onRangeChange}
          variant="rounded"
        />
      </div>
    </header>
  );
}
