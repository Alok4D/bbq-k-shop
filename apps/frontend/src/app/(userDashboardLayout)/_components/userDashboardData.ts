import type { UserBadgeTone } from "./UserStatusBadge";

export interface PointTransactionItem {
  id: string;
  date: string;
  description: string;
  orderId?: string;
  points: number;
  status: "Credited" | "Pending" | "Redeemed" | "Voided";
  tone: UserBadgeTone;
}

export interface RedeemableProductItem {
  id: string;
  name: string;
  brand: string;
  pointsCost: number;
  originalPrice: number;
  image: string;
}

export interface UserOrderItem {
  orderId: string;
  trackingCode: string;
  date: string;
  itemsSummary: string;
  itemCount: number;
  totalPayable: number;
  paymentMethod: string;
  courier: string;
  status: "Delivered" | "Shipped" | "Packed" | "Confirmed" | "Cancelled";
  tone: UserBadgeTone;
  currentStep: number; // 0 = Confirmed, 1 = Packed, 2 = Shipped, 3 = Delivered
}

export const ORDER_TIMELINE_STEPS = [
  { label: "Order Confirmed", desc: "Order received & verified" },
  { label: "Packed & Checked", desc: "Authentic K-Beauty QC passed" },
  { label: "Courier Handoff", desc: "Picked up by delivery partner" },
  { label: "Delivered", desc: "Parcel delivered & points credited" },
] as const;

export const INITIAL_USER_REFERRAL = {
  code: "BBQGLOW25",
  availablePoints: 350,
  pendingPoints: 75,
  totalReferredOrders: 4,
};

export const REDEEMABLE_PRODUCTS: RedeemableProductItem[] = [
  {
    id: "redeem-1",
    name: "COSRX Salicylic Acid Daily Gentle Cleanser 150ml",
    brand: "COSRX",
    pointsCost: 250,
    originalPrice: 999,
    image: "/images/order/item-thumb.png",
  },
  {
    id: "redeem-2",
    name: "Jumiso All Day Vitamin Glow Niacinamide Serum",
    brand: "Jumiso",
    pointsCost: 350,
    originalPrice: 1450,
    image: "/images/best-seller/product-2.png",
  },
  {
    id: "redeem-3",
    name: "Kundal Honey & Macadamia Pure Body Lotion",
    brand: "Kundal",
    pointsCost: 500,
    originalPrice: 2080,
    image: "/images/best-seller/product-1.png",
  },
  {
    id: "redeem-4",
    name: "Medicube Kojic Acid Turmeric Toning Serum",
    brand: "Medicube",
    pointsCost: 750,
    originalPrice: 2400,
    image: "/images/best-seller/product-3.png",
  },
];

export const INITIAL_POINT_TRANSACTIONS: PointTransactionItem[] = [
  {
    id: "pt-1",
    date: "28 Dec 2026",
    description: "Referral bonus from Sadia Rahman (Delivered)",
    orderId: "GMK-009715",
    points: 50,
    status: "Credited",
    tone: "green",
  },
  {
    id: "pt-2",
    date: "30 Dec 2026",
    description: "Referral bonus from Nusrat Jahan (In Transit)",
    orderId: "GMK-009742",
    points: 75,
    status: "Pending",
    tone: "amber",
  },
  {
    id: "pt-3",
    date: "19 Dec 2026",
    description: "Referral bonus from Farhana Akter (Delivered)",
    orderId: "GMK-009680",
    points: 100,
    status: "Credited",
    tone: "green",
  },
  {
    id: "pt-4",
    date: "10 Dec 2026",
    description: "Redeemed: COSRX Low pH Good Morning Cleanser",
    orderId: "GMK-009611",
    points: -200,
    status: "Redeemed",
    tone: "purple",
  },
];

export const USER_ORDERS_DATA: UserOrderItem[] = [
  {
    orderId: "GMK-009742",
    trackingCode: "TRK-884210",
    date: "30 Dec 2026",
    itemsSummary: "COSRX Salicylic Cleanser 150ml, Jumiso Vitamin Serum",
    itemCount: 2,
    totalPayable: 2150,
    paymentMethod: "Cash on Delivery",
    courier: "Pathao Express",
    status: "Shipped",
    tone: "blue",
    currentStep: 2,
  },
  {
    orderId: "GMK-009715",
    trackingCode: "TRK-883904",
    date: "24 Dec 2026",
    itemsSummary: "Kundal Shampoo Cherry Blossom 500ml",
    itemCount: 1,
    totalPayable: 1290,
    paymentMethod: "bKash",
    courier: "Steadfast Courier",
    status: "Delivered",
    tone: "green",
    currentStep: 3,
  },
  {
    orderId: "GMK-009680",
    trackingCode: "TRK-882411",
    date: "14 Dec 2026",
    itemsSummary: "Medicube Kojic Acid Serum, Beauty of Joseon Sunscreen",
    itemCount: 2,
    totalPayable: 3180,
    paymentMethod: "Cash on Delivery",
    courier: "Pathao Express",
    status: "Delivered",
    tone: "green",
    currentStep: 3,
  },
  {
    orderId: "GMK-009611",
    trackingCode: "TRK-881092",
    date: "10 Dec 2026",
    itemsSummary: "COSRX Low pH Good Morning Cleanser (Points Redemption)",
    itemCount: 1,
    totalPayable: 0,
    paymentMethod: "200 Points",
    courier: "RedX",
    status: "Delivered",
    tone: "purple",
    currentStep: 3,
  },
];
