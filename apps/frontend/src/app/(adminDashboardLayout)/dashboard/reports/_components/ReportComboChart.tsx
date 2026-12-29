"use client";

import { useState } from "react";
import type { ChartPoint } from "./reportsData";

interface ReportComboChartProps {
  title: string;
  subtitle: string;
  data: ChartPoint[];
  showToggle?: boolean;
  legend?: string[];
  barWidthClass?: string;
}

export default function ReportComboChart({
  title,
  subtitle,
  data,
  showToggle = false,
  legend = ["This Month", "Last Month"],
  barWidthClass = "w-[min(48px,64%)]",
}: ReportComboChartProps) {
  const [mode, setMode] = useState<"combo" | "bar">("combo");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const count = data.length;
  const maxVal = Math.max(...data.map((d) => Math.max(d.bar, d.line)), 100);
  const plotH = 210;

  const getXPct = (idx: number) => ((idx + 0.5) / count) * 100;
  const getYPct = (val: number) => ((maxVal - val) / maxVal) * 100;
  const getYPx = (val: number) => plotH - (val / maxVal) * plotH;

  const linePoints = data
    .map((pt, idx) => `${getXPct(idx)},${getYPct(pt.line)}`)
    .join(" ");

  return (
    <section className="flex h-full flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-semibold text-[#292129]">{title}</h2>
          <p className="text-[12px] text-[#9E8C99]">{subtitle}</p>
        </div>

        {showToggle && (
          <div className="inline-flex rounded-full bg-[#F5EDF1] p-[3px] text-[12px] font-semibold">
            {(["combo", "bar"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`cursor-pointer rounded-full px-[14px] py-[4px] capitalize transition-colors ${
                  mode === m
                    ? "bg-[#FF0080] text-white"
                    : "text-[#6B616B] hover:text-[#292129]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[11.5px] text-[#6B616B]">
        {legend.map((label, idx) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span
              className="size-[8px] rounded-full"
              style={{
                backgroundColor:
                  idx === 0
                    ? "#FF6FAE"
                    : idx === 1
                      ? "#FF0080"
                      : idx === 2
                        ? "#D6006B"
                        : idx === 3
                          ? "#F59E0B"
                          : "#7C5CFF",
              }}
            />
            {label}
          </span>
        ))}
      </div>

      {/* Fluid Fixed-Height Chart */}
      <div className="w-full overflow-x-auto">
        <div className="relative h-[238px] w-full min-w-[440px]">
          {[0, 52, 105, 158].map((top) => (
            <div
              key={top}
              className="pointer-events-none absolute inset-x-0 h-px bg-[#F2E9EE]"
              style={{ top }}
            />
          ))}
          <div
            className="pointer-events-none absolute inset-x-0 h-px bg-[#D9C7D1]"
            style={{ top: plotH }}
          />

          {/* Bars */}
          <div
            className="absolute inset-x-0 flex items-end"
            style={{ top: 0, height: plotH }}
          >
            {data.map((pt, idx) => (
              <div
                key={`${pt.label}-${idx}`}
                className="flex h-full flex-1 cursor-pointer items-end justify-center"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div
                  className={`${barWidthClass} rounded-t-[6px] transition-colors duration-150 ${
                    hoveredIdx === idx ? "bg-[#FF0080]" : "bg-[#FF8EC2]"
                  }`}
                  style={{ height: Math.max(4, (pt.bar / maxVal) * plotH) }}
                />
              </div>
            ))}
          </div>

          {/* Trend Line */}
          {mode === "combo" && (
            <>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 w-full"
                style={{ top: 0, height: plotH }}
              >
                <polyline
                  points={linePoints}
                  fill="none"
                  stroke="#FF0080"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {data.map((pt, idx) => (
                <span
                  key={`dot-${idx}`}
                  className="pointer-events-none absolute size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white bg-[#FF0080]"
                  style={{
                    left: `${getXPct(idx)}%`,
                    top: getYPx(pt.line),
                  }}
                />
              ))}
            </>
          )}

          {/* X-Axis Labels */}
          {data.map((pt, idx) =>
            pt.label ? (
              <span
                key={`lbl-${idx}`}
                className="pointer-events-none absolute top-[218px] -translate-x-1/2 whitespace-nowrap text-[11px] text-[#9E8C99]"
                style={{ left: `${getXPct(idx)}%` }}
              >
                {pt.label}
              </span>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
