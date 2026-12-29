"use client";

import FilterDropdown from "../../_components/FilterDropdown";

export interface ToolbarFilter {
  id: string;
  value: string;
  options: readonly string[];
  onChange: (val: string) => void;
}

interface OrdersToolbarProps {
  filters: ToolbarFilter[];
  onExport?: () => void;
  primaryLabel: string;
  onPrimaryClick: () => void;
}

export default function OrdersToolbar({
  filters,
  onExport,
  primaryLabel,
  onPrimaryClick,
}: OrdersToolbarProps) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="flex flex-wrap items-center gap-[10px]">
        {filters.map((filter) => (
          <FilterDropdown
            key={filter.id}
            value={filter.value}
            options={filter.options}
            onChange={filter.onChange}
            variant="pill"
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-[10px]">
        <button
          type="button"
          onClick={onExport}
          className="h-[38px] cursor-pointer rounded-[8px] border border-[#D9C7D1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
        >
          Export
        </button>
        <button
          type="button"
          onClick={onPrimaryClick}
          className="h-[38px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white transition-colors hover:bg-[#E00070]"
        >
          {primaryLabel}
        </button>
      </div>
    </div>
  );
}
