import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  ShoppingBag,
  Heart,
  MapPin,
  Sparkles,
  Gift,
  Star,
  UserCog,
  Store,
} from "lucide-react";

export interface UserSubNavItem {
  label: string;
  href: string;
}

export interface UserNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href?: string;
  children?: UserSubNavItem[];
}

export interface UserNavSection {
  title?: string;
  items: UserNavItem[];
}

export const USER_NAV_SECTIONS: UserNavSection[] = [
  {
    items: [
      {
        id: "overview",
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/user-dashboard",
      },
      {
        id: "orders",
        label: "My Orders",
        icon: ShoppingBag,
        href: "/user-dashboard/orders",
      },
      {
        id: "wishlist",
        label: "Wishlist",
        icon: Heart,
        href: "/user-dashboard/wishlist",
      },
      {
        id: "reviews",
        label: "My Reviews",
        icon: Star,
        href: "/user-dashboard/reviews",
      },
      {
        id: "skin-profile",
        label: "Skin Profile",
        icon: Sparkles,
        href: "/user-dashboard/skin-profile",
      },
      {
        id: "rewards",
        label: "Rewards & Coupons",
        icon: Gift,
        href: "/user-dashboard/rewards",
      },
      {
        id: "addresses",
        label: "Addresses",
        icon: MapPin,
        href: "/user-dashboard/addresses",
      },
      {
        id: "profile",
        label: "Profile & Security",
        icon: UserCog,
        href: "/user-dashboard/profile",
      },
      {
        id: "back-to-shop",
        label: "Back to Shop",
        icon: Store,
        href: "/",
      },
    ],
  },
];
