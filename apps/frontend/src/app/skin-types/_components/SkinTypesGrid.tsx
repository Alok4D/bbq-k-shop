import type { SkinTypeCatalogItem } from "./skinTypesData";
import { SkinTypeCard } from "./SkinTypeCard";

interface SkinTypesGridProps {
  items: SkinTypeCatalogItem[];
}

export function SkinTypesGrid({ items }: SkinTypesGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
      {items.map((item) => (
        <SkinTypeCard key={item.id} item={item} />
      ))}
    </div>
  );
}
