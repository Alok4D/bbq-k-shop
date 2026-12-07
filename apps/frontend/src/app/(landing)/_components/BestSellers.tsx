import ProductGridSection, {
  type ProductCardItem,
} from "./ProductGridSection";

export type BestSellerProduct = ProductCardItem;

interface BestSellersProps {
  products?: BestSellerProduct[];
  viewAllHref?: string;
}

export default function BestSellers({
  products,
  viewAllHref = "/products",
}: BestSellersProps) {
  return (
    <ProductGridSection
      titlePrefix="Best"
      titleHighlight="Seller"
      products={products}
      viewAllHref={viewAllHref}
    />
  );
}
