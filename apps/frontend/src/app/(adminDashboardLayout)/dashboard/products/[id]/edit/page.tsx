import ProductFormView from "../../_components/ProductFormView";
import { ALL_PRODUCTS } from "../../_components/productsData";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const matched =
    ALL_PRODUCTS.find((p) => p.id === id.toLowerCase()) ?? ALL_PRODUCTS[0]!;

  return <ProductFormView mode="edit" initialProduct={matched} />;
}
