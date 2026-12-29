import CouponFormView from "../../_components/CouponFormView";
import { INITIAL_COUPONS } from "../../_components/couponsData";

interface EditCouponPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCouponPage({ params }: EditCouponPageProps) {
  const { id } = await params;
  const matched =
    INITIAL_COUPONS.find((c) => c.id === id.toLowerCase()) ??
    INITIAL_COUPONS[0]!;

  return <CouponFormView mode="edit" initialCoupon={matched} />;
}
