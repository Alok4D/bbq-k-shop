import Link from "next/link";
import Image from "next/image";
import type { SkinTypeCatalogItem } from "./skinTypesData";

interface SkinTypeCardProps {
  item: SkinTypeCatalogItem;
}

export function SkinTypeCard({ item }: SkinTypeCardProps) {
  return (
    <Link
      href={item.href}
      className="group relative block h-[270px] w-full overflow-hidden rounded-[14px] bg-[#F2E5EB] transition-shadow duration-200 hover:shadow-md sm:h-[310px] lg:h-[330px] lg:rounded-[16px]"
    >
      {/* Portrait Image */}
      <div className="absolute inset-x-0 top-[6px] bottom-0 lg:top-[8px]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom Frosted Glass Overlay Card matching Figma 802:2850 */}
      <div className="absolute inset-x-[10px] bottom-[10px] rounded-[10px] border border-white/60 bg-white/55 p-3 backdrop-blur-md sm:inset-x-[14px] sm:rounded-[12px] sm:p-[14px]">
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <div className="flex flex-col gap-1 leading-normal">
            <h2 className="text-[16px] font-medium text-[#333333] sm:text-[18px]">
              {item.title}
            </h2>
            <p className="line-clamp-2 text-[12px] font-normal text-[#333333]/80 sm:text-[13px]">
              {item.description}
            </p>
          </div>

          <div className="inline-flex items-center gap-[6px] text-[14px] font-normal text-[#FF0080] sm:text-[16px]">
            <span>Shop now</span>
            <span className="inline-flex size-[18px] items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 sm:size-[20px]">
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
  );
}
