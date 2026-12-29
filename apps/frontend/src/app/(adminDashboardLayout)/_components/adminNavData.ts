export interface AdminSubNavItem {
  label: string;
  href: string;
  dotColor?: "pink" | "muted";
}

export interface AdminNavItem {
  id: string;
  label: string;
  icon: string;
  href?: string;
  hasArrowOnly?: boolean;
  children?: AdminSubNavItem[];
}

export interface AdminNavSection {
  title?: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: "/images/admin/nav-dashboard.svg",
        href: "/dashboard",
      },
    ],
  },
  {
    title: "SALES",
    items: [
      {
        id: "orders",
        label: "Orders",
        icon: "/images/admin/nav-orders.svg",
        children: [
          { label: "Add New", href: "/dashboard/orders/new" },
          { label: "All Orders", href: "/dashboard/orders", dotColor: "pink" },
          { label: "Order Payments", href: "/dashboard/orders/payments" },
          { label: "Manual Payments", href: "/dashboard/orders/manual-payments" },
          { label: "Fraud-Check", href: "/dashboard/orders/fraud-check" },
        ],
      },
      {
        id: "products",
        label: "Products",
        icon: "/images/admin/nav-products.svg",
        children: [
          { label: "All Products", href: "/dashboard/products" },
          { label: "Trash", href: "/dashboard/products/trash" },
          { label: "Brands", href: "/dashboard/brands" },
          { label: "Product Types", href: "/dashboard/product-types" },
          { label: "Variant Options", href: "/dashboard/variant-options" },
          { label: "Categories", href: "/dashboard/categories" },
          { label: "Sub Category", href: "/dashboard/sub-categories" },
          { label: "Add New", href: "/dashboard/products/new" },
          { label: "Bulk Entry", href: "/dashboard/products/bulk-entry" },
          { label: "Product Reviews", href: "/dashboard/reviews" },
        ],
      },
      {
        id: "landing-pages",
        label: "Landing Pages",
        icon: "/images/admin/nav-landing.svg",
        href: "/dashboard/landing-pages",
      },
      {
        id: "user-activity",
        label: "User Activity",
        icon: "/images/admin/nav-activity.svg",
        href: "/dashboard/user-activity",
      },
      {
        id: "coupons",
        label: "Coupons",
        icon: "/images/admin/nav-coupons.svg",
        href: "/dashboard/coupons",
        hasArrowOnly: true,
      },
      {
        id: "reports",
        label: "Reports",
        icon: "/images/admin/nav-reports.svg",
        children: [
          { label: "Product Report", href: "/dashboard/reports/products" },
          { label: "Profit & Loss", href: "/dashboard/reports/profit-loss" },
          { label: "Inventory", href: "/dashboard/reports/inventory" },
          { label: "Customers", href: "/dashboard/reports/customers" },
          { label: "Couriers", href: "/dashboard/reports/couriers" },
        ],
      },
      {
        id: "customers",
        label: "Customers",
        icon: "/images/admin/nav-customers.svg",
        children: [
          { label: "All Customers", href: "/dashboard/customers" },
          { label: "Top Customers", href: "/dashboard/customers/top" },
          { label: "Blocked", href: "/dashboard/customers/blocked" },
        ],
      },
    ],
  },
  {
    title: "STOREFRONT",
    items: [
      {
        id: "homepage-setup",
        label: "Homepage Setup",
        icon: "/images/admin/nav-homepage.svg",
        children: [
          { label: "Banners", href: "/dashboard/homepage/banners" },
          { label: "Offer Popup", href: "/dashboard/homepage/offer-popup" },
        ],
      },
      {
        id: "blogs",
        label: "Blogs",
        icon: "/images/admin/nav-blogs.svg",
        children: [
          { label: "Blog Categories", href: "/dashboard/blogs/categories" },
          { label: "Blogs", href: "/dashboard/blogs" },
        ],
      },
      {
        id: "web-pages",
        label: "Web Pages",
        icon: "/images/admin/nav-pages.svg",
        children: [
          { label: "About Us", href: "/dashboard/pages/about" },
          { label: "Store Location", href: "/dashboard/pages/stores" },
          { label: "Terms & Conditions", href: "/dashboard/pages/terms" },
          { label: "Privacy Policy", href: "/dashboard/pages/privacy" },
          { label: "Glow Ai", href: "/dashboard/pages/glow-ai" },
          { label: "Skin School", href: "/dashboard/pages/skin-school" },
          { label: "Shipping & Delivery", href: "/dashboard/pages/shipping" },
          { label: "Return & Refund", href: "/dashboard/pages/return-policy" },
        ],
      },
      {
        id: "media-center",
        label: "Media Center",
        icon: "/images/admin/nav-media.svg",
        href: "/dashboard/media",
      },
      {
        id: "integration",
        label: "Integration",
        icon: "/images/admin/nav-integration.svg",
        children: [
          { label: "Payment Gateway", href: "/dashboard/integrations/payments" },
          { label: "Billing Software", href: "/dashboard/integrations/billing" },
          { label: "Couriers", href: "/dashboard/integrations/couriers" },
        ],
      },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        id: "settings",
        label: "Settings",
        icon: "/images/admin/nav-settings.svg",
        children: [
          { label: "Delivery", href: "/dashboard/settings/delivery" },
          { label: "SEO", href: "/dashboard/settings/seo" },
          { label: "Store Voices", href: "/dashboard/settings/store-voices" },
          { label: "Meta", href: "/dashboard/settings/meta" },
          { label: "Domain", href: "/dashboard/settings/domain" },
        ],
      },
      {
        id: "admins",
        label: "Admins",
        icon: "/images/admin/nav-admins.svg",
        children: [
          { label: "Admin Sessions", href: "/dashboard/admins/sessions" },
          { label: "Roles & Permissions", href: "/dashboard/admins/roles" },
          { label: "History", href: "/dashboard/admins/history" },
          { label: "Profile", href: "/dashboard/admins/profile" },
          { label: "Password", href: "/dashboard/admins/password" },
        ],
      },
    ],
  },
];
