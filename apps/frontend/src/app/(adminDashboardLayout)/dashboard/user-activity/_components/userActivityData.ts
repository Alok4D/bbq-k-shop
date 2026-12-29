export type ActivityCategory = "Order" | "Courier" | "Product" | "Login";

export interface ActivityStatCard {
  id: string;
  label: string;
  value: string;
  note: string;
  change?: string;
  positive?: boolean;
  iconBg: string;
  iconColor: string;
  iconName:
    | "users"
    | "cart"
    | "card"
    | "bag"
    | "activity"
    | "package"
    | "login";
}

export interface EmployeeActivityRow {
  id: string;
  initials: string;
  name: string;
  role: string;
  online: boolean;
  action: string;
  time: string;
}

export interface ActivityFeedItem {
  id: string;
  group: "Today" | "Yesterday";
  initials: string;
  avatarBg: string;
  avatarText: string;
  actor: string;
  action: string;
  highlight?: string;
  category: ActivityCategory;
  time: string;
}

export const USER_ACTIVITY_STATS: ActivityStatCard[] = [
  {
    id: "online-now",
    label: "Online Now",
    value: "128",
    note: "Peak 342 at 8 PM",
    change: "+24%",
    positive: true,
    iconBg: "#FDEFF6",
    iconColor: "#FF0080",
    iconName: "users",
  },
  {
    id: "added-to-cart",
    label: "Added to Cart",
    value: "1,240",
    note: "vs yesterday",
    change: "+6%",
    positive: true,
    iconBg: "#FDEFF6",
    iconColor: "#FF0080",
    iconName: "cart",
  },
  {
    id: "checkouts-started",
    label: "Checkouts Started",
    value: "864",
    note: "vs yesterday",
    change: "-3%",
    positive: false,
    iconBg: "#FDEFF6",
    iconColor: "#FF0080",
    iconName: "card",
  },
  {
    id: "orders-placed",
    label: "Orders Placed",
    value: "710",
    note: "vs yesterday",
    change: "+8%",
    positive: true,
    iconBg: "#FDEFF6",
    iconColor: "#FF0080",
    iconName: "bag",
  },
];

export const EMPLOYEE_ACTIVITY_STATS: ActivityStatCard[] = [
  {
    id: "active-users",
    label: "Active Users Today",
    value: "4",
    note: "of 6 team members",
    iconBg: "#FDEFF6",
    iconColor: "#FF0080",
    iconName: "users",
  },
  {
    id: "total-actions",
    label: "Total Actions",
    value: "1,284",
    note: "in the last 30 days",
    iconBg: "#F2EEFF",
    iconColor: "#7C5CFF",
    iconName: "activity",
  },
  {
    id: "orders-processed",
    label: "Orders Processed",
    value: "326",
    note: "confirmed, booked or shipped",
    iconBg: "#ECFDF3",
    iconColor: "#2FA84F",
    iconName: "package",
  },
  {
    id: "logins",
    label: "Logins",
    value: "18",
    note: "this week",
    iconBg: "#EFF6FF",
    iconColor: "#2E90FA",
    iconName: "login",
  },
];

export const EMPLOYEE_ACTIVITY_ROWS: EmployeeActivityRow[] = [
  {
    id: "e1",
    initials: "RU",
    name: "Rahim Uddin",
    role: "Admin",
    online: true,
    action: "Confirmed order #10482",
    time: "5 min ago",
  },
  {
    id: "e2",
    initials: "FA",
    name: "Fatema Akter",
    role: "Manager",
    online: true,
    action: "Booked courier for order #10481",
    time: "12 min ago",
  },
  {
    id: "e3",
    initials: "TH",
    name: "Tanvir Hasan",
    role: "Staff",
    online: true,
    action: "Added new product — COSRX Cleanser",
    time: "26 min ago",
  },
  {
    id: "e4",
    initials: "NJ",
    name: "Nusrat Jahan",
    role: "Staff",
    online: true,
    action: "Replied to 14 customer messages",
    time: "40 min ago",
  },
  {
    id: "e5",
    initials: "AI",
    name: "Ariful Islam",
    role: "Staff",
    online: false,
    action: "Marked order #10475 as On Hold",
    time: "1 hr ago",
  },
  {
    id: "e6",
    initials: "SR",
    name: "Sumaiya Rahman",
    role: "Manager",
    online: false,
    action: "Created coupon WINTER10",
    time: "2 hrs ago",
  },
  {
    id: "e7",
    initials: "KA",
    name: "Karim Ahmed",
    role: "Staff",
    online: true,
    action: "Verified manual payment for order #10479",
    time: "3 hrs ago",
  },
  {
    id: "e8",
    initials: "SA",
    name: "Sabbir Rahman",
    role: "Support",
    online: false,
    action: "Updated delivery note for order #10468",
    time: "4 hrs ago",
  },
];

export const ACTIVITY_FEED_ITEMS: ActivityFeedItem[] = [
  {
    id: "a1",
    group: "Today",
    initials: "SA",
    avatarBg: "#FDEFF6",
    avatarText: "#FF0080",
    actor: "Shop Admin",
    action: "confirmed order",
    highlight: "#10482",
    category: "Order",
    time: "5 min ago",
  },
  {
    id: "a2",
    group: "Today",
    initials: "RU",
    avatarBg: "#F2EEFF",
    avatarText: "#7C5CFF",
    actor: "Rahim Uddin",
    action: "booked Pathao Courier for order",
    highlight: "#10452",
    category: "Courier",
    time: "18 min ago",
  },
  {
    id: "a3",
    group: "Today",
    initials: "KA",
    avatarBg: "#EFF6FF",
    avatarText: "#2E90FA",
    actor: "Karim Ahmed",
    action: "called the customer of order",
    highlight: "#10396",
    category: "Order",
    time: "32 min ago",
  },
  {
    id: "a4",
    group: "Today",
    initials: "SA",
    avatarBg: "#FDEFF6",
    avatarText: "#FF0080",
    actor: "Shop Admin",
    action: "updated the price of",
    highlight: "KUNDAL Shampoo Cherry Blossom",
    category: "Product",
    time: "1 hr ago",
  },
  {
    id: "a5",
    group: "Today",
    initials: "SR",
    avatarBg: "#ECFDF3",
    avatarText: "#16A34A",
    actor: "Sabbir Rahman",
    action: "logged in from Dhaka",
    category: "Login",
    time: "2 hrs ago",
  },
  {
    id: "a6",
    group: "Today",
    initials: "RU",
    avatarBg: "#F2EEFF",
    avatarText: "#7C5CFF",
    actor: "Rahim Uddin",
    action: "cancelled order",
    highlight: "#10363",
    category: "Order",
    time: "3 hrs ago",
  },
  {
    id: "a7",
    group: "Yesterday",
    initials: "SA",
    avatarBg: "#FDEFF6",
    avatarText: "#FF0080",
    actor: "Shop Admin",
    action: "added a new product —",
    highlight: "APLB Glutathione Body Lotion 300ml",
    category: "Product",
    time: "Yesterday · 08:42 PM",
  },
  {
    id: "a8",
    group: "Yesterday",
    initials: "KA",
    avatarBg: "#EFF6FF",
    avatarText: "#2E90FA",
    actor: "Karim Ahmed",
    action: "recovered incomplete order",
    highlight: "#INC-2074",
    category: "Order",
    time: "Yesterday · 06:15 PM",
  },
  {
    id: "a9",
    group: "Yesterday",
    initials: "SA",
    avatarBg: "#FDEFF6",
    avatarText: "#FF0080",
    actor: "Shop Admin",
    action: "booked Carrybee Courier for order",
    highlight: "#10440",
    category: "Courier",
    time: "Yesterday · 04:30 PM",
  },
  {
    id: "a10",
    group: "Yesterday",
    initials: "SR",
    avatarBg: "#ECFDF3",
    avatarText: "#16A34A",
    actor: "Sabbir Rahman",
    action: "logged in from Chattogram",
    category: "Login",
    time: "Yesterday · 09:12 AM",
  },
];

export const EXTRA_ACTIVITY_ITEMS: ActivityFeedItem[] = [
  {
    id: "a11",
    group: "Yesterday",
    initials: "FA",
    avatarBg: "#FDEFF6",
    avatarText: "#FF0080",
    actor: "Fatema Akter",
    action: "verified manual payment for order",
    highlight: "#10421",
    category: "Order",
    time: "Yesterday · 08:15 AM",
  },
  {
    id: "a12",
    group: "Yesterday",
    initials: "TH",
    avatarBg: "#F2EEFF",
    avatarText: "#7C5CFF",
    actor: "Tanvir Hasan",
    action: "updated stock quantity for",
    highlight: "Anua Heartleaf Toner",
    category: "Product",
    time: "Yesterday · 07:48 AM",
  },
];

export const CATEGORY_BADGE_STYLE: Record<
  ActivityCategory,
  { wrap: string; dot: string; text: string }
> = {
  Order: {
    wrap: "bg-[#FFE6F2]",
    dot: "bg-[#FF0080]",
    text: "text-[#D6006B]",
  },
  Courier: {
    wrap: "bg-[#E6FAF7]",
    dot: "bg-[#12B5A5]",
    text: "text-[#0F766E]",
  },
  Product: {
    wrap: "bg-[#EFEAFF]",
    dot: "bg-[#7C5CFF]",
    text: "text-[#6D28D9]",
  },
  Login: {
    wrap: "bg-[#F2E9EE]",
    dot: "bg-[#6B616B]",
    text: "text-[#4B434B]",
  },
};
