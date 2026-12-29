"use client";

import { useMemo, useState } from "react";
import {
  ACTIVITY_FEED_ITEMS,
  CATEGORY_BADGE_STYLE,
  EXTRA_ACTIVITY_ITEMS,
  type ActivityCategory,
} from "./userActivityData";

interface ActivityFeedCardProps {
  searchQuery: string;
}

const FILTER_TABS: { id: "all" | ActivityCategory; label: string }[] = [
  { id: "all", label: "All Activity" },
  { id: "Order", label: "Orders" },
  { id: "Courier", label: "Courier" },
  { id: "Product", label: "Products" },
  { id: "Login", label: "Logins" },
];

export default function ActivityFeedCard({
  searchQuery,
}: ActivityFeedCardProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | ActivityCategory>("all");
  const [loadedMore, setLoadedMore] = useState(false);

  const items = useMemo(() => {
    const source = loadedMore
      ? [...ACTIVITY_FEED_ITEMS, ...EXTRA_ACTIVITY_ITEMS]
      : ACTIVITY_FEED_ITEMS;
    const q = searchQuery.trim().toLowerCase();

    return source.filter((item) => {
      if (activeFilter !== "all" && item.category !== activeFilter) {
        return false;
      }
      if (q) {
        const hit =
          item.actor.toLowerCase().includes(q) ||
          item.action.toLowerCase().includes(q) ||
          (item.highlight?.toLowerCase().includes(q) ?? false);
        if (!hit) return false;
      }
      return true;
    });
  }, [activeFilter, loadedMore, searchQuery]);

  const todayItems = items.filter((item) => item.group === "Today");
  const yesterdayItems = items.filter((item) => item.group === "Yesterday");

  const renderGroup = (
    label: string,
    groupItems: typeof items,
  ) => {
    if (groupItems.length === 0) return null;
    return (
      <div className="flex flex-col gap-[10px]">
        <p className="text-[12.5px] font-semibold text-[#292129]">{label}</p>
        <div className="flex flex-col gap-[10px]">
          {groupItems.map((item) => {
            const badge = CATEGORY_BADGE_STYLE[item.category];
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-2 rounded-[10px] bg-[#FAF4F7] px-[14px] py-[12px] sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex min-w-0 items-center gap-[12px]">
                  <span
                    className="flex size-[32px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor: item.avatarBg,
                      color: item.avatarText,
                    }}
                  >
                    {item.initials}
                  </span>
                  <p className="text-[13.5px] leading-snug text-[#292129]">
                    <span className="font-semibold">{item.actor}</span>{" "}
                    <span className="text-[#4B434B]">{item.action}</span>
                    {item.highlight && (
                      <>
                        {" "}
                        <span className="font-semibold text-[#292129]">
                          {item.highlight}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-[12px] pl-[44px] sm:pl-0">
                  <span
                    className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[4px] text-[11.5px] font-semibold leading-none ${badge.wrap} ${badge.text}`}
                  >
                    <span
                      className={`size-[5px] rounded-full ${badge.dot}`}
                      aria-hidden="true"
                    />
                    {item.category}
                  </span>
                  <span className="min-w-[68px] whitespace-nowrap text-right text-[12px] text-[#9E8C99]">
                    {item.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section className="flex flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div className="flex items-center gap-[10px]">
          <span
            className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
            aria-hidden="true"
          />
          <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
            Activity Feed
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-[8px]">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`h-[32px] cursor-pointer rounded-full border px-[14px] text-[12.5px] font-medium transition-colors ${
                  active
                    ? "border-[#FF0080] bg-[#FF0080] text-white"
                    : "border-[#C7B8C1] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="py-10 text-center text-[13.5px] text-[#6B616B]">
          No activity feed entries matched your current filter.
        </p>
      ) : (
        <div className="flex flex-col gap-[20px]">
          {renderGroup("Today", todayItems)}
          {renderGroup("Yesterday", yesterdayItems)}
        </div>
      )}

      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => setLoadedMore((prev) => !prev)}
          className="h-[38px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[22px] text-[13px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
        >
          {loadedMore ? "Show Less" : "Load More"}
        </button>
      </div>
    </section>
  );
}
