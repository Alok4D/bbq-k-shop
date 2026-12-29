"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface AdminPaginationProps {
  summary: string;
  currentPage: number;
  totalPagesLabel: string;
  pages?: (number | "...")[];
  onPageChange: (page: number) => void;
}

export default function AdminPagination({
  summary,
  currentPage,
  totalPagesLabel,
  pages = [1, 2, 3, "..."],
  onPageChange,
}: AdminPaginationProps) {
  const numericLast = Number(totalPagesLabel.replace(/,/g, "")) || 1;

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E7DEE3] px-[20px] py-[14px] sm:flex-row">
      <p className="text-[12.5px] font-normal text-[#6B616B]">{summary}</p>

      <nav aria-label="Pagination" className="flex items-center gap-[6px]">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] bg-white text-[#6B616B] transition-colors hover:border-[#FF0080] hover:text-[#FF0080] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="size-4" />
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-1 text-[12.5px] text-[#9E8C99]"
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={currentPage === p ? "page" : undefined}
              className={`flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border text-[12.5px] font-medium transition-colors ${
                currentPage === p
                  ? "border-[#FF0080] bg-[#FF0080] text-white"
                  : "border-[#E7DEE3] bg-white text-[#333333] hover:border-[#FF0080] hover:text-[#FF0080]"
              }`}
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(numericLast)}
          aria-current={currentPage === numericLast ? "page" : undefined}
          className={`flex h-[32px] min-w-[32px] cursor-pointer items-center justify-center rounded-[8px] border px-2 text-[12.5px] font-medium transition-colors ${
            currentPage === numericLast
              ? "border-[#FF0080] bg-[#FF0080] text-white"
              : "border-[#E7DEE3] bg-white text-[#333333] hover:border-[#FF0080] hover:text-[#FF0080]"
          }`}
        >
          {totalPagesLabel}
        </button>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(numericLast, currentPage + 1))}
          disabled={currentPage >= numericLast}
          aria-label="Next page"
          className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] bg-white text-[#6B616B] transition-colors hover:border-[#FF0080] hover:text-[#FF0080] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronRight className="size-4" />
        </button>
      </nav>
    </div>
  );
}
