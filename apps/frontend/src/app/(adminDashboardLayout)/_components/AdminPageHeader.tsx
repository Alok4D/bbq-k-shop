"use client";

import FilterDropdown from "../dashboard/_components/FilterDropdown";

interface AdminPageHeaderProps {
  title: string;
  subtitle: string;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  range?: string;
  onRangeChange?: (val: string) => void;
  showControls?: boolean;
}

const DATE_RANGES = [
  "Today",
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
] as const;

export default function AdminPageHeader({
  title,
  subtitle,
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search order id, phone...",
  range = "Last 30 Days",
  onRangeChange,
  showControls = true,
}: AdminPageHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-[2px]">
        <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
          {title}
        </h1>
        <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
          {subtitle}
        </p>
      </div>

      {showControls && (
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="flex h-[40px] w-full items-center gap-[8px] rounded-[8px] border border-[#E7DEE3] bg-white px-[13px] focus-within:border-[#FF0080] sm:w-[260px]">
            <img
              src="/images/admin/search.svg"
              alt=""
              width={18}
              height={18}
              className="size-[18px] shrink-0 opacity-70"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
            />
          </div>

          {onRangeChange && (
            <FilterDropdown
              value={range}
              options={DATE_RANGES}
              onChange={onRangeChange}
              variant="pill"
            />
          )}
        </div>
      )}
    </header>
  );
}
