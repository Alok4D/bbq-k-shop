import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { MainCategoryEntry } from "./categoriesData";

interface MainCategoryGridProps {
  categories: MainCategoryEntry[];
}

export function MainCategoryGrid({ categories }: MainCategoryGridProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[22px] font-medium text-[#333333] sm:text-[32px]">
            Shop by <span className="text-[#FF0080]">Main Category</span>
          </h2>
          <p className="mt-1 text-[13.5px] text-[#52454D] sm:text-[15px]">
            Browse all beauty &amp; personal care departments.
          </p>
        </div>

        <Link
          href="/products"
          className="text-[13.5px] font-medium text-[#FF0080] hover:underline sm:text-[14px]"
        >
          Browse All Products →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="group flex flex-col justify-between rounded-[18px] border border-[#333333]/14 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF0080]/45 hover:shadow-md sm:p-5"
          >
            <div>
              {/* Signature Arched Header Container */}
              <div className="flex items-center gap-4 rounded-[14px] bg-[#F2E5EB] p-3.5 transition-colors group-hover:bg-[#FFE6F2]">
                <div className="relative size-[84px] shrink-0 overflow-hidden rounded-t-[100px] rounded-b-[10px] border-[1.5px] border-[#FFB3DB] bg-white sm:size-[96px]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#FF0080]">
                    {category.productCount}+ Products
                  </span>
                  <h3 className="mt-1.5 truncate text-[19px] font-semibold text-[#292129] transition-colors group-hover:text-[#FF0080] sm:text-[22px]">
                    {category.name}
                  </h3>
                </div>
              </div>

              <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#52454D]">
                {category.description}
              </p>

              {/* Highlights */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {category.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#FFF5FA] px-2.5 py-1 text-[11.5px] font-medium text-[#52454D] border border-[#FF0080]/15"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#333333]/10 pt-3.5 text-[13.5px] font-medium text-[#FF0080]">
              <span>Explore {category.name}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
