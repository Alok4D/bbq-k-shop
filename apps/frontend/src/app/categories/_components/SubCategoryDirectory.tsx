import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { SubCategoryEntry } from "./categoriesData";

interface SubCategoryDirectoryProps {
  subCategories: SubCategoryEntry[];
}

export function SubCategoryDirectory({
  subCategories,
}: SubCategoryDirectoryProps) {
  if (subCategories.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-[22px] font-medium text-[#333333] sm:text-[32px]">
          Skincare by <span className="text-[#FF0080]">Routine Step</span>
        </h2>
        <p className="mt-1 text-[13.5px] text-[#52454D] sm:text-[15px]">
          Jump directly to cleansers, toners, targeted serums, moisturizers, or
          SPF protection.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subCategories.map((sub) => (
          <Link
            key={sub.id}
            href={sub.href}
            className="group flex flex-col justify-between rounded-[16px] border border-[#FF0080]/18 bg-[#FFF9FC] p-5 transition-all hover:border-[#FF0080] hover:bg-white hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#FF0080]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {sub.stepTag}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-[#52454D] border border-[#333333]/12">
                  {sub.productCount} items
                </span>
              </div>

              <h3 className="mt-2.5 text-[18px] font-semibold text-[#292129] group-hover:text-[#FF0080]">
                {sub.name}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#52454D]">
                {sub.description}
              </p>
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FF0080]">
              <span>Shop {sub.name}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
