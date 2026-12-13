"use client";

import { useRef, useState } from "react";
import {
  COMPARABLE_PRODUCTS,
  type ComparableProduct,
} from "./compareData";
import CompareHeader from "./CompareHeader";
import CompareProductRow from "./CompareProductRow";
import CompareSpecTable from "./CompareSpecTable";

export default function ComparePageView() {
  const [selectedProducts, setSelectedProducts] = useState<ComparableProduct[]>(
    COMPARABLE_PRODUCTS.slice(0, 3),
  );
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleAddProduct = (product: ComparableProduct) => {
    setSelectedProducts((prev) => {
      if (prev.length >= 4 || prev.some((item) => item.id === product.id)) {
        return prev;
      }
      return [...prev, product];
    });
  };

  const handleRemoveProduct = (id: string) => {
    setSelectedProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setSelectedProducts([]);
  };

  const handleFocusSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-[24px] sm:gap-[32px]">
          <CompareHeader
            searchInputRef={searchInputRef}
            selectedIds={selectedProducts.map((p) => p.id)}
            allProducts={COMPARABLE_PRODUCTS}
            showDifferencesOnly={showDifferencesOnly}
            onToggleDifferences={() => setShowDifferencesOnly((prev) => !prev)}
            onClearAll={handleClearAll}
            onAddProduct={handleAddProduct}
          />

          <CompareProductRow
            products={selectedProducts}
            onRemoveProduct={handleRemoveProduct}
            onAddClick={handleFocusSearch}
          />

          <CompareSpecTable
            products={selectedProducts}
            showDifferencesOnly={showDifferencesOnly}
          />
        </div>
      </div>
    </section>
  );
}
