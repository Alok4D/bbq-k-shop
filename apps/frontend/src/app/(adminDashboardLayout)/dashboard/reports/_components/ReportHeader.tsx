"use client";

import Link from "next/link";
import {
  ArrowLeftRight,
  Calendar,
  CalendarDays,
  CalendarRange,
  DollarSign,
  Download,
  LayoutGrid,
  Package,
  SlidersHorizontal,
  Truck,
  Users,
} from "lucide-react";

export type SalesPeriodTab =
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "custom"
  | "comparison";

interface ReportHeaderProps {
  activeTab?: SalesPeriodTab;
  onTabChange?: (tab: SalesPeriodTab) => void;
  showTabs?: boolean;
  onExport?: () => void;
}

const PERIOD_TABS: { id: SalesPeriodTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "daily", label: "Daily", icon: Calendar },
  { id: "weekly", label: "Weekly", icon: CalendarDays },
  { id: "monthly", label: "Monthly", icon: CalendarRange },
  { id: "yearly", label: "Yearly", icon: LayoutGrid },
  { id: "custom", label: "Custom", icon: SlidersHorizontal },
  { id: "comparison", label: "Comparison", icon: ArrowLeftRight },
];

const BUSINESS_LINKS = [
  { href: "/dashboard/reports/profit-loss", label: "Profit & Loss", icon: DollarSign },
  { href: "/dashboard/reports/inventory", label: "Inventory", icon: Package },
  { href: "/dashboard/reports/customers", label: "Customers", icon: Users },
  { href: "/dashboard/reports/couriers", label: "Couriers", icon: Truck },
];

export default function ReportHeader({
  activeTab,
  onTabChange,
  showTabs = false,
  onExport,
}: ReportHeaderProps) {
  return (
    <div className="flex flex-col gap-[18px]">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Sales Reports
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Track orders, revenue and profit across any period.
          </p>
        </div>

        <button
          type="button"
          onClick={onExport ?? (() => window.print())}
          className="inline-flex h-[40px] cursor-pointer items-center gap-2 self-start rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070] sm:self-auto"
        >
          <Download className="size-4" />
          Export Report
        </button>
      </header>

      {showTabs && (
        <div className="flex flex-wrap items-center gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[10px]">
          {PERIOD_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange?.(tab.id)}
                className={`inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-full border px-[14px] text-[12.5px] font-medium transition-colors ${
                  active
                    ? "border-[#FF0080] bg-[#FF0080] text-white"
                    : "border-[#E7DEE3] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                }`}
              >
                <Icon className="size-3.5" />
                {tab.label}
              </button>
            );
          })}

          <span className="px-2 text-[10.5px] font-semibold uppercase tracking-wide text-[#9E8C99]">
            Business
          </span>

          {BUSINESS_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-[34px] items-center gap-1.5 rounded-full border border-[#E7DEE3] bg-white px-[13px] text-[12.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                <Icon className="size-3.5 text-[#6B616B]" />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
