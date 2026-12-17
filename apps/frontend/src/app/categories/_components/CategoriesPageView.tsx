import { ALL_TOP_CATEGORIES } from "./categoriesData";
import { CategoriesHeader } from "./CategoriesHeader";
import { CategoriesArchedGrid } from "./CategoriesArchedGrid";

export default function CategoriesPageView() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-12 xl:px-20">
      <div className="flex flex-col gap-6 sm:gap-[30px]">
        <CategoriesHeader />
        <CategoriesArchedGrid categories={ALL_TOP_CATEGORIES} />
      </div>
    </section>
  );
}
