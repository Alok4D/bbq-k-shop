import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface CategoryItem {
  id: string;
  name: string;
  href: string;
  image: string;
}

const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: "skin-care-1",
    name: "Skin Care",
    href: "/category/skin-care",
    image: "/images/categories/skin-care.jpg",
  },
  {
    id: "make-up",
    name: "Make Up",
    href: "/category/make-up",
    image: "/images/categories/make-up.jpg",
  },
  {
    id: "hair-care",
    name: "Hair Care",
    href: "/category/hair-care",
    image: "/images/categories/hair-care.jpg",
  },
  {
    id: "bath-body",
    name: "Bath & Body Care",
    href: "/category/bath-and-body",
    image: "/images/categories/bath-body.jpg",
  },
  {
    id: "mom-baby",
    name: "Mom & Baby Care",
    href: "/category/mom-and-baby",
    image: "/images/categories/mom-baby.jpg",
  },
  {
    id: "accessories",
    name: "Accessories",
    href: "/category/accessories",
    image: "/images/categories/accessories.jpg",
  },
  {
    id: "skin-care-2",
    name: "Skin Care",
    href: "/category/skin-care-essentials",
    image: "/images/categories/skin-care.jpg",
  },
];

interface TopCategoriesProps {
  categories?: CategoryItem[];
  viewAllHref?: string;
}

export default function TopCategories({
  categories = DEFAULT_CATEGORIES,
  viewAllHref = "/categories",
}: TopCategoriesProps) {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[20px] sm:text-[32px] lg:text-[40px] font-medium leading-[1.3] sm:leading-normal tracking-normal text-[#333333]">
              Top <span className="font-medium text-[#FF0080]">Categories</span>
            </h2>
            <p className="hidden sm:block mt-1 sm:mt-2 text-[12px] sm:text-[18px] font-normal leading-[1.35] sm:leading-none tracking-normal text-[#333333]">
              Shop by category everything your skin, hair and body needs
            </p>
          </div>

          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] sm:px-[24px] sm:py-[12px] text-[14px] sm:text-[16px] font-medium leading-none text-[#FF0080] transition-colors hover:bg-[#FF0080]/25"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
          </Link>
        </div>

        {/* Arched Category Cards: Auto-Slide Marquee on Mobile/Tablet, 7-Column Grid on Desktop */}
        <div className="mt-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-7 lg:hidden">
          <div className="animate-marquee-slide flex w-max gap-[16px] sm:gap-[20px]">
            {[...categories, ...categories].map((category, idx) => (
              <Link
                key={`${category.id}-${idx}`}
                href={category.href}
                className="group flex h-[166px] w-[130px] sm:h-auto sm:w-[155px] shrink-0 flex-col items-center rounded-t-[200px] rounded-b-[8px] bg-[#F2E5EB] p-[10px] sm:p-[12px] pb-3.5 sm:pb-[16px] transition-all duration-200 hover:-translate-y-1 hover:bg-[#ECD9E3] hover:shadow-sm"
              >
                {/* Circular Thumbnail */}
                <div className="relative size-[110px] sm:aspect-square sm:h-auto sm:w-full overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 110px, 155px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Category Label */}
                <span
                  title={category.name}
                  className="mt-3 sm:mt-[14px] w-full truncate px-1 text-center text-[15px] sm:text-[16px] font-normal leading-none tracking-normal text-[#333333] transition-colors group-hover:text-[#D8006C]"
                >
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden lg:mt-7 lg:grid lg:grid-cols-7 lg:gap-[20px]">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex h-[209px] w-full flex-col items-center rounded-t-[200px] rounded-b-[8px] bg-[#F2E5EB] p-[12px] pb-[16px] transition-all duration-200 hover:-translate-y-1 hover:bg-[#ECD9E3] hover:shadow-sm"
            >
              {/* Circular Thumbnail */}
              <div className="relative h-[142px] w-[142px] overflow-hidden rounded-full border-[1.5px] border-[#FFB3DB] bg-[#F2D5E4]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="142px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Category Label */}
              <span
                title={category.name}
                className="mt-[14px] w-full truncate px-1 text-center text-[20px] font-normal leading-none tracking-normal text-[#333333] transition-colors group-hover:text-[#D8006C]"
              >
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}