import type { BrandDirectoryEntry } from "./brandsData";

interface BrandLogoArtworkProps {
  brand: BrandDirectoryEntry;
}

export function BrandLogoArtwork({ brand }: BrandLogoArtworkProps) {
  if (brand.singleSrc) {
    return (
      <div
        className={`relative max-w-full scale-[0.82] sm:scale-95 ${brand.singleClass}`}
      >
        <img
          src={brand.singleSrc}
          alt={brand.name}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative max-w-full scale-[0.82] sm:scale-95 ${brand.boxClass}`}
    >
      {brand.logomarkSrc ? (
        <div className={`absolute ${brand.logomarkClass}`}>
          <img
            src={brand.logomarkSrc}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      ) : null}
      {brand.logotypeSrc ? (
        <div className={`absolute ${brand.logotypeClass}`}>
          <img
            src={brand.logotypeSrc}
            alt={brand.name}
            className="h-full w-full object-contain"
          />
        </div>
      ) : null}
    </div>
  );
}
