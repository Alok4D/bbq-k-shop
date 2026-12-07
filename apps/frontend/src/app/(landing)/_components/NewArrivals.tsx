import ProductGridSection, {
  type ProductCardItem,
} from "./ProductGridSection";

interface NewArrivalsProps {
  products?: ProductCardItem[];
  viewAllHref?: string;
}

export default function NewArrivals({
  products,
  viewAllHref = "/products?sort=newest",
}: NewArrivalsProps) {
  return (
    <ProductGridSection
      titlePrefix="New"
      titleHighlight="Arrivals"
      products={products}
      viewAllHref={viewAllHref}
    />
  );
}
