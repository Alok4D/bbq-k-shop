export interface KpiStat {
  id: string;
  label: string;
  value: string;
  trend: string;
  positive: boolean;
  comparison: string;
}

export interface TrendPoint {
  date: string;
  orders: number;
  sales: number;
}

export interface StatusSegment {
  label: string;
  count: number;
  amount: string;
  color: string;
}

export interface OrderSourceItem {
  label: string;
  count: number;
  amount: string;
  color: string;
}

export interface DistrictItem {
  rank: number;
  name: string;
  orders: number;
  percent: number;
  barColor: string;
}

export interface CourierItem {
  label: string;
  count: string;
  percent: number;
  color: string;
}

export interface FunnelStep {
  title: string;
  subtitle: string;
  valueLabel: string;
  percent: number;
  color: string;
}

export interface TopProductItem {
  id: string;
  name: string;
  soldCount: number;
  sold: string;
  revenueValue: number;
  revenue: string;
  image: string;
}

export interface InventoryAlertItem {
  name: string;
  price: string;
  status: string;
  image: string;
}

export interface TopCustomerItem {
  initials: string;
  name: string;
  orders: number;
  spendValue: number;
  spend: string;
}

export const CUSTOMER_DATE_FILTERS = [
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last Month",
  "Last Year",
  "Custom",
] as const;

export type CustomerDateFilter = (typeof CUSTOMER_DATE_FILTERS)[number];

export const KPI_STATS: KpiStat[] = [
  {
    id: "total-orders",
    label: "Total Orders",
    value: "10,413",
    trend: "▲ 18.2%",
    positive: true,
    comparison: "vs last period",
  },
  {
    id: "total-sales",
    label: "Total Sales",
    value: "৳138.5L",
    trend: "▲ 12.6%",
    positive: true,
    comparison: "vs last period",
  },
  {
    id: "orders-today",
    label: "Orders Today",
    value: "710",
    trend: "▲ 4.1%",
    positive: true,
    comparison: "vs last period",
  },
  {
    id: "incomplete-checkout",
    label: "Incomplete Checkout",
    value: "42.3%",
    trend: "▼ needs attention",
    positive: false,
    comparison: "vs last period",
  },
];

export const ORDER_TREND_DATA: TrendPoint[] = [
  { date: "28 Oct", orders: 12, sales: 18 },
  { date: "30 Oct", orders: 14, sales: 20 },
  { date: "1 Nov", orders: 16, sales: 25 },
  { date: "3 Nov", orders: 12, sales: 18 },
  { date: "5 Nov", orders: 19, sales: 24 },
  { date: "6 Nov", orders: 15, sales: 22 },
  { date: "8 Nov", orders: 22, sales: 35 },
  { date: "10 Nov", orders: 20, sales: 28 },
  { date: "12 Nov", orders: 24, sales: 42 },
  { date: "14 Nov", orders: 295, sales: 310 },
  { date: "15 Nov", orders: 515, sales: 445 },
  { date: "18 Nov", orders: 625, sales: 555 },
  { date: "21 Nov", orders: 775, sales: 690 },
  { date: "23 Nov", orders: 710, sales: 645 },
  { date: "26 Nov", orders: 835, sales: 785 },
];

export const ORDER_STATUS_DATA: StatusSegment[] = [
  { label: "Pending", count: 134, amount: "34,320", color: "#F59E0B" },
  { label: "Confirmed", count: 134, amount: "34,320", color: "#2E90FA" },
  { label: "Processing", count: 119, amount: "34,320", color: "#7C5CFF" },
  { label: "Confirmed 2", count: 76, amount: "34,320", color: "#38BDF8" },
  { label: "Processing 2", count: 69, amount: "34,320", color: "#F5A623" },
  { label: "Special", count: 56, amount: "34,320", color: "#FF0080" },
  { label: "Special 2", count: 32, amount: "34,320", color: "#F472B6" },
  { label: "Convert", count: 28, amount: "34,320", color: "#12B5A5" },
  { label: "Hold", count: 26, amount: "34,320", color: "#FB923C" },
  {
    label: "Hand Delivery Completed",
    count: 21,
    amount: "34,320",
    color: "#22C55E",
  },
  { label: "Convert 2", count: 14, amount: "34,320", color: "#16A34A" },
  { label: "Canceled", count: 1, amount: "34,320", color: "#F04438" },
];

export const ORDER_SOURCE_DATA: OrderSourceItem[] = [
  { label: "Customer Followup", count: 33, amount: "34,320", color: "#12B5A5" },
  { label: "Failed Orders", count: 78, amount: "101,940", color: "#F04438" },
  { label: "Logistics", count: 8, amount: "2,020", color: "#F5A623" },
  { label: "Messenger", count: 45, amount: "60,200", color: "#2E90FA" },
  { label: "Mobile Call", count: 52, amount: "64,390", color: "#7C5CFF" },
  { label: "WhatsApp", count: 16, amount: "21,480", color: "#2FA84F" },
  {
    label: "Wordpress Website",
    count: 478,
    amount: "675,850",
    color: "#FF0080",
  },
  { label: "Total", count: 710, amount: "960,200", color: "#292129" },
];

export const TOP_DISTRICTS: DistrictItem[] = [
  { rank: 1, name: "Dhaka", orders: 169, percent: 100, barColor: "#FF0080" },
  { rank: 2, name: "Chattogram", orders: 41, percent: 24, barColor: "#FF0080" },
  { rank: 3, name: "Gazipur", orders: 36, percent: 21, barColor: "#FF6FAE" },
  { rank: 4, name: "Cumilla", orders: 28, percent: 17, barColor: "#FF6FAE" },
  { rank: 5, name: "Noakhali", orders: 22, percent: 13, barColor: "#FF6FAE" },
];

export const DISTRICT_LEGEND = [
  { label: "High Order", color: "#FF0080" },
  { label: "Medium Order", color: "#FF6FAE" },
  { label: "Low Order", color: "#FFC2DC" },
  { label: "No Order", color: "#DDD6DA" },
];

export const COURIER_COVERAGE: CourierItem[] = [
  { label: "Not Booked", count: "9,851 · 94.4%", percent: 94.4, color: "#F04438" },
  { label: "Pathao", count: "343 · 3.3%", percent: 3.3, color: "#2E90FA" },
  { label: "Carrybee", count: "238 · 2.3%", percent: 2.3, color: "#12B5A5" },
];

export const INCOMPLETE_CHECKOUT_STEPS: FunnelStep[] = [
  {
    title: "Entered Checkout",
    subtitle: "Started the checkout process",
    valueLabel: "14,603",
    percent: 98,
    color: "#FF0080",
  },
  {
    title: "Still Open",
    subtitle: "Did not complete the order",
    valueLabel: "6,181 · 42.3%",
    percent: 42.3,
    color: "#F5A623",
  },
  {
    title: "Recovered",
    subtitle: "Came back and ordered",
    valueLabel: "0 · 0%",
    percent: 12,
    color: "#2FA84F",
  },
];

export const NEW_VS_REPEAT_DATA = [
  { label: "New Customers", count: 489, percent: "97.8%", color: "#FF0080" },
  { label: "Repeat Customers", count: 11, percent: "2.2%", color: "#7C5CFF" },
];

export const TOP_SELLING_PRODUCTS: TopProductItem[] = [
  {
    id: "cosrx-low-ph",
    name: "COSRX Low pH Cleanser",
    soldCount: 32,
    sold: "32 sold",
    revenueValue: 33600,
    revenue: "৳ 33,600",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "kundal-honey-shampoo",
    name: "KUNDAL Honey Shampoo",
    soldCount: 27,
    sold: "27 sold",
    revenueValue: 55890,
    revenue: "৳ 55,890",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "laneige-lip-mask",
    name: "Laneige Lip Sleeping Mask",
    soldCount: 24,
    sold: "24 sold",
    revenueValue: 41040,
    revenue: "৳ 41,040",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "anua-heartleaf-toner",
    name: "Anua Heartleaf Toner",
    soldCount: 19,
    sold: "19 sold",
    revenueValue: 32110,
    revenue: "৳ 32,110",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "skin1004-centella",
    name: "SKIN1004 Centella Ampoule",
    soldCount: 16,
    sold: "16 sold",
    revenueValue: 23200,
    revenue: "৳ 23,200",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "beauty-of-joseon-spf",
    name: "Beauty of Joseon Relief Sun",
    soldCount: 14,
    sold: "14 sold",
    revenueValue: 18900,
    revenue: "৳ 18,900",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "jumiso-snail-serum",
    name: "Jumiso Snail Mucin Serum",
    soldCount: 12,
    sold: "12 sold",
    revenueValue: 15600,
    revenue: "৳ 15,600",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "some-by-mi-toner",
    name: "Some By Mi AHA BHA Toner",
    soldCount: 10,
    sold: "10 sold",
    revenueValue: 15500,
    revenue: "৳ 15,500",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "cosrx-snail-essence",
    name: "COSRX Snail 96 Mucin Essence",
    soldCount: 8,
    sold: "8 sold",
    revenueValue: 13200,
    revenue: "৳ 13,200",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "isntree-hyaluronic-gel",
    name: "Isntree Hyaluronic Acid Gel",
    soldCount: 7,
    sold: "7 sold",
    revenueValue: 11550,
    revenue: "৳ 11,550",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "round-lab-birch-juice",
    name: "Round Lab Birch Juice Cleanser",
    soldCount: 5,
    sold: "5 sold",
    revenueValue: 7450,
    revenue: "৳ 7,450",
    image: "/images/admin/product-thumb.png",
  },
  {
    id: "innisfree-clay-mask",
    name: "Innisfree Volcanic Clay Mask",
    soldCount: 3,
    sold: "3 sold",
    revenueValue: 4170,
    revenue: "৳ 4,170",
    image: "/images/admin/product-thumb.png",
  },
];

export const INVENTORY_ALERTS: InventoryAlertItem[] = [
  {
    name: "Anua Heartleaf Toner",
    price: "৳ 1,690",
    status: "Out of stock",
    image: "/images/admin/product-thumb.png",
  },
  {
    name: "Jumiso Snail Serum",
    price: "৳ 1,300",
    status: "Out of stock",
    image: "/images/admin/product-thumb.png",
  },
  {
    name: "SKIN1004 Centella Ampoule",
    price: "৳ 1,450",
    status: "Out of stock",
    image: "/images/admin/product-thumb.png",
  },
  {
    name: "Some By Mi Toner",
    price: "৳ 1,550",
    status: "Out of stock",
    image: "/images/admin/product-thumb.png",
  },
];

export const TOP_CUSTOMERS_BY_RANGE: Record<
  Exclude<CustomerDateFilter, "Custom">,
  TopCustomerItem[]
> = {
  Today: [
    { initials: "NJ", name: "Nusrat Jahan", orders: 24, spendValue: 4250, spend: "৳ 4,250" },
    { initials: "TR", name: "Tanisha Rahman", orders: 17, spendValue: 3180, spend: "৳ 3,180" },
    { initials: "FA", name: "Farhana Ahmed", orders: 12, spendValue: 2640, spend: "৳ 2,640" },
    { initials: "SA", name: "Sharmin Akter", orders: 9, spendValue: 2310, spend: "৳ 2,310" },
  ],
  Yesterday: [
    { initials: "MR", name: "Mehedi Rahman", orders: 19, spendValue: 6420, spend: "৳ 6,420" },
    { initials: "NJ", name: "Nusrat Jahan", orders: 14, spendValue: 4890, spend: "৳ 4,890" },
    { initials: "AK", name: "Ayesha Khan", orders: 11, spendValue: 3560, spend: "৳ 3,560" },
    { initials: "SH", name: "Sadia Haque", orders: 8, spendValue: 2150, spend: "৳ 2,150" },
  ],
  "Last 7 Days": [
    { initials: "TR", name: "Tanisha Rahman", orders: 31, spendValue: 18450, spend: "৳ 18,450" },
    { initials: "NJ", name: "Nusrat Jahan", orders: 28, spendValue: 16220, spend: "৳ 16,220" },
    { initials: "MH", name: "Mahmud Hasan", orders: 22, spendValue: 13800, spend: "৳ 13,800" },
    { initials: "FA", name: "Farhana Ahmed", orders: 18, spendValue: 11490, spend: "৳ 11,490" },
  ],
  "Last Month": [
    { initials: "NJ", name: "Nusrat Jahan", orders: 64, spendValue: 54800, spend: "৳ 54,800" },
    { initials: "SA", name: "Sharmin Akter", orders: 52, spendValue: 46320, spend: "৳ 46,320" },
    { initials: "MR", name: "Mehedi Rahman", orders: 47, spendValue: 41950, spend: "৳ 41,950" },
    { initials: "AK", name: "Ayesha Khan", orders: 39, spendValue: 35410, spend: "৳ 35,410" },
  ],
  "Last Year": [
    { initials: "NJ", name: "Nusrat Jahan", orders: 214, spendValue: 248600, spend: "৳ 2,48,600" },
    { initials: "TR", name: "Tanisha Rahman", orders: 189, spendValue: 214300, spend: "৳ 2,14,300" },
    { initials: "FA", name: "Farhana Ahmed", orders: 162, spendValue: 186450, spend: "৳ 1,86,450" },
    { initials: "MH", name: "Mahmud Hasan", orders: 141, spendValue: 159200, spend: "৳ 1,59,200" },
  ],
};

export const TOP_CUSTOMERS: TopCustomerItem[] = TOP_CUSTOMERS_BY_RANGE.Today;

export function getCustomRangeCustomers(
  fromDate: string,
  toDate: string
): TopCustomerItem[] {
  const from = fromDate ? new Date(fromDate).getTime() : 0;
  const to = toDate ? new Date(toDate).getTime() : 0;
  const diffDays =
    from && to && to >= from
      ? Math.max(1, Math.round((to - from) / (1000 * 60 * 60 * 24)) + 1)
      : 14;
  const factor = Math.max(0.6, Math.min(18, diffDays / 7));

  const base: TopCustomerItem[] = [
    { initials: "NJ", name: "Nusrat Jahan", orders: 18, spendValue: 12400, spend: "" },
    { initials: "TR", name: "Tanisha Rahman", orders: 15, spendValue: 10850, spend: "" },
    { initials: "AK", name: "Ayesha Khan", orders: 12, spendValue: 8620, spend: "" },
    { initials: "MR", name: "Mehedi Rahman", orders: 10, spendValue: 7190, spend: "" },
  ];

  return base
    .map((customer) => {
      const orders = Math.max(1, Math.round(customer.orders * factor));
      const spendValue = Math.round((customer.spendValue * factor) / 10) * 10;
      return {
        ...customer,
        orders,
        spendValue,
        spend: `৳ ${spendValue.toLocaleString("en-IN")}`,
      };
    })
    .sort((a, b) => b.spendValue - a.spendValue);
}
