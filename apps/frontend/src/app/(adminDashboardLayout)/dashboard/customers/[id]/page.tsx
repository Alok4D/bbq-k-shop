import CustomerDetailsView from "../_components/CustomerDetailsView";
import {
  ALL_CUSTOMERS,
  BLOCKED_CUSTOMERS,
} from "../_components/customersData";

interface CustomerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CustomerDetailPage({
  params,
}: CustomerDetailPageProps) {
  const { id } = await params;
  const all = [...ALL_CUSTOMERS, ...BLOCKED_CUSTOMERS];
  const matched =
    all.find((c) => c.id === id.toLowerCase()) ?? ALL_CUSTOMERS[0]!;

  return <CustomerDetailsView customer={matched} />;
}
