import Link from "next/link";
import Image from "next/image";
import type { TopCategoryCardItem } from "./categoriesData";

interface CategoryArchedCardProps {
  category: TopCategoryCardItem;
}

export function CategoryArchedCard({ category }: CategoryArchedCardProps) {
  return (
    <Link
      href={category.href}
      className="group flex h-[176px] w-full flex-col items-center rounded-t-[200px] rounded-b-[8px] bg-[#F2E5EB] p-[10px] pb-3.5 transition-all duration-200 hover:-translate-y-1 hover:bg-[#ECD9E3] hover:shadow-sm sm:h-[196px] sm:p-[12px] sm:pb-4 lg:h-[209px]"
    >
      {/* Circular Thumbnail */}
      <div className="relative size-[112px] shrink-0 overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4] sm:size-[128px] lg:size-[142px]">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 142px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Category Label */}
      <span
        title={category.name}
        className="mt-3 w-full truncate px-1 text-center text-[15px] font-normal leading-none tracking-normal text-[#333333] transition-colors group-hover:text-[#D8006C] sm:mt-[14px] sm:text-[17px] lg:text-[20px]"
      >
        {category.name}
      </span>
    </Link>
  );
}
