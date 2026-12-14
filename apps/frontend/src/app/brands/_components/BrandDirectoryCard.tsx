import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BrandDirectoryEntry } from "./brandsData";
import { BrandLogoArtwork } from "./BrandLogoArtwork";

interface BrandDirectoryCardProps {
  brand: BrandDirectoryEntry;
}

export function BrandDirectoryCard({ brand }: BrandDirectoryCardProps) {
  return (
    <Link
      href={brand.href}
      className="group flex flex-col justify-between rounded-[18px] border border-[#333333]/14 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF0080]/45 hover:shadow-md sm:p-5"
    >
      <div>
        {/* Signature Logo Tile matching Landing OurBrands */}
        <div className="flex h-[94px] items-center justify-center overflow-hidden rounded-[12px] border border-[#FF0080]/20 bg-[#FF0080]/[0.06] px-4 transition-colors group-hover:bg-[#FF0080]/12">
          <BrandLogoArtwork brand={brand} />
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <h2 className="text-[19px] font-semibold text-[#292129] transition-colors group-hover:text-[#FF0080]">
            {brand.name}
          </h2>
          <span className="rounded-full bg-[#FFE6F2] px-2.5 py-0.5 text-[11px] font-medium text-[#FF0080]">
            {brand.origin}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#52454D]">
          {brand.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {brand.specialties.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#FF0080]/15 bg-[#FFF5FA] px-2.5 py-0.5 text-[11px] font-medium text-[#52454D]"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#333333]/10 pt-3.5 text-[13px] font-medium">
        <span className="text-[#6B616B]">
          {brand.productCount}+ products available
        </span>
        <span className="inline-flex items-center gap-1 text-[#FF0080]">
          <span>Shop Brand</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
