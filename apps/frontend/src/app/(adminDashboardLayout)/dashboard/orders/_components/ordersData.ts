import type { BadgeTone } from "../../../_components/AdminStatusBadge";

export interface OrderTabItem {
  id: string;
  label: string;
  count?: string;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Processing"
  | "Delivered"
  | "On Hold"
  | "Cancelled";

export interface OrderRow {
  id: string;
  date: string;
  customer: string;
  phone: string;
  district: string;
  address: string;
  product: string;
  image: string;
  amount: number;
  amountLabel: string;
  paymentType: string;
  source: string;
  sourceColor: string;
  status: OrderStatus;
  note?: string;
  referralCode?: string;
  referralPoints?: number;
}

export interface CourierOption {
  id: string;
  name: string;
  charge: number;
  eta: string;
}

export type PaymentStatus = "Paid" | "Partial" | "Refunded";

export interface OrderPaymentRow {
  id: string;
  date: string;
  customer: string;
  phone: string;
  district: string;
  image: string;
  method: string;
  reference: string;
  amountLabel: string;
  subAmount: string;
  type: "Online" | "Cash";
  status: PaymentStatus;
}

export type ManualPaymentStatus = "Verified" | "Pending" | "Rejected";

export interface ManualPaymentRow {
  id: string;
  date: string;
  customer: string;
  phone: string;
  district: string;
  image: string;
  method: string;
  reference: string;
  amountLabel: string;
  subAmount: string;
  recordedBy: string;
  status: ManualPaymentStatus;
}

export type FraudRisk = "High" | "Medium" | "Low";

export interface FraudCustomerRow {
  id: string;
  name: string;
  phone: string;
  totalOrders: number;
  delivered: number;
  returned: number;
  cancelled: number;
  risk: FraudRisk;
  blocked?: boolean;
}

export interface CatalogProduct {
  id: string;
  name: string;
  variant: string;
  price: number;
  image: string;
}

export const STATUS_TONE: Record<string, BadgeTone> = {
  Pending: "amber",
  Confirmed: "blue",
  Processing: "purple",
  Delivered: "green",
  "On Hold": "orange",
  Cancelled: "red",
  Paid: "green",
  Partial: "amber",
  Refunded: "red",
  Verified: "green",
  Rejected: "red",
  High: "red",
  Medium: "amber",
  Low: "green",
};

export const ORDER_STATUS_TABS: OrderTabItem[] = [
  { id: "all", label: "All Orders", count: "10,413" },
  { id: "pending", label: "Pending", count: "6,930" },
  { id: "incomplete", label: "Incomplete Orders", count: "9999+" },
  { id: "processing", label: "Processing", count: "11" },
  { id: "good-no-response", label: "Good But No Response" },
  { id: "no-response", label: "No Response", count: "1" },
  { id: "advanced-payment", label: "Advanced Payment" },
  { id: "on-hold", label: "On Hold", count: "5" },
  { id: "hold-followup", label: "Hold Followup", count: "5,404" },
  { id: "pre-order", label: "Pre Order" },
  { id: "cancelled", label: "Cancelled", count: "1,002" },
];

export const ALL_ORDERS: OrderRow[] = [
  {
    id: "#10482",
    date: "30 Nov · 10:42 AM",
    customer: "Nusrat Jahan",
    phone: "01712-345678",
    district: "Dhaka",
    address: "House 12, Road 5, Dhanmondi, Dhaka",
    product: "COSRX Salicylic Cleanser 150ml",
    image: "/images/admin/product-thumb.png",
    amount: 999,
    amountLabel: "৳999",
    paymentType: "COD",
    source: "Wordpress Website",
    sourceColor: "#FF0080",
    status: "Pending",
    note: "Call before delivery",
    referralCode: "BBQGLOW25",
    referralPoints: 50,
  },
  {
    id: "#10481",
    date: "30 Nov · 10:15 AM",
    customer: "Tanvir Hasan",
    phone: "01819-223344",
    district: "Chattogram",
    address: "House 44, Nasirabad, Chattogram",
    product: "KUNDAL Shampoo Cherry Blossom",
    image: "/images/admin/product-thumb.png",
    amount: 2070,
    amountLabel: "৳2,070",
    paymentType: "COD",
    source: "Messenger",
    sourceColor: "#2E90FA",
    status: "Confirmed",
    referralCode: "SADIA20",
    referralPoints: 75,
  },
  {
    id: "#10480",
    date: "30 Nov · 09:58 AM",
    customer: "Farhana Ahmed",
    phone: "01911-556677",
    district: "Gazipur",
    address: "Joydebpur Road, Gazipur",
    product: "APLB Glutathione Body Lotion 300ml",
    image: "/images/admin/product-thumb.png",
    amount: 1349,
    amountLabel: "৳1,349",
    paymentType: "COD",
    source: "WhatsApp",
    sourceColor: "#2FA84F",
    status: "Processing",
    note: "Delivery on Friday",
  },
  {
    id: "#10479",
    date: "30 Nov · 09:31 AM",
    customer: "Rakibul Islam",
    phone: "01671-889900",
    district: "Cumilla",
    address: "Kandirpar, Cumilla",
    product: "Beauty of Joseon Relief Sun",
    image: "/images/admin/product-thumb.png",
    amount: 1350,
    amountLabel: "৳1,350",
    paymentType: "COD",
    source: "Mobile Call",
    sourceColor: "#7C5CFF",
    status: "Delivered",
  },
  {
    id: "#10478",
    date: "30 Nov · 09:12 AM",
    customer: "Sharmin Akter",
    phone: "01755-102030",
    district: "Khulna",
    address: "Sonadanga, Khulna",
    product: "ANUA Heartleaf 77 Toner 250ml",
    image: "/images/admin/product-thumb.png",
    amount: 1850,
    amountLabel: "৳1,850",
    paymentType: "COD",
    source: "Wordpress Website",
    sourceColor: "#FF0080",
    status: "Pending",
    note: "Address changed",
  },
  {
    id: "#10477",
    date: "30 Nov · 08:47 AM",
    customer: "Md. Ariful Islam",
    phone: "01552-405060",
    district: "Sylhet",
    address: "Zindabazar, Sylhet",
    product: "SKIN1004 Centella Ampoule 100ml",
    image: "/images/admin/product-thumb.png",
    amount: 859,
    amountLabel: "৳859",
    paymentType: "COD",
    source: "Customer Followup",
    sourceColor: "#12B5A5",
    status: "On Hold",
    note: "Advance ৳200 paid",
  },
  {
    id: "#10476",
    date: "30 Nov · 08:20 AM",
    customer: "Sumaiya Rahman",
    phone: "01312-708090",
    district: "Rajshahi",
    address: "Shaheb Bazar, Rajshahi",
    product: "Laneige Lip Sleeping Mask 20g",
    image: "/images/admin/product-thumb.png",
    amount: 1710,
    amountLabel: "৳1,710",
    paymentType: "COD",
    source: "Wordpress Website",
    sourceColor: "#FF0080",
    status: "Delivered",
  },
  {
    id: "#10475",
    date: "30 Nov · 07:55 AM",
    customer: "Hasan Mahmud",
    phone: "01790-112233",
    district: "Noakhali",
    address: "Maijdee Court, Noakhali",
    product: "MEDICUBE Daily Relief Cream 30ml",
    image: "/images/admin/product-thumb.png",
    amount: 800,
    amountLabel: "৳800",
    paymentType: "COD",
    source: "Logistics",
    sourceColor: "#F5A623",
    status: "Cancelled",
    note: "Deliver after 6 PM",
  },
];

export const COURIER_OPTIONS: CourierOption[] = [
  { id: "pathao", name: "Pathao", charge: 60, eta: "1–2 days" },
  { id: "carrybee", name: "Carrybee", charge: 60, eta: "1–2 days" },
  { id: "redx", name: "RedX", charge: 70, eta: "2–3 days" },
  { id: "ecourier", name: "eCourier", charge: 65, eta: "2–3 days" },
];

export const ORDER_PAYMENTS: OrderPaymentRow[] = [
  {
    id: "#10482",
    date: "30 Nov · 10:42 AM",
    customer: "Nusrat Jahan",
    phone: "01712-345678",
    district: "Dhaka",
    image: "/images/admin/product-thumb.png",
    method: "bKash",
    reference: "TrxID 9HX7K2P1",
    amountLabel: "৳999",
    subAmount: "Full",
    type: "Online",
    status: "Paid",
  },
  {
    id: "#10481",
    date: "30 Nov · 10:15 AM",
    customer: "Tanvir Hasan",
    phone: "01819-223344",
    district: "Chattogram",
    image: "/images/admin/product-thumb.png",
    method: "Cash on Delivery",
    reference: "Collected by rider",
    amountLabel: "৳2,070",
    subAmount: "Full",
    type: "Cash",
    status: "Paid",
  },
  {
    id: "#10480",
    date: "30 Nov · 09:58 AM",
    customer: "Farhana Ahmed",
    phone: "01911-556677",
    district: "Gazipur",
    image: "/images/admin/product-thumb.png",
    method: "Nagad",
    reference: "TrxID 7KM2X9Q4",
    amountLabel: "৳1,349",
    subAmount: "Full",
    type: "Online",
    status: "Paid",
  },
  {
    id: "#10479",
    date: "30 Nov · 09:31 AM",
    customer: "Rakibul Islam",
    phone: "01671-889900",
    district: "Cumilla",
    image: "/images/admin/product-thumb.png",
    method: "bKash",
    reference: "TrxID 8PL3M7Z2",
    amountLabel: "৳1,350",
    subAmount: "Partial",
    type: "Online",
    status: "Partial",
  },
  {
    id: "#10478",
    date: "30 Nov · 09:12 AM",
    customer: "Sharmin Akter",
    phone: "01755-102030",
    district: "Khulna",
    image: "/images/admin/product-thumb.png",
    method: "Card",
    reference: "Visa •••• 4412",
    amountLabel: "৳1,850",
    subAmount: "Full",
    type: "Online",
    status: "Paid",
  },
  {
    id: "#10477",
    date: "30 Nov · 08:47 AM",
    customer: "Md. Ariful Islam",
    phone: "01552-405060",
    district: "Sylhet",
    image: "/images/admin/product-thumb.png",
    method: "Cash on Delivery",
    reference: "Collected by rider",
    amountLabel: "৳859",
    subAmount: "Full",
    type: "Cash",
    status: "Paid",
  },
  {
    id: "#10476",
    date: "30 Nov · 08:20 AM",
    customer: "Sumaiya Rahman",
    phone: "01312-708090",
    district: "Rajshahi",
    image: "/images/admin/product-thumb.png",
    method: "Rocket",
    reference: "TrxID 5RT8N1W6",
    amountLabel: "৳1,710",
    subAmount: "Full",
    type: "Online",
    status: "Paid",
  },
  {
    id: "#10475",
    date: "30 Nov · 07:55 AM",
    customer: "Hasan Mahmud",
    phone: "01790-112233",
    district: "Noakhali",
    image: "/images/admin/product-thumb.png",
    method: "bKash",
    reference: "TrxID 2QW9E4R7",
    amountLabel: "৳800",
    subAmount: "Full",
    type: "Online",
    status: "Refunded",
  },
];

export const MANUAL_PAYMENTS: ManualPaymentRow[] = [
  {
    id: "#10482",
    date: "30 Nov · 10:42 AM",
    customer: "Nusrat Jahan",
    phone: "01712-345678",
    district: "Dhaka",
    image: "/images/admin/product-thumb.png",
    method: "bKash",
    reference: "TrxID 9HX7K2P1",
    amountLabel: "৳999",
    subAmount: "Manual",
    recordedBy: "Shop Admin",
    status: "Verified",
  },
  {
    id: "#10481",
    date: "30 Nov · 10:15 AM",
    customer: "Tanvir Hasan",
    phone: "01819-223344",
    district: "Chattogram",
    image: "/images/admin/product-thumb.png",
    method: "Cash",
    reference: "Received at office",
    amountLabel: "৳2,070",
    subAmount: "Manual",
    recordedBy: "Rahim Uddin",
    status: "Pending",
  },
  {
    id: "#10480",
    date: "30 Nov · 09:58 AM",
    customer: "Farhana Ahmed",
    phone: "01911-556677",
    district: "Gazipur",
    image: "/images/admin/product-thumb.png",
    method: "Nagad",
    reference: "TrxID 7KM2X9Q4",
    amountLabel: "৳1,349",
    subAmount: "Manual",
    recordedBy: "Shop Admin",
    status: "Verified",
  },
  {
    id: "#10479",
    date: "30 Nov · 09:31 AM",
    customer: "Rakibul Islam",
    phone: "01671-889900",
    district: "Cumilla",
    image: "/images/admin/product-thumb.png",
    method: "Bank Transfer",
    reference: "Sonali Bank •• 2210",
    amountLabel: "৳1,350",
    subAmount: "Manual",
    recordedBy: "Karim Ahmed",
    status: "Verified",
  },
  {
    id: "#10478",
    date: "30 Nov · 09:12 AM",
    customer: "Sharmin Akter",
    phone: "01755-102030",
    district: "Khulna",
    image: "/images/admin/product-thumb.png",
    method: "bKash",
    reference: "TrxID 8PL3M7Z2",
    amountLabel: "৳1,850",
    subAmount: "Manual",
    recordedBy: "Shop Admin",
    status: "Pending",
  },
  {
    id: "#10477",
    date: "30 Nov · 08:47 AM",
    customer: "Md. Ariful Islam",
    phone: "01552-405060",
    district: "Sylhet",
    image: "/images/admin/product-thumb.png",
    method: "Cash",
    reference: "Received at office",
    amountLabel: "৳859",
    subAmount: "Manual",
    recordedBy: "Rahim Uddin",
    status: "Verified",
  },
  {
    id: "#10476",
    date: "30 Nov · 08:20 AM",
    customer: "Sumaiya Rahman",
    phone: "01312-708090",
    district: "Rajshahi",
    image: "/images/admin/product-thumb.png",
    method: "Rocket",
    reference: "TrxID 5RT8N1W6",
    amountLabel: "৳1,710",
    subAmount: "Manual",
    recordedBy: "Shop Admin",
    status: "Rejected",
  },
  {
    id: "#10475",
    date: "30 Nov · 07:55 AM",
    customer: "Hasan Mahmud",
    phone: "01790-112233",
    district: "Noakhali",
    image: "/images/admin/product-thumb.png",
    method: "bKash",
    reference: "TrxID 2QW9E4R7",
    amountLabel: "৳800",
    subAmount: "Manual",
    recordedBy: "Karim Ahmed",
    status: "Verified",
  },
];

export const SAMPLE_FRAUD_RESULT: FraudCustomerRow = {
  id: "sample",
  name: "Nusrat Jahan",
  phone: "01712-345678",
  totalOrders: 12,
  delivered: 9,
  returned: 2,
  cancelled: 1,
  risk: "Medium",
};

export const FRAUD_CUSTOMERS: FraudCustomerRow[] = [
  {
    id: "fc-1",
    name: "Md. Shamim",
    phone: "01734-556677",
    totalOrders: 14,
    delivered: 2,
    returned: 9,
    cancelled: 3,
    risk: "High",
  },
  {
    id: "fc-2",
    name: "Rina Akter",
    phone: "01822-334455",
    totalOrders: 11,
    delivered: 3,
    returned: 6,
    cancelled: 2,
    risk: "High",
  },
  {
    id: "fc-3",
    name: "Tanvir Hasan",
    phone: "01819-223344",
    totalOrders: 9,
    delivered: 4,
    returned: 4,
    cancelled: 1,
    risk: "Medium",
  },
  {
    id: "fc-4",
    name: "Ariful Islam",
    phone: "01552-405060",
    totalOrders: 12,
    delivered: 5,
    returned: 5,
    cancelled: 2,
    risk: "High",
  },
  {
    id: "fc-5",
    name: "Sumaiya Rahman",
    phone: "01312-708090",
    totalOrders: 7,
    delivered: 3,
    returned: 3,
    cancelled: 1,
    risk: "Medium",
  },
  {
    id: "fc-6",
    name: "Rakibul Islam",
    phone: "01671-889900",
    totalOrders: 10,
    delivered: 2,
    returned: 7,
    cancelled: 1,
    risk: "High",
  },
];

export const ORDER_CATALOG: CatalogProduct[] = [
  {
    id: "p1",
    name: "COSRX Salicylic Cleanser 150ml",
    variant: "150ml",
    price: 999,
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "p2",
    name: "KUNDAL Shampoo Cherry Blossom",
    variant: "500ml",
    price: 2070,
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "p3",
    name: "ANUA Heartleaf 77 Toner 250ml",
    variant: "250ml",
    price: 1850,
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "p4",
    name: "Beauty of Joseon Relief Sun",
    variant: "50ml",
    price: 1350,
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "p5",
    name: "Laneige Lip Sleeping Mask 20g",
    variant: "20g",
    price: 1710,
    image: "/images/admin/product-thumb.png",
  },
];

export const DISTRICTS = [
  "Dhaka",
  "Chattogram",
  "Gazipur",
  "Cumilla",
  "Khulna",
  "Sylhet",
  "Rajshahi",
  "Noakhali",
  "Narayanganj",
  "Bogura",
] as const;

export const ORDER_SOURCES = [
  "Mobile Call",
  "Messenger",
  "WhatsApp",
  "Wordpress Website",
  "Walk-in",
  "Customer Followup",
] as const;
