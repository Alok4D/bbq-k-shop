export interface StatusStripItem {
  label: string;
  dotColor: string;
  share?: string;
  value: string;
  sub: string;
  delta: string;
  positive: boolean;
  vs: string;
}

export interface ChartPoint {
  label: string;
  bar: number;
  line: number;
}

export interface BreakdownRow {
  date: string;
  badge?: string;
  orders: number;
  total: string;
  delivered: number;
  inProgress: number;
  pending: number;
  cancelled: number;
}

export const DAILY_STATUS_STRIP: StatusStripItem[] = [
  { label: "Products", dotColor: "#FF0080", value: "86", sub: "৳ 21,340 profit", delta: "+ 9", positive: true, vs: "vs 02-12-2026" },
  { label: "Total", dotColor: "#2E90FA", value: "710", sub: "৳ 96,540", delta: "+ 58", positive: true, vs: "vs 02-12-2026" },
  { label: "Pending", dotColor: "#F59E0B", share: "5.9%", value: "42", sub: "৳ 5,710", delta: "- 6", positive: false, vs: "vs 02-12-2026" },
  { label: "Confirmed", dotColor: "#F97316", share: "2.5%", value: "18", sub: "৳ 2,450", delta: "+ 3", positive: true, vs: "vs 02-12-2026" },
  { label: "Delivered", dotColor: "#2FA84F", share: "86.2%", value: "612", sub: "৳ 83,240", delta: "+ 61", positive: true, vs: "vs 02-12-2026" },
  { label: "Cancelled", dotColor: "#F04438", share: "4.2%", value: "30", sub: "৳ 4,120", delta: "- 2", positive: false, vs: "vs 02-12-2026" },
  { label: "Returned", dotColor: "#7C5CFF", share: "1.1%", value: "8", sub: "৳ 1,020", delta: "+ 1", positive: true, vs: "vs 02-12-2026" },
];

export const DAILY_HOURLY_CHART: ChartPoint[] = [
  { label: "12 AM", bar: 4, line: 5 },
  { label: "1 AM", bar: 2, line: 3 },
  { label: "2 AM", bar: 2, line: 2 },
  { label: "3 AM", bar: 3, line: 3 },
  { label: "4 AM", bar: 4, line: 5 },
  { label: "5 AM", bar: 5, line: 6 },
  { label: "6 AM", bar: 12, line: 10 },
  { label: "7 AM", bar: 18, line: 16 },
  { label: "8 AM", bar: 26, line: 23 },
  { label: "9 AM", bar: 36, line: 33 },
  { label: "10 AM", bar: 48, line: 44 },
  { label: "11 AM", bar: 42, line: 39 },
  { label: "12 PM", bar: 62, line: 56 },
  { label: "1 PM", bar: 78, line: 70 },
  { label: "2 PM", bar: 64, line: 58 },
  { label: "3 PM", bar: 86, line: 76 },
  { label: "4 PM", bar: 100, line: 89 },
  { label: "5 PM", bar: 76, line: 68 },
  { label: "6 PM", bar: 54, line: 49 },
  { label: "7 PM", bar: 38, line: 34 },
  { label: "8 PM", bar: 24, line: 21 },
  { label: "9 PM", bar: 12, line: 11 },
];

export const WEEKLY_STATUS_STRIP: StatusStripItem[] = [
  { label: "Products", dotColor: "#FF0080", value: "412", sub: "৳ 1,48,260 profit", delta: "+ 64", positive: true, vs: "vs 23–29 Nov" },
  { label: "Total", dotColor: "#2E90FA", value: "4,860", sub: "৳ 6,54,320", delta: "+ 307", positive: true, vs: "vs 23–29 Nov" },
  { label: "Pending", dotColor: "#F59E0B", share: "5.5%", value: "268", sub: "৳ 36,410", delta: "- 18", positive: false, vs: "vs 23–29 Nov" },
  { label: "Confirmed", dotColor: "#F97316", share: "2.7%", value: "131", sub: "৳ 17,830", delta: "+ 9", positive: true, vs: "vs 23–29 Nov" },
  { label: "Delivered", dotColor: "#2FA84F", share: "86.5%", value: "4,204", sub: "৳ 5,64,940", delta: "+ 362", positive: true, vs: "vs 23–29 Nov" },
  { label: "Cancelled", dotColor: "#F04438", share: "3.9%", value: "189", sub: "৳ 25,870", delta: "- 25", positive: false, vs: "vs 23–29 Nov" },
  { label: "Returned", dotColor: "#7C5CFF", share: "1.4%", value: "68", sub: "৳ 9,270", delta: "+ 5", positive: true, vs: "vs 23–29 Nov" },
];

export const WEEKLY_CHART: ChartPoint[] = [
  { label: "30 Nov", bar: 82, line: 74 },
  { label: "1 Dec", bar: 89, line: 80 },
  { label: "2 Dec", bar: 93, line: 82 },
  { label: "3 Dec", bar: 92, line: 83 },
  { label: "4 Dec", bar: 98, line: 88 },
  { label: "5 Dec", bar: 88, line: 79 },
  { label: "6 Dec", bar: 85, line: 76 },
];

export const WEEKLY_BREAKDOWN: BreakdownRow[] = [
  { date: "Monday 30 November 2026", orders: 640, total: "৳ 85,545", delivered: 554, inProgress: 24, pending: 36, cancelled: 26 },
  { date: "Tuesday 01 December 2026", orders: 695, total: "৳ 93,500", delivered: 601, inProgress: 28, pending: 38, cancelled: 28 },
  { date: "Wednesday 02 December 2026", orders: 720, total: "৳ 96,825", delivered: 623, inProgress: 29, pending: 40, cancelled: 28 },
  { date: "Thursday 03 December 2026", orders: 710, total: "৳ 96,540", delivered: 612, inProgress: 32, pending: 38, cancelled: 28 },
  { date: "Friday 04 December 2026", badge: "PEAK", orders: 745, total: "৳ 1,00,895", delivered: 644, inProgress: 30, pending: 41, cancelled: 30 },
  { date: "Saturday 05 December 2026", orders: 685, total: "৳ 92,170", delivered: 593, inProgress: 29, pending: 38, cancelled: 25 },
  { date: "Sunday 06 December 2026", orders: 665, total: "৳ 88,845", delivered: 577, inProgress: 27, pending: 37, cancelled: 24 },
];

export const MONTHLY_STATUS_STRIP: StatusStripItem[] = [
  { label: "Products", dotColor: "#FF0080", value: "1,486", sub: "৳ 5,42,180 profit", delta: "+ 212", positive: true, vs: "vs Oct 2026" },
  { label: "Total", dotColor: "#2E90FA", value: "18,420", sub: "৳ 24,86,300", delta: "+ 1,440", positive: true, vs: "vs Oct 2026" },
  { label: "Pending", dotColor: "#F59E0B", share: "5.4%", value: "986", sub: "৳ 1,33,240", delta: "- 42", positive: false, vs: "vs Oct 2026" },
  { label: "Confirmed", dotColor: "#F97316", share: "2.6%", value: "478", sub: "৳ 64,600", delta: "+ 18", positive: true, vs: "vs Oct 2026" },
  { label: "Delivered", dotColor: "#2FA84F", share: "86.5%", value: "15,940", sub: "৳ 21,49,960", delta: "+ 1,330", positive: true, vs: "vs Oct 2026" },
  { label: "Cancelled", dotColor: "#F04438", share: "4.4%", value: "812", sub: "৳ 1,10,650", delta: "- 93", positive: false, vs: "vs Oct 2026" },
  { label: "Returned", dotColor: "#7C5CFF", share: "1.1%", value: "204", sub: "৳ 27,830", delta: "+ 11", positive: true, vs: "vs Oct 2026" },
];

export const MONTHLY_CHART: ChartPoint[] = Array.from({ length: 20 }, (_, i) => {
  const base = i < 12 ? 70 + i * 2 : i < 16 ? 58 + (i - 12) * 3 : 76 + (i - 16) * 4;
  return {
    label: i % 3 === 0 ? `${i + 1} Nov` : "",
    bar: base,
    line: Math.round(base * 0.85),
  };
});

export const MONTHLY_BREAKDOWN: BreakdownRow[] = [
  { date: "Sunday 01 November 2026", orders: 560, total: "৳ 77,840", delivered: 484, inProgress: 21, pending: 30, cancelled: 25 },
  { date: "Tuesday 03 November 2026", orders: 585, total: "৳ 78,975", delivered: 506, inProgress: 21, pending: 32, cancelled: 26 },
  { date: "Friday 06 November 2026", orders: 605, total: "৳ 83,490", delivered: 523, inProgress: 22, pending: 33, cancelled: 27 },
  { date: "Tuesday 10 November 2026", orders: 635, total: "৳ 88,265", delivered: 549, inProgress: 24, pending: 34, cancelled: 28 },
  { date: "Sunday 15 November 2026", orders: 665, total: "৳ 90,390", delivered: 567, inProgress: 24, pending: 35, cancelled: 29 },
  { date: "Thursday 19 November 2026", orders: 690, total: "৳ 95,910", delivered: 597, inProgress: 26, pending: 37, cancelled: 30 },
  { date: "Saturday 21 November 2026", badge: "PEAK", orders: 700, total: "৳ 94,500", delivered: 606, inProgress: 25, pending: 38, cancelled: 31 },
  { date: "Wednesday 25 November 2026", orders: 488, total: "৳ 66,368", delivered: 422, inProgress: 19, pending: 26, cancelled: 21 },
  { date: "Saturday 28 November 2026", orders: 668, total: "৳ 92,852", delivered: 578, inProgress: 25, pending: 36, cancelled: 29 },
  { date: "Monday 30 November 2026", orders: 640, total: "৳ 86,400", delivered: 554, inProgress: 23, pending: 35, cancelled: 28 },
];

export const YEARLY_CHART: ChartPoint[] = [
  { label: "Jan", bar: 62, line: 54 },
  { label: "Feb", bar: 66, line: 58 },
  { label: "Mar", bar: 74, line: 64 },
  { label: "Apr", bar: 73, line: 63 },
  { label: "May", bar: 82, line: 70 },
  { label: "Jun", bar: 76, line: 65 },
  { label: "Jul", bar: 79, line: 68 },
  { label: "Aug", bar: 80, line: 69 },
  { label: "Sep", bar: 79, line: 68 },
  { label: "Oct", bar: 80, line: 69 },
  { label: "Nov", bar: 86, line: 74 },
  { label: "Dec", bar: 98, line: 84 },
];

export const YEARLY_BREAKDOWN = [
  { month: "January 2026", orders: 12480, total: "৳ 16,34,880", delivered: 10808, cancelled: 537, units: 13978, profit: "৳ 3,56,404" },
  { month: "February 2026", orders: 13240, total: "৳ 18,00,640", delivered: 11466, cancelled: 569, units: 14829, profit: "৳ 3,92,540" },
  { month: "March 2026", orders: 14860, total: "৳ 20,95,260", delivered: 12869, cancelled: 639, units: 16643, profit: "৳ 4,56,767" },
  { month: "April 2026", orders: 15320, total: "৳ 20,68,200", delivered: 13267, cancelled: 659, units: 17158, profit: "৳ 4,50,868" },
  { month: "May 2026", orders: 16940, total: "৳ 23,71,600", delivered: 14670, cancelled: 728, units: 18973, profit: "৳ 5,17,009" },
  { month: "June 2026", orders: 15680, total: "৳ 21,01,120", delivered: 13579, cancelled: 674, units: 17562, profit: "৳ 4,58,044" },
  { month: "July 2026", orders: 16240, total: "৳ 22,57,360", delivered: 14064, cancelled: 698, units: 18189, profit: "৳ 4,92,104" },
  { month: "August 2026", orders: 17120, total: "৳ 22,76,960", delivered: 14826, cancelled: 736, units: 19174, profit: "৳ 4,96,377" },
  { month: "September 2026", orders: 16480, total: "৳ 22,74,240", delivered: 14272, cancelled: 709, units: 18458, profit: "৳ 4,95,784" },
  { month: "October 2026", orders: 16980, total: "৳ 22,94,750", delivered: 14705, cancelled: 730, units: 19018, profit: "৳ 4,89,640" },
  { month: "November 2026", orders: 18420, total: "৳ 24,86,300", delivered: 15940, cancelled: 812, units: 20630, profit: "৳ 5,42,180" },
  { month: "December 2026", badge: "BEST", orders: 22780, total: "৳ 28,23,990", delivered: 19774, cancelled: 969, units: 25514, profit: "৳ 6,94,463" },
];

export const COMPARISON_ROWS = [
  { metric: "Total Orders", current: "2,870", previous: "2,655", change: "+8.1%" },
  { metric: "Total Sales", current: "৳ 3,90,320", previous: "৳ 3,58,910", change: "+8.7%" },
  { metric: "Profit", current: "৳ 86,700", previous: "৳ 78,260", change: "+10.8%" },
  { metric: "Delivered", current: "2,478", previous: "2,286", change: "+8.4%" },
  { metric: "Cancelled", current: "118", previous: "132", change: "-10.6%" },
  { metric: "Avg. Order Value", current: "৳ 136", previous: "৳ 135", change: "+0.6%" },
];

export const PRODUCT_REPORT_ROWS = [
  { category: "Cleanser", sku: "GMK-P0312", name: "COSRX Low pH Good Morning Gel Cleanser", meta: "COSRX · 150ml", qty: 214, price: "৳ 2,13,786", unitPrice: "৳ 999 each" },
  { category: "Hair Care", sku: "GMK-P0455", name: "KUNDAL Honey & Macadamia Shampoo", meta: "KUNDAL · 500ml", qty: 168, price: "৳ 3,47,760", unitPrice: "৳ 2,070 each" },
  { category: "Lip Care", sku: "GMK-P0760", name: "Laneige Lip Sleeping Mask Gummy Bear", meta: "Laneige · 20g", qty: 152, price: "৳ 2,59,920", unitPrice: "৳ 1,710 each" },
  { category: "Essence", sku: "GMK-P0218", name: "COSRX Advanced Snail 96 Essence", meta: "COSRX · 100ml", qty: 138, price: "৳ 2,62,200", unitPrice: "৳ 1,900 each" },
  { category: "Serum", sku: "GMK-P0330", name: "Jumiso All Day Vitamin Serum", meta: "Jumiso · 30ml", qty: 121, price: "৳ 1,57,300", unitPrice: "৳ 1,300 each" },
  { category: "Toner", sku: "GMK-P0521", name: "Anua Heartleaf 77% Soothing Toner", meta: "Anua · 250ml", qty: 104, price: "৳ 1,76,800", unitPrice: "৳ 1,690 each" },
];

export const PROFIT_LOSS_ROWS = [
  { item: "Revenue", note: "18,420 orders", amount: "৳ 24,86,300", share: "100%" },
  { item: "Product Cost", note: "67.7% of revenue", amount: "৳ 16,83,380", share: "67.7%" },
  { item: "Delivery Cost", note: "16,622 shipments", amount: "৳ 1,86,540", share: "7.5%" },
  { item: "Ad Spend", note: "Facebook + Google ads", amount: "৳ 74,200", share: "3.0%" },
  { item: "Net Profit", note: "after all costs", amount: "৳ 5,42,180", share: "21.8%" },
];

export const INVENTORY_HIGH = [
  { initial: "C", name: "COSRX Low pH Gel Cleanser", meta: "850 in stock · 214 sold", value: "৳ 8,49,150" },
  { initial: "K", name: "KUNDAL Honey & Macadamia Shampoo", meta: "640 in stock · 168 sold", value: "৳ 13,24,800" },
  { initial: "J", name: "Jumiso All Day Vitamin Serum", meta: "590 in stock · 121 sold", value: "৳ 7,67,000" },
  { initial: "B", name: "Beauty of Joseon Glow Serum", meta: "520 in stock · 88 sold", value: "৳ 9,36,000" },
  { initial: "L", name: "Laneige Lip Sleeping Mask", meta: "480 in stock · 152 sold", value: "৳ 8,20,800" },
  { initial: "C", name: "COSRX Aloe Soothing Sun Cream", meta: "455 in stock · 143 sold", value: "৳ 6,59,750" },
];

export const INVENTORY_LOW = [
  { initial: "M", name: "Mixsoon Bean Essence", meta: "43 sold", status: "2 left" },
  { initial: "S", name: "SKIN1004 Centella Ampoule", meta: "96 sold", status: "3 left" },
  { initial: "A", name: "Anua Rice 70 Glow Toner", meta: "67 sold", status: "4 left" },
  { initial: "B", name: "Beauty of Joseon Sunscreen", meta: "74 sold", status: "6 left" },
  { initial: "C", name: "COSRX Advanced Snail 96 Essence", meta: "138 sold", status: "8 left" },
];

export const INVENTORY_OUT = [
  { initial: "A", name: "Anua Heartleaf 77% Soothing Toner", meta: "0 in stock · 104 sold" },
  { initial: "S", name: "Some By Mi AHA-BHA Toner", meta: "0 in stock · 88 sold" },
  { initial: "M", name: "Medicube PDRN Pink Cream", meta: "0 in stock · 57 sold" },
  { initial: "V", name: "VT Reedle Shot 100", meta: "0 in stock · 39 sold" },
];

export const REPORT_TOP_CUSTOMERS = [
  { name: "Nusrat Jahan", orders: 24, spend: "৳ 38,450", lastOrder: "2 Dec 2026" },
  { name: "Tanisha Rahman", orders: 17, spend: "৳ 27,320", lastOrder: "1 Dec 2026" },
  { name: "Farhana Ahmed", orders: 12, spend: "৳ 19,860", lastOrder: "28 Nov 2026" },
  { name: "Sharmin Akter", orders: 9, spend: "৳ 14,275", lastOrder: "25 Nov 2026" },
  { name: "Ayesha Siddiqua", orders: 8, spend: "৳ 12,540", lastOrder: "24 Nov 2026" },
  { name: "Rumana Akter", orders: 7, spend: "৳ 10,930", lastOrder: "21 Nov 2026" },
];

export const COURIER_PERFORMANCE = [
  { courier: "Pathao", shipments: 6450, delivered: 6240, returned: 210, rate: "96.7%" },
  { courier: "Carrybee", shipments: 3276, delivered: 3180, returned: 96, rate: "97.1%" },
  { courier: "eCourier", shipments: 3008, delivered: 2860, returned: 148, rate: "95.1%" },
  { courier: "RedX", shipments: 2472, delivered: 2340, returned: 132, rate: "94.7%" },
  { courier: "Sundarban", shipments: 1416, delivered: 1320, returned: 96, rate: "93.2%" },
];
