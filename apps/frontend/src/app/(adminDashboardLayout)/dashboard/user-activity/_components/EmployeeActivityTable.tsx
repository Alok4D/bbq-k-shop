"use client";

import { useState } from "react";
import { EMPLOYEE_ACTIVITY_ROWS } from "./userActivityData";

interface EmployeeActivityTableProps {
  searchQuery: string;
}

export default function EmployeeActivityTable({
  searchQuery,
}: EmployeeActivityTableProps) {
  const [showAll, setShowAll] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const matched = q
    ? EMPLOYEE_ACTIVITY_ROWS.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.action.toLowerCase().includes(q) ||
          r.role.toLowerCase().includes(q),
      )
    : EMPLOYEE_ACTIVITY_ROWS;

  const visibleRows = showAll ? matched : matched.slice(0, 6);

  return (
    <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
              <th className="w-[260px] px-[22px] py-[13px]">Employee</th>
              <th className="px-4 py-[13px]">Action</th>
              <th className="px-[22px] py-[13px] text-right">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-6 py-10 text-center text-[13.5px] text-[#6B616B]"
                >
                  No employee activity matched your search.
                </td>
              </tr>
            ) : (
              visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-[#FCF8FA]"
                >
                  <td className="px-[22px] py-[12px]">
                    <div className="flex items-center gap-[12px]">
                      <div className="relative flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6]">
                        <span className="text-[12px] font-semibold text-[#FF0080]">
                          {row.initials}
                        </span>
                        <span
                          className={`absolute bottom-0 right-0 size-[9px] rounded-full border-2 border-white ${
                            row.online ? "bg-[#22C55E]" : "bg-[#C7B8C1]"
                          }`}
                          aria-label={row.online ? "Online" : "Offline"}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#292129]">
                          {row.name}
                        </p>
                        <p className="text-[12px] text-[#9E8C99]">{row.role}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-[12px] text-[#292129]">
                    {row.action}
                  </td>

                  <td className="whitespace-nowrap px-[22px] py-[12px] text-right text-[12.5px] text-[#9E8C99]">
                    {row.time}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-[#E7DEE3] px-[22px] py-[14px] text-[12.5px]">
        <p className="text-[#9E8C99]">
          Showing 1–{visibleRows.length} of 12 employees
        </p>
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="cursor-pointer font-semibold text-[#FF0080] hover:underline"
        >
          {showAll ? "Show Less" : "View All"}
        </button>
      </div>
    </section>
  );
}
