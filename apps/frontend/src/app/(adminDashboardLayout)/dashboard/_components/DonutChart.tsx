"use client";

import { useState } from "react";

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
  strokeWidth?: number;
  centerValue: string;
  centerLabel: string;
}

export default function DonutChart({
  segments,
  size = 190,
  strokeWidth = 34,
  centerValue,
  centerLabel,
}: DonutChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, seg) => sum + seg.value, 0) || 1;

  let cumulative = 0;
  const hovered = hoveredIdx !== null ? segments[hoveredIdx] : null;

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      aria-label={centerLabel}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F2E5EB"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg, idx) => {
          const dashLength = (seg.value / total) * circumference;
          const dashOffset = -cumulative;
          cumulative += dashLength;
          const isHovered = hoveredIdx === idx;
          return (
            <circle
              key={`${seg.label}-${idx}`}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
              strokeDasharray={`${Math.max(0, dashLength)} ${circumference}`}
              strokeDashoffset={dashOffset}
              className="cursor-pointer transition-all duration-150"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-[24px] font-semibold leading-tight text-[#292129]">
          {hovered ? hovered.value.toLocaleString() : centerValue}
        </p>
        <p className="max-w-[96px] truncate text-[12px] font-normal text-[#6B616B]">
          {hovered ? hovered.label : centerLabel}
        </p>
      </div>
    </div>
  );
}
