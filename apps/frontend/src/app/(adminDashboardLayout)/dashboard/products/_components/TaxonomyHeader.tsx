"use client";

interface TaxonomyHeaderProps {
  title: string;
  subtitle: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
}

export default function TaxonomyHeader({
  title,
  subtitle,
  searchQuery,
  onSearchChange,
  searchPlaceholder,
}: TaxonomyHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex flex-col gap-[2px]">
        <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
          {title}
        </h1>
        <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
          {subtitle}
        </p>
      </div>

      <div className="flex h-[40px] w-full items-center rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] focus-within:border-[#FF0080] sm:w-[270px]">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
        />
      </div>
    </header>
  );
}
