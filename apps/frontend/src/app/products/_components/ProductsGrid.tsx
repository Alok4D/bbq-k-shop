import ProductCard from "./ProductCard";
import ProductsPagination from "./ProductsPagination";
import type { CatalogProduct } from "./productsData";

interface ProductsGridProps {
  products: CatalogProduct[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onResetFilters?: () => void;
}

export default function ProductsGrid({
  products,
  currentPage,
  totalPages,
  onPageChange,
  onResetFilters,
}: ProductsGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#333333]/16 bg-white px-6 py-16 text-center">
        <p className="text-[18px] font-medium text-[#333333]">
          No products match your selected filters
        </p>
        <p className="mt-2 text-[14px] font-normal text-[#333333]/70">
          Try adjusting or clearing your filters to explore more Korean beauty
          essentials.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-[50px] bg-[#FF0080] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-[12px] sm:gap-4 lg:grid-cols-3 lg:gap-[20px]">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <ProductsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
