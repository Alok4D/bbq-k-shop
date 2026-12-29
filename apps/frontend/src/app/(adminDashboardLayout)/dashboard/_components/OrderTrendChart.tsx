"use client";

import { useState } from "react";
import { ORDER_TREND_DATA } from "./dashboardData";
import FilterDropdown from "./FilterDropdown";

const CHANNEL_OPTIONS = ["All", "Website", "Messenger", "WhatsApp"] as const;
const RANGE_OPTIONS = ["Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

export default function OrderTrendChart() {
  const [channel, setChannel] = useState("All");
  const [range, setRange] = useState("Last 30 Days");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const chartW = 1080;
  const chartH = 264;
  const topPad = 26;
  const bottomPad = 264;
  const plotH = bottomPad - topPad;
  const barWidth = 40;
  const count = ORDER_TREND_DATA.length;
  const maxVal = 835;

  const getCenterX = (idx: number) =>
    16 + barWidth / 2 + idx * ((chartW - 32 - barWidth) / (count - 1));
  const getY = (val: number) => bottomPad - (val / maxVal) * plotH;

  const linePoints = ORDER_TREND_DATA.map(
    (pt, idx) => `${getCenterX(idx)},${getY(pt.sales)}`,
  ).join(" ");

  const gridLines = [26, 86, 145, 205, 264];

  return (
    <section className="rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[22px]">
      {/* Header */}
      <div className="mb-[18px] flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-[18px] font-semibold text-[#292129]">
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

      {/* Responsive SVG Bar + Line Chart */}
      <div className="w-full overflow-x-auto">
        <div className="relative min-w-[640px]">
          <svg
            viewBox={`0 0 ${chartW} ${chartH + 24}`}
            className="h-auto w-full"
            role="img"
            aria-label="Order trend bar and sales line chart"
          >
            {/* Horizontal Grid Lines */}
            {gridLines.map((y) => (
              <line
                key={y}
                x1={0}
                y1={y}
                x2={chartW}
                y2={y}
                stroke="#F2E5EB"
                strokeWidth={1}
              />
            ))}

            {/* Bars */}
            {ORDER_TREND_DATA.map((pt, idx) => {
              const cx = getCenterX(idx);
              const x = cx - barWidth / 2;
              const y = getY(pt.orders);
              const h = Math.max(4, bottomPad - y);
              const isPeak = idx === count - 1;
              const isHovered = hoveredIdx === idx;
              return (
                <g
                  key={pt.date}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={h}
                    rx={6}
                    fill={isPeak ? "#FF0080" : isHovered ? "#FF3B9A" : "#FF6FAE"}
                    className="transition-colors duration-150"
                  />
                </g>
              );
            })}

            {/* Peak Label */}
            <text
              x={getCenterX(count - 1)}
              y={14}
              textAnchor="middle"
              fill="#FF0080"
              fontSize="12"
              fontWeight="600"
            >
              835 orders
            </text>

            {/* Sales Amount Line */}
            <polyline
              points={linePoints}
              fill="none"
              stroke="#7C5CFF"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              className="pointer-events-none"
            />

            {/* Sales Dots */}
            {ORDER_TREND_DATA.map((pt, idx) => {
              const cx = getCenterX(idx);
              const cy = getY(pt.sales);
              const isHovered = hoveredIdx === idx;
              return (
                <circle
                  key={`dot-${pt.date}`}
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 6 : 4.5}
                  fill="#7C5CFF"
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  className="pointer-events-none transition-all duration-150"
                />
              );
            })}

            {/* X-Axis Labels */}
            {[
              { idx: 0, label: "28 Oct" },
              { idx: 5, label: "6 Nov" },
              { idx: 10, label: "15 Nov" },
              { idx: 14, label: "26 Nov" },
            ].map(({ idx, label }) => (
              <text
                key={label}
                x={getCenterX(idx)}
                y={chartH + 18}
                textAnchor="middle"
                fill="#9E8C99"
                fontSize="11.5"
              >
                {label}
              </text>
            ))}
          </svg>

          {/* Interactive Hover Tooltip */}
          {hoveredIdx !== null && ORDER_TREND_DATA[hoveredIdx] && (
            <div
              className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-[8px] border border-[#E7DEE3] bg-white px-3 py-2 text-[12px] shadow-md"
              style={{
                left: `${(getCenterX(hoveredIdx) / chartW) * 100}%`,
              }}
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
