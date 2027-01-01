"use client";

import { Search } from "lucide-react";

interface UserPageHeaderProps {
  title: string;
  subtitle: string;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  showSearch?: boolean;
  action?: React.ReactNode;
}

export default function UserPageHeader({
  title,
  subtitle,
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search orders, products...",
  showSearch = false,
  action,
}: UserPageHeaderProps) {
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

      {(showSearch || action) && (
        <div className="flex flex-wrap items-center gap-[12px]">
          {showSearch && (
            <div className="flex h-[40px] w-full items-center gap-[8px] rounded-[8px] border border-[#E7DEE3] bg-white px-[13px] focus-within:border-[#FF0080] sm:w-[260px]">
              <Search
                className="size-[16px] shrink-0 text-[#9E8C99]"
                aria-hidden="true"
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
          )}
          {action}
        </div>
      )}
    </header>
  );
}
