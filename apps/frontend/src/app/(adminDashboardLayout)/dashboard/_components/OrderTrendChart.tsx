"use client";

import { useState } from "react";
import { ORDER_TREND_DATA } from "./dashboardData";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const RANGE_OPTIONS = ["Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

const PLOT_TOP = 26;
const PLOT_BOTTOM = 264;
const PLOT_HEIGHT = PLOT_BOTTOM - PLOT_TOP; // 238px
const GRID_LINES = [26, 86, 145, 205];
const X_LABELS = [
  { idx: 0, label: "28 Oct" },
  { idx: 5, label: "6 Nov" },
  { idx: 10, label: "15 Nov" },
  { idx: 14, label: "26 Nov" },
] as const;

export default function OrderTrendChart() {
  const [channel, setChannel] = useState("All");
  const [range, setRange] = useState("Last 30 Days");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const count = ORDER_TREND_DATA.length;
  const maxVal = 835;

  const getXPct = (idx: number) => ((idx + 0.5) / count) * 100;
  const getYPct = (val: number) => ((maxVal - val) / maxVal) * 100;
  const getYPx = (val: number) => PLOT_BOTTOM - (val / maxVal) * PLOT_HEIGHT;

  const linePoints = ORDER_TREND_DATA.map(
    (pt, idx) => `${getXPct(idx)},${getYPct(pt.sales)}`,
  ).join(" ");

  const firstX = getXPct(0);
  const lastX = getXPct(count - 1);
  const areaPoints = `${firstX},100 ${linePoints} ${lastX},100`;

  return (
    <section className="w-full min-w-0 rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      {/* Header */}
      <div className="mb-[18px] flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
            Order Trend
          </h2>
          <p className="text-[12px] font-normal text-[#6B616B]">
            Orders &amp; sales — {range.toLowerCase()}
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

      {/* Fixed-height fluid chart matching Figma 367:176071 */}
      <div className="w-full overflow-x-auto">
        <div className="relative h-[288px] w-full min-w-[600px]">
          {/* Horizontal Grid Lines */}
          {GRID_LINES.map((top) => (
            <div
              key={top}
              className="pointer-events-none absolute inset-x-0 h-px bg-[#F0E7EC]"
              style={{ top }}
              aria-hidden="true"
            />
          ))}
          {/* Baseline */}
          <div
            className="pointer-events-none absolute inset-x-0 h-px bg-[#D9C7D1]"
            style={{ top: PLOT_BOTTOM }}
            aria-hidden="true"
          />

          {/* Bars */}
          <div
            className="absolute inset-x-0 flex items-end"
            style={{ top: PLOT_TOP, height: PLOT_HEIGHT }}
          >
            {ORDER_TREND_DATA.map((pt, idx) => {
              const barH = Math.max(4, (pt.orders / maxVal) * PLOT_HEIGHT);
              const isPeak = idx === count - 1;
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={pt.date}
                  className="flex h-full flex-1 cursor-pointer items-end justify-center"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <div
                    className="w-[min(40px,62%)] rounded-t-[6px] transition-colors duration-150"
                    style={{
                      height: barH,
                      backgroundColor: isPeak
                        ? "#FF0080"
                        : isHovered
                          ? "#FF3B9A"
                          : "#FF6FAE",
                    }}
                    aria-label={`${pt.date}: ${pt.orders} orders`}
                  />
                </div>
              );
            })}
          </div>

          {/* Sales Area Fill + Line (stretched only in plot box, crisp stroke) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 w-full"
            style={{ top: PLOT_TOP, height: PLOT_HEIGHT }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orderTrendSalesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={areaPoints} fill="url(#orderTrendSalesGrad)" />
            <polyline
              points={linePoints}
              fill="none"
              stroke="#7C5CFF"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Crisp Circular Sales Dots */}
          {ORDER_TREND_DATA.map((pt, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <span
                key={`dot-${pt.date}`}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#7C5CFF] transition-transform duration-150"
                style={{
                  left: `${getXPct(idx)}%`,
                  top: getYPx(pt.sales),
                  width: isHovered ? 12 : 9,
                  height: isHovered ? 12 : 9,
                }}
                aria-hidden="true"
              />
            );
          })}

          {/* Peak Order Label */}
          <span
            className="pointer-events-none absolute right-0 top-[2px] whitespace-nowrap text-[12px] font-semibold leading-normal text-[#FF0080] sm:text-[13px]"
          >
            835 orders
          </span>

          {/* X-Axis Labels */}
          {X_LABELS.map(({ idx, label }) => (
            <span
              key={label}
              className="pointer-events-none absolute top-[270px] -translate-x-1/2 whitespace-nowrap text-[12px] font-normal leading-normal text-[#9E8C99]"
              style={{ left: `${getXPct(idx)}%` }}
            >
              {label}
            </span>
          ))}

          {/* Interactive Hover Tooltip */}
          {hoveredIdx !== null && ORDER_TREND_DATA[hoveredIdx] && (
            <div
              className={`pointer-events-none absolute top-2 z-10 rounded-[8px] border border-[#E7DEE3] bg-white px-3 py-2 text-[12px] shadow-md ${
                hoveredIdx >= count - 2
                  ? "-translate-x-full"
                  : hoveredIdx <= 1
                    ? "translate-x-0"
                    : "-translate-x-1/2"
              }`}
              style={{ left: `${getXPct(hoveredIdx)}%` }}
            >
              <p className="font-semibold text-[#292129]">
                {ORDER_TREND_DATA[hoveredIdx]!.date}
              </p>
              <p className="text-[#FF0080]">
                Orders: {ORDER_TREND_DATA[hoveredIdx]!.orders}
              </p>
              <p className="text-[#7C5CFF]">
                Sales index: {ORDER_TREND_DATA[hoveredIdx]!.sales}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Legend */}
      <div className="mt-[18px] flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <div className="flex items-center gap-[18px]">
          <span className="inline-flex items-center gap-[7px] text-[#333333]">
            <span className="size-[9px] rounded-full bg-[#FF0080]" />
            Orders
          </span>
          <span className="inline-flex items-center gap-[7px] text-[#333333]">
            <span className="size-[9px] rounded-full bg-[#7C5CFF]" />
            Sales Amount
          </span>
        </div>
        <span className="text-[#9E8C99]">28 Oct — 26 Nov</span>
      </div>
    </section>
  );
}
