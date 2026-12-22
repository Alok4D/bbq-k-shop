import Link from "next/link";
import Image from "next/image";
import { MobileSkinTypeDualSlider } from "./MobileSkinTypeDualSlider";

export interface SkinTypeItem {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageClassName?: string;
}

const DEFAULT_SKIN_TYPES: SkinTypeItem[] = [
  {
    id: "normal",
    title: "Normal",
    description: "Balanced, calm, and low-maintenance",
    href: "/skin-type/normal",
    image: "/images/skin-types/normal-oily.png",
  },
  {
    id: "oily",
    title: "Oily",
    description: "Shine-prone, needs mattifying care",
    href: "/skin-type/oily",
    image: "/images/skin-types/normal-oily.png",
  },
  {
    id: "dry",
    title: "Dry",
    description: "Feels tight, needs hydration boost",
    href: "/skin-type/dry",
    image: "/images/skin-types/dry.png",
  },
  {
    id: "sensitive",
    title: "Sensitive",
    description: "Easily irritated, soothe & protect",
    href: "/skin-type/sensitive",
    image: "/images/skin-types/sensitive.png",
  },
  {
    id: "damaged",
    title: "Damaged",
    description: "Barrier weakened, repair support",
    href: "/skin-type/damaged",
    image: "/images/skin-types/damaged.png",
  },
];

interface ShopBySkinTypeProps {
  skinTypes?: SkinTypeItem[];
  viewAllHref?: string;
}

export default function ShopBySkinType({
  skinTypes = DEFAULT_SKIN_TYPES,
  viewAllHref = "/skin-types",
}: ShopBySkinTypeProps) {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-[30px]">
          <h2 className="text-[20px] font-medium leading-[1.3] tracking-normal text-[#333333] sm:text-[32px] sm:leading-normal lg:text-[40px]">
            <span>Shop by </span>
            <span className="text-[#FF0080]">Skin Type</span>
          </h2>

          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
          >
            <span>View all</span>
            <span className="inline-flex size-[18px] items-center justify-center sm:size-[24px]">
              <img
                src="/images/skin-types/arrow-right-view-all.svg"
                alt=""
                width={14}
                height={17}
                className="-rotate-90"
              />
            </span>
          </Link>
        </div>

        {/* Mobile/Tablet: 2-Row Staggered Auto-Slider (2 cards per row on mobile) */}
        <MobileSkinTypeDualSlider skinTypes={skinTypes} />

        {/* Desktop: 5-Column Grid */}
        <div className="hidden lg:grid lg:grid-cols-5 lg:gap-[20px]">
          {skinTypes.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative block h-[280px] w-[185px] shrink-0 snap-start overflow-hidden rounded-[12px] bg-[#F2E5EB] sm:h-[310px] sm:w-[210px] lg:h-[330px] lg:w-full lg:rounded-[16px]"
            >
              {/* Portrait Image */}
              <div className="absolute inset-x-0 top-[6px] bottom-0 lg:top-[8px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 210px, 20vw"
                  className={`object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
                    item.imageClassName ?? ""
                  }`}
                />
              </div>

              {/* Bottom Frosted Glass Overlay Card */}
              <div className="absolute inset-x-[10px] bottom-[10px] rounded-[8px] border border-white/60 bg-white/55 p-[10px] backdrop-blur-md lg:inset-x-[14px] lg:rounded-[12px] lg:p-[14px]">
                <div className="flex flex-col gap-[8px] lg:gap-[12px]">
                  <div className="flex flex-col gap-[4px] leading-normal lg:gap-[5px]">
                    <h3 className="text-[14px] font-medium text-[#333333] lg:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="text-[12px] font-normal text-[#333333]/80 lg:text-[13px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-[6px] text-[14px] font-normal text-[#FF0080] lg:text-[16px]">
                    <span>Shop now</span>
                    <span className="inline-flex size-[18px] items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 lg:size-[20px]">
                      <img
                        src="/images/skin-types/arrow-right-shop.svg"
                        alt=""
                        width={12}
                        height={14}
                        className="-rotate-90"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
