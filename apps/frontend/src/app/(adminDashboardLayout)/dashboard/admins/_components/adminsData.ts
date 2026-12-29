export interface AdminSessionRow {
  id: string;
  initials: string;
  name: string;
  email: string;
  device: string;
  ip: string;
  location: string;
  loginTime: string;
  isCurrent?: boolean;
  status: "Current" | "Active";
}

export interface RoleMember {
  id: string;
  initials: string;
  name: string;
  phone: string;
  email: string;
  accessTags: string[];
  extraCount?: number;
  fullAccess?: boolean;
}

export interface RoleGroup {
  id: string;
  name: string;
  countLabel: string;
  members: RoleMember[];
}

export interface PermissionItem {
  id: string;
  title: string;
  description: string;
  sensitive?: boolean;
}

export interface PermissionGroup {
  id: string;
  title: string;
  description: string;
  items: PermissionItem[];
}

export const INITIAL_SESSIONS: AdminSessionRow[] = [
  {
    id: "s1",
    initials: "RU",
    name: "Rahim Uddin",
    email: "rahim@bbqkshop.com",
    device: "Chrome · Windows 11",
    ip: "103.87.214.12",
    location: "Dhaka",
    loginTime: "Today, 09:42 AM",
    isCurrent: true,
    status: "Current",
  },
  {
    id: "s2",
    initials: "FA",
    name: "Fatema Akter",
    email: "fatema@bbqkshop.com",
    device: "Chrome · Android",
    ip: "103.87.214.45",
    location: "Chattogram",
    loginTime: "Today, 08:15 AM",
    status: "Active",
  },
  {
    id: "s3",
    initials: "TH",
    name: "Tanvir Hasan",
    email: "tanvir@bbqkshop.com",
    device: "Firefox · Windows 10",
    ip: "103.87.215.08",
    location: "Dhaka",
    loginTime: "Yesterday, 06:30 PM",
    status: "Active",
  },
  {
    id: "s4",
    initials: "SR",
    name: "Sumaiya Rahman",
    email: "sumaiya@bbqkshop.com",
    device: "Safari · iPhone",
    ip: "103.87.216.77",
    location: "Gazipur",
    loginTime: "Yesterday, 11:05 AM",
    status: "Active",
  },
  {
    id: "s5",
    initials: "AI",
    name: "Ariful Islam",
    email: "ariful@bbqkshop.com",
    device: "Chrome · Windows 11",
    ip: "103.87.217.19",
    location: "Cumilla",
    loginTime: "1 Dec 2026, 03:48 PM",
    status: "Active",
  },
  {
    id: "s6",
    initials: "NJ",
    name: "Nusrat Jahan",
    email: "nusrat@bbqkshop.com",
    device: "Edge · Windows 11",
    ip: "103.87.218.63",
    location: "Dhaka",
    loginTime: "30 Nov 2026, 10:22 AM",
    status: "Active",
  },
];

export const ADMIN_ROLES: RoleGroup[] = [
  {
    id: "admin",
    name: "Admin",
    countLabel: "1 person",
    members: [
      {
        id: "m1",
        initials: "RU",
        name: "Rahim Uddin",
        phone: "01712-345678",
        email: "rahim@bbqkshop.com",
        accessTags: [],
        fullAccess: true,
      },
    ],
  },
  {
    id: "manager",
    name: "Manager",
    countLabel: "5 people",
    members: [
      {
        id: "m2",
        initials: "FA",
        name: "Fatema Akter",
        phone: "01819-223344",
        email: "fatema@bbqkshop.com",
        accessTags: ["Orders", "Products", "Reports"],
        extraCount: 3,
      },
      {
        id: "m3",
        initials: "SR",
        name: "Sumaiya Rahman",
        phone: "01911-556677",
        email: "sumaiya@bbqkshop.com",
        accessTags: ["Orders", "Customers"],
        extraCount: 2,
      },
      {
        id: "m4",
        initials: "TH",
        name: "Tanvir Hasan",
        phone: "01671-889900",
        email: "tanvir@bbqkshop.com",
        accessTags: ["Orders", "Payments"],
        extraCount: 1,
      },
      {
        id: "m5",
        initials: "AI",
        name: "Ariful Islam",
        phone: "01755-112233",
        email: "ariful@bbqkshop.com",
        accessTags: ["Products", "Blogs"],
        extraCount: 2,
      },
      {
        id: "m6",
        initials: "SA",
        name: "Sadia Afrin",
        phone: "01552-445566",
        email: "sadia@bbqkshop.com",
        accessTags: ["Orders", "Customers"],
      },
    ],
  },
  {
    id: "biller",
    name: "Biller",
    countLabel: "1 person",
    members: [
      {
        id: "m7",
        initials: "RI",
        name: "Rakibul Islam",
        phone: "01312-778899",
        email: "rakib@bbqkshop.com",
        accessTags: ["Payments", "Receipts", "Reports"],
      },
    ],
  },
  {
    id: "content-manager",
    name: "Content Manager",
    countLabel: "1 person",
    members: [
      {
        id: "m8",
        initials: "NJ",
        name: "Nusrat Jahan",
        phone: "01790-334455",
        email: "nusrat@bbqkshop.com",
        accessTags: ["Products", "Blogs", "Banners"],
      },
    ],
  },
  {
    id: "crm",
    name: "CRM",
    countLabel: "1 person",
    members: [
      {
        id: "m9",
        initials: "MC",
        name: "Mim Chowdhury",
        phone: "01671-221100",
        email: "mim@bbqkshop.com",
        accessTags: ["Customers", "Coupons", "Orders"],
      },
    ],
  },
];

export const DEFAULT_SELECTED_PERMISSIONS = [
  "view-dashboard",
  "view-sales-reports",
  "view-orders",
  "create-orders",
  "edit-order-details",
  "change-order-status",
  "view-products",
  "edit-products",
  "view-customers",
  "manage-blogs",
];

export const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    id: "dashboard-reports",
    title: "Dashboard & Reports",
    description: "Overview screens and sales reporting.",
    items: [
      {
        id: "view-dashboard",
        title: "View dashboard",
        description: "Open the main dashboard with KPIs and charts.",
      },
      {
        id: "view-sales-reports",
        title: "View sales reports",
        description: "Daily, weekly, monthly, yearly and custom reports.",
      },
      {
        id: "export-reports",
        title: "Export reports",
        description: "Download report data as Excel/PDF.",
      },
      {
        id: "view-abandoned",
        title: "View abandoned activity",
        description: "Abandoned wishlist, cart and checkout lists.",
      },
    ],
  },
  {
    id: "finance-profit",
    title: "Finance & Profit",
    description:
      "Money-sensitive figures. Grant these only to people who should see what the business pays and earns.",
    items: [
      {
        id: "view-cost-price",
        title: "View cost price (TP)",
        description: "See buying/purchase price on products, orders and reports.",
        sensitive: true,
      },
      {
        id: "view-profit-loss",
        title: "View profit & loss",
        description:
          "See estimated profit, margins and profit/loss figures across the panel.",
        sensitive: true,
      },
      {
        id: "view-payments",
        title: "View payments",
        description: "Order payment transactions received from customers.",
      },
      {
        id: "manage-payments",
        title: "Manage payments",
        description: "Record, adjust and verify payments against orders.",
      },
      {
        id: "view-invoices",
        title: "View invoices",
        description: "Subscription invoices issued to this shop.",
      },
      {
        id: "view-transactions",
        title: "View transactions",
        description: "Platform transaction history for this shop.",
      },
      {
        id: "manage-balance",
        title: "Manage account balance",
        description: "Shop balance, top-ups and order balance deductions.",
        sensitive: true,
      },
    ],
  },
  {
    id: "orders",
    title: "Orders",
    description: "Order list, order details and fulfilment.",
    items: [
      {
        id: "view-orders",
        title: "View orders",
        description: "Open the order list and order details.",
      },
      {
        id: "create-orders",
        title: "Create orders",
        description: "Place an order manually from the admin panel.",
      },
      {
        id: "edit-order-details",
        title: "Edit order details",
        description: "Change customer info, delivery address, charges and discounts.",
      },
      {
        id: "edit-order-items",
        title: "Edit order items",
        description: "Add or remove products on an existing order.",
      },
      {
        id: "change-order-status",
        title: "Change order status",
        description: "Move an order between pending, confirmed, delivered, etc.",
      },
      {
        id: "cancel-orders",
        title: "Cancel orders",
        description: "Cancel an order and trigger the related stock changes.",
      },
      {
        id: "delete-orders",
        title: "Delete orders",
        description: "Permanently remove an order record.",
      },
      {
        id: "manage-order-notes",
        title: "Manage order notes",
        description: "Add internal notes to an order.",
      },
      {
        id: "run-fraud-check",
        title: "Run fraud check",
        description: "Check a customer's courier delivery history.",
      },
      {
        id: "view-incomplete-orders",
        title: "View incomplete orders",
        description: "Orders that were started but never completed.",
      },
    ],
  },
  {
    id: "products",
    title: "Products",
    description: "The product catalog itself.",
    items: [
      {
        id: "view-products",
        title: "View products",
        description: "Browse the product list and product details.",
      },
      {
        id: "create-products",
        title: "Create products",
        description: "Add a new product.",
      },
      {
        id: "edit-products",
        title: "Edit products",
        description: "Change product details, pricing and images.",
      },
      {
        id: "delete-products",
        title: "Delete products",
        description: "Remove a product from the catalog.",
      },
      {
        id: "bulk-import-products",
        title: "Bulk import products",
        description: "Create products in bulk from a spreadsheet.",
      },
      {
        id: "manage-stock",
        title: "Manage stock",
        description: "Adjust available quantity and variant stock.",
      },
      {
        id: "manage-reviews",
        title: "Manage reviews",
        description: "Approve, reject or delete product reviews.",
      },
      {
        id: "manage-landing-pages",
        title: "Manage landing pages",
        description: "Product landing pages used for ad campaigns.",
      },
    ],
  },
  {
    id: "catalog",
    title: "Catalog structure",
    description: "Brands, categories and the other product taxonomies.",
    items: [
      {
        id: "view-catalog",
        title: "View catalog structure",
        description: "Read brands, categories and related lists.",
      },
      {
        id: "manage-brands",
        title: "Manage brands",
        description: "Create, edit and delete brands.",
      },
      {
        id: "manage-categories",
        title: "Manage categories",
        description: "Create, edit and delete categories.",
      },
      {
        id: "manage-sub-categories",
        title: "Manage sub categories",
        description: "Create, edit and delete sub categories.",
      },
      {
        id: "manage-product-types",
        title: "Manage product types",
        description: "Create, edit and delete product types.",
      },
      {
        id: "manage-origins",
        title: "Manage origins",
        description: "Country of origin list.",
      },
      {
        id: "manage-skin-types",
        title: "Manage skin types",
        description: "Skin type taxonomy.",
      },
      {
        id: "manage-skin-concerns",
        title: "Manage skin concerns",
        description: "Skin concern taxonomy.",
      },
    ],
  },
  {
    id: "customers",
    title: "Customers",
    description: "The customer directory.",
    items: [
      {
        id: "view-customers",
        title: "View customers",
        description: "Browse customers and their order history.",
      },
      {
        id: "edit-customers",
        title: "Edit customers",
        description: "Change customer profile and address details.",
      },
      {
        id: "suspend-customers",
        title: "Suspend customers",
        description: "Suspend a customer account or block an IP address.",
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    description: "Coupons, offers, content and outbound messaging.",
    items: [
      { id: "manage-coupons", title: "Manage coupon codes", description: "Create, edit and expire coupon codes." },
      { id: "view-coupon-orders", title: "View coupon orders", description: "Orders placed through a coupon code." },
      { id: "manage-offers", title: "Manage special offers", description: "Homepage special offer campaigns." },
      { id: "manage-banners", title: "Manage banners", description: "Storefront banner slots." },
      { id: "manage-popups", title: "Manage offer popups", description: "Promotional popup shown when a shopper opens the store." },
      { id: "manage-reels", title: "Manage reels", description: "Short video reels shown on the storefront." },
      { id: "manage-blogs", title: "Manage blogs", description: "Blog posts and blog categories." },
      { id: "manage-surveys", title: "Manage surveys", description: "Customer surveys and their responses." },
      { id: "send-sms", title: "Send SMS", description: "Send SMS to customers and view the SMS panel." },
    ],
  },
  {
    id: "storefront",
    title: "Storefront",
    description: "How the public shop looks.",
    items: [
      { id: "manage-homepage", title: "Manage homepage", description: "Homepage sections and their ordering." },
      { id: "use-theme-builder", title: "Use theme builder", description: "Homepage, product list and product detail builders." },
      { id: "manage-content-pages", title: "Manage content pages", description: "About, terms, privacy, shipping and return pages." },
      { id: "manage-media-center", title: "Manage media center", description: "Upload and organise images in the media center." },
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    description: "Couriers and delivery booking.",
    items: [
      { id: "view-couriers", title: "View couriers", description: "See the configured courier partners." },
      { id: "manage-couriers", title: "Manage couriers", description: "Add and configure courier partners and credentials." },
      { id: "book-courier", title: "Book courier delivery", description: "Send an order to Pathao, Steadfast or another courier." },
    ],
  },
  {
    id: "affiliate",
    title: "Affiliate",
    description: "The affiliate/collaborator programme.",
    items: [
      { id: "view-affiliate", title: "View affiliate dashboard", description: "Affiliate performance overview." },
      { id: "manage-affiliate-users", title: "Manage affiliate users", description: "Approve and edit affiliate accounts." },
      { id: "manage-affiliate-payments", title: "Manage affiliate payments", description: "Review and settle affiliate payouts." },
    ],
  },
  {
    id: "settings-apis",
    title: "Settings & APIs",
    description: "Shop configuration, third-party integrations and API credentials.",
    items: [
      { id: "view-settings", title: "View settings", description: "Open the settings area in read-only form." },
      { id: "manage-general-settings", title: "Manage general settings", description: "Shop identity, navbar, theme colours and meta tags." },
      { id: "manage-domain", title: "Manage domain", description: "Custom domain configuration." },
      { id: "manage-gateways", title: "Manage payment gateways", description: "bKash and other payment gateway credentials.", sensitive: true },
      { id: "manage-api-keys", title: "Manage API keys", description: "Create and revoke API credentials and webhook secrets for this shop.", sensitive: true },
      { id: "manage-integrations", title: "Manage integrations", description: "Analytics, pixels, SMS provider and other third-party integrations." },
    ],
  },
  {
    id: "administration",
    title: "Administration",
    description: "Panel users, roles and the audit trail.",
    items: [
      { id: "view-admin-users", title: "View admin users", description: "See who has access to this admin panel." },
      { id: "create-admin-users", title: "Create admin users", description: "Invite a new admin panel user." },
      { id: "edit-admin-users", title: "Edit admin users", description: "Change an admin user's details and assigned role." },
      { id: "suspend-admin-users", title: "Suspend admin users", description: "Revoke an admin user's access." },
      { id: "view-admin-sessions", title: "View admin sessions", description: "See where admin users are signed in, including device, browser and location." },
      { id: "manage-admin-sessions", title: "Manage admin sessions", description: "Sign out other admin users from their active sessions." },
      { id: "view-roles", title: "View roles", description: "See the roles configured for this shop." },
      { id: "manage-roles", title: "Manage roles", description: "Create roles and decide what each role is allowed to do. Reserved for the shop owner.", sensitive: true },
      { id: "view-activity-log", title: "View activity log", description: "Audit trail of who changed what." },
    ],
  },
];
