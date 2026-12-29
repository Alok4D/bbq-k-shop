export type CouponType = "Percent" | "Fixed";
export type CouponStatus = "Active" | "Paused" | "Expired";
export type CouponAppliesTo =
  | "All Products"
  | "Specific Category"
  | "Specific Products";

export interface CouponRow {
  id: string;
  code: string;
  description: string;
  type: CouponType;
  discountValue: number;
  valueLabel: string;
  uses: number;
  limit: number | null;
  usesLabel: string;
  minOrder: string;
  expiry: string;
  expiryIso: string;
  appliesTo: CouponAppliesTo;
  status: CouponStatus;
}

export const INITIAL_COUPONS: CouponRow[] = [
  {
    id: "winter10",
    code: "WINTER10",
    description: "Winter Mega Sale — 10% off everything",
    type: "Percent",
    discountValue: 10,
    valueLabel: "10%",
    uses: 486,
    limit: 1000,
    usesLabel: "486 / 1,000",
    minOrder: "",
    expiry: "21 Dec 2026",
    expiryIso: "2026-12-21",
    appliesTo: "All Products",
    status: "Active",
  },
  {
    id: "glow500",
    code: "GLOW500",
    description: "৳500 off on orders over ৳3,000",
    type: "Fixed",
    discountValue: 500,
    valueLabel: "৳500",
    uses: 132,
    limit: 200,
    usesLabel: "132 / 200",
    minOrder: "3000",
    expiry: "15 Dec 2026",
    expiryIso: "2026-12-15",
    appliesTo: "All Products",
    status: "Active",
  },
  {
    id: "firstbuy",
    code: "FIRSTBUY",
    description: "15% off for new customers",
    type: "Percent",
    discountValue: 15,
    valueLabel: "15%",
    uses: 358,
    limit: null,
    usesLabel: "358 / No limit",
    minOrder: "",
    expiry: "No expiry",
    expiryIso: "",
    appliesTo: "All Products",
    status: "Active",
  },
  {
    id: "freeship",
    code: "FREESHIP",
    description: "Free delivery inside Dhaka",
    type: "Fixed",
    discountValue: 60,
    valueLabel: "Free Ship",
    uses: 274,
    limit: 300,
    usesLabel: "274 / 300",
    minOrder: "",
    expiry: "10 Dec 2026",
    expiryIso: "2026-12-10",
    appliesTo: "All Products",
    status: "Active",
  },
  {
    id: "eid2026",
    code: "EID2026",
    description: "Eid special — 20% off",
    type: "Percent",
    discountValue: 20,
    valueLabel: "20%",
    uses: 0,
    limit: 500,
    usesLabel: "0 / 500",
    minOrder: "",
    expiry: "30 Mar 2027",
    expiryIso: "2027-03-30",
    appliesTo: "All Products",
    status: "Paused",
  },
  {
    id: "oldglow",
    code: "OLDGLOW",
    description: "Glow festival — 25% off",
    type: "Percent",
    discountValue: 25,
    valueLabel: "25%",
    uses: 500,
    limit: 500,
    usesLabel: "500 / 500",
    minOrder: "",
    expiry: "01 Nov 2026",
    expiryIso: "2026-11-01",
    appliesTo: "All Products",
    status: "Expired",
  },
];

export const COUPON_TYPE_STYLE: Record<
  CouponType,
  { wrap: string; dot: string; text: string }
> = {
  Percent: {
    wrap: "bg-[#F2EEFF]",
    dot: "bg-[#7C5CFF]",
    text: "text-[#6D28D9]",
  },
  Fixed: {
    wrap: "bg-[#EFF6FF]",
    dot: "bg-[#2E90FA]",
    text: "text-[#1D4ED8]",
  },
};

export const COUPON_STATUS_STYLE: Record<
  CouponStatus,
  { wrap: string; dot: string; text: string }
> = {
  Active: {
    wrap: "bg-[#ECFDF3]",
    dot: "bg-[#2FA84F]",
    text: "text-[#15803D]",
  },
  Paused: {
    wrap: "bg-[#FFF8E8]",
    dot: "bg-[#F59E0B]",
    text: "text-[#B45309]",
  },
  Expired: {
    wrap: "bg-[#F2E9EE]",
    dot: "bg-[#9E8C99]",
    text: "text-[#6B616B]",
  },
};
