import type { TopCategoryCardItem } from "./categoriesData";
import { CategoryArchedCard } from "./CategoryArchedCard";

interface CategoriesArchedGridProps {
  categories: TopCategoryCardItem[];
}

export function CategoriesArchedGrid({
  categories,
}: CategoriesArchedGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
      {categories.map((category) => (
        <CategoryArchedCard key={category.id} category={category} />
      ))}
    </div>
  );
}
