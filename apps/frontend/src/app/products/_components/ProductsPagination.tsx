"use client";

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function ProductsPagination({
  currentPage,
  totalPages,
  onPageChange,
}: ProductsPaginationProps) {
  if (totalPages <= 1) return null;

  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  const visiblePages: number[] = [];
  if (totalPages <= 6) {
    for (let i = 1; i <= totalPages; i += 1) visiblePages.push(i);
  } else if (currentPage <= 4) {
    visiblePages.push(1, 2, 3, 4, 5);
  } else if (currentPage >= totalPages - 3) {
    for (let i = totalPages - 4; i <= totalPages; i += 1) visiblePages.push(i);
  } else {
    visiblePages.push(
      currentPage - 1,
      currentPage,
      currentPage + 1,
      currentPage + 2,
    );
  }

  const lastVisiblePage = visiblePages[visiblePages.length - 1] ?? totalPages;
  const showTrailingEllipsis =
    totalPages > 6 && lastVisiblePage < totalPages - 1;
  const showLastPage =
    totalPages > 6 && lastVisiblePage < totalPages;

  return (
    <nav
      aria-label="Product pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-[12px] sm:mt-[40px] sm:gap-[16px]"
    >
      {/* Previous Button */}
      <button
        type="button"
        disabled={isFirst}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        aria-label="Previous page"
        className={`flex size-[38px] items-center justify-center rounded-full transition-colors sm:size-[44px] ${
          isFirst
            ? "cursor-not-allowed bg-[#FFD6EA] opacity-70"
            : "bg-[#FF0080] text-white hover:bg-[#E00874]"
        }`}
      >
        <img
          src={
            isFirst
              ? "/images/products/arrow-prev.svg"
              : "/images/products/arrow-next.svg"
          }
          alt=""
          width={14}
          height={17}
          className="h-[16.5px] w-[13.55px] rotate-90"
        />
      </button>

      {/* Page Numbers Pill */}
      <div className="flex items-center gap-[8px] rounded-[60px] bg-[#FF0080]/10 p-[4px] sm:gap-[12px]">
        <div className="flex items-center gap-[4px] sm:gap-[6px]">
          {visiblePages.map((page) => {
            const active = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={active ? "page" : undefined}
                className={`flex size-[34px] items-center justify-center rounded-full text-[14px] font-normal leading-none transition-colors sm:size-[40px] sm:text-[16px] ${
                  active
                    ? "bg-[#FF0080] text-white"
                    : "bg-white text-[#333333] hover:bg-[#FF0080]/15"
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        {showTrailingEllipsis && (
          <img
            src="/images/products/dots.svg"
            alt="More pages"
            width={50}
            height={8}
            className="h-[8px] w-[50px]"
          />
        )}

        {showLastPage && (
          <button
            type="button"
            onClick={() => onPageChange(totalPages)}
            className={`flex size-[34px] items-center justify-center rounded-full text-[14px] font-normal leading-none transition-colors sm:size-[40px] sm:text-[16px] ${
              currentPage === totalPages
                ? "bg-[#FF0080] text-white"
                : "bg-white text-[#333333] hover:bg-[#FF0080]/15"
            }`}
          >
            {totalPages}
          </button>
        )}
      </div>

      {/* Next Button */}
      <button
        type="button"
        disabled={isLast}
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        aria-label="Next page"
        className={`flex size-[38px] items-center justify-center rounded-full transition-colors sm:size-[44px] ${
          isLast
            ? "cursor-not-allowed bg-[#FFD6EA] opacity-70"
            : "bg-[#FF0080] text-white hover:bg-[#E00874]"
        }`}
      >
        <img
          src={
            isLast
              ? "/images/products/arrow-prev.svg"
              : "/images/products/arrow-next.svg"
          }
          alt=""
          width={14}
          height={17}
          className="h-[16.5px] w-[13.55px] -rotate-90"
        />
      </button>
    </nav>
  );
}
