"use client";

import { useEffect, useRef, useState } from "react";

interface FilterDropdownProps {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  variant?: "rounded" | "pill";
  size?: "default" | "sm";
}

export default function FilterDropdown({
  value,
  options,
  onChange,
  variant = "rounded",
  size = "default",
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const sizeClass =
    size === "sm"
      ? "h-[28px] gap-[5px] px-[10px] text-[11.5px]"
      : "h-[32px] gap-[8px] px-[14px] text-[12px]";

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`inline-flex cursor-pointer items-center border border-[#E7DEE3] bg-white text-[#333333] transition-colors hover:border-[#FF0080] ${sizeClass} ${
          variant === "pill"
            ? "rounded-full font-medium"
            : "rounded-[8px] font-normal"
        }`}
      >
        <span className="whitespace-nowrap">{value}</span>
        <img
          src="/images/admin/chevron-down-dark.svg"
          alt=""
          width={14}
          height={14}
          className={`size-[14px] shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-30 mt-1.5 min-w-[140px] overflow-hidden rounded-[10px] border border-[#E7DEE3] bg-white py-1 shadow-lg"
        >
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={option === value}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] transition-colors ${
                  option === value
                    ? "bg-[#FFE6F2] font-medium text-[#FF0080]"
                    : "text-[#333333] hover:bg-[#FAF4F7]"
                }`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
