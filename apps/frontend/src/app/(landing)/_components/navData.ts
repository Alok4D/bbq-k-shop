export type DropdownKey = "category" | "brands" | "skincare";

export interface NavItem {
  label: string;
  href: string;
}

export const DROPDOWN_DATA: Record<DropdownKey, NavItem[]> = {
  category: [
    { label: "Cleansers", href: "/category/cleansers" },
    { label: "Serums & Essences", href: "/category/serums" },
    { label: "Moisturizers", href: "/category/moisturizers" },
    { label: "Sunscreens", href: "/category/sunscreens" },
  ],
  brands: [
    { label: "COSRX", href: "/brands/cosrx" },
    { label: "CeraVe", href: "/brands/cerave" },
    { label: "The Ordinary", href: "/brands/the-ordinary" },
    { label: "Beauty of Joseon", href: "/brands/beauty-of-joseon" },
  ],
  skincare: [
    { label: "Acne & Blemish", href: "/skin-care/acne" },
    { label: "Brightening", href: "/skin-care/brightening" },
    { label: "Anti-Aging", href: "/skin-care/anti-aging" },
    { label: "Hydration", href: "/skin-care/hydration" },
  ],
};

export const DROPDOWN_TITLES: Record<DropdownKey, string> = {
  category: "Shop by Category",
  brands: "Popular Brands",
  skincare: "Skin Care Concerns",
};
