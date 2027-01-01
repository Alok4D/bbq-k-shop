"use client";

import { Gift, Heart, ShoppingBag, Sparkles } from "lucide-react";

const STATS = [
  {
    label: "Total Orders",
    value: "0",
    hint: "All placed orders",
    icon: ShoppingBag,
  },
  {
    label: "Wishlist Items",
    value: "0",
    hint: "Saved K-Beauty picks",
    icon: Heart,
  },
  {
    label: "Reward Points",
    value: "0",
    hint: "Available to redeem",
    icon: Gift,
  },
  {
    label: "Skin Profile",
    value: "Not Set",
    hint: "Personalize your routine",
    icon: Sparkles,
  },
] as const;

export default function UserDashboardStatsRow() {
  return (
    <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4">
      {STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="flex items-start justify-between rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
          >
            <div className="flex flex-col gap-[6px]">
              <p className="text-[13px] font-medium text-[#6B616B]">
                {stat.label}
              </p>
              <p className="text-[24px] font-semibold leading-tight text-[#292129]">
                {stat.value}
              </p>
              <p className="text-[12px] text-[#9E8C99]">{stat.hint}</p>
            </div>
            <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#FAF4F7] text-[#FF0080]">
              <Icon className="size-[20px]" aria-hidden="true" />
            </span>
          </div>
        );
      })}
    </div>
  );
}
