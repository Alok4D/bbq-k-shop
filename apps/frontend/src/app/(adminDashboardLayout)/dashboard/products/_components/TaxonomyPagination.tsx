"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface TaxonomyPaginationProps {
  summary: string;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function TaxonomyPagination({
  summary,
  totalPages,
  currentPage,
  onPageChange,
}: TaxonomyPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7DEE3] px-[20px] py-[14px]">
      <p className="text-[12.5px] text-[#6B616B]">{summary}</p>
      <div className="flex items-center gap-[6px]">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] bg-white text-[#6B616B] hover:border-[#FF0080] hover:text-[#FF0080] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="size-4" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border text-[12.5px] font-medium transition-colors ${
              p === currentPage
                ? "border-[#FF0080] bg-[#FF0080] text-white"
                : "border-[#E7DEE3] bg-white text-[#333333] hover:border-[#FF0080] hover:text-[#FF0080]"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] bg-white text-[#6B616B] hover:border-[#FF0080] hover:text-[#FF0080] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
