"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  BadgePercent,
  ChevronDown,
  ChevronRight,
  Phone,
  Sparkle,
  Truck,
  X,
} from "lucide-react";
import { ALL_TOP_CATEGORIES } from "@/app/categories/_components/categoriesData";
import { DROPDOWN_DATA, type DropdownKey } from "./navData";

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const DIRECT_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/products" },
  { label: "Best Seller", href: "/best-seller" },
  { label: "Combo Sets", href: "/combo" },
  { label: "Glow Ai", href: "/glow-ai", icon: true },
  { label: "Skin School", href: "/skin-school" },
  { label: "Compare", href: "/compare" },
  { label: "Refer & Earn", href: "/refer-and-earn" },
];

const ACCORDIONS: {
  key: DropdownKey;
  title: string;
  items: { label: string; href: string }[];
}[] = [
  {
    key: "category",
    title: "Categories",
    items: [
      ...ALL_TOP_CATEGORIES.slice(0, 6).map((cat) => ({
        label: cat.name,
        href: cat.href,
      })),
      ...DROPDOWN_DATA.category.filter(
        (item) =>
          !ALL_TOP_CATEGORIES.slice(0, 6).some((c) => c.href === item.href),
      ),
    ],
  },
  {
    key: "skincare",
    title: "Skin Care",
    items: DROPDOWN_DATA.skincare,
  },
  {
    key: "brands",
    title: "Brands",
    items: DROPDOWN_DATA.brands,
  },
];

export default function MobileMenuDrawer({
  isOpen,
  onClose,
}: MobileMenuDrawerProps) {
  const [mounted, setMounted] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<DropdownKey | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const toggleAccordion = (key: DropdownKey) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[70] md:hidden ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#290D1A]/45 backdrop-blur-[1.5px] transition-opacity duration-300 ease-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Left Slide-Out Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`relative flex h-full w-[82%] max-w-[320px] flex-col bg-white shadow-[8px_0_32px_rgba(41,13,26,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#F3ECF0] px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="text-[20px] font-bold tracking-[-0.02em] text-[#FF0080]"
          >
            BBQ K Shop
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#E7DEE3] text-[#333333] transition-colors hover:border-[#FF0080] hover:bg-[#FFF5FA] hover:text-[#FF0080]"
          >
            <X className="size-4" strokeWidth={2} />
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto [-webkit-overflow-scrolling:touch]">
          <div className="divide-y divide-[#F3ECF0]">
            {/* Expandable Category Accordions */}
            {ACCORDIONS.map(({ key, title, items }) => {
              const expanded = openAccordion === key;
              return (
                <div key={key}>
                  <button
                    type="button"
                    onClick={() => toggleAccordion(key)}
                    aria-expanded={expanded}
                    className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left text-[15px] font-medium text-[#292129] transition-colors hover:bg-[#FFF9FC] hover:text-[#FF0080]"
                  >
                    <span>{title}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-[#52454D] transition-transform duration-200 ${
                        expanded ? "rotate-180 text-[#FF0080]" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                      expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col bg-[#FFF9FC] px-3 py-1.5">
                        {items.map((item) => (
                          <Link
                            key={item.href + item.label}
                            href={item.href}
                            onClick={onClose}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] text-[#333333] transition-colors hover:bg-[#FFE6F2] hover:text-[#FF0080]"
                          >
                            <span>{item.label}</span>
                            <ChevronRight className="size-3.5 text-[#9E8C99]" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Direct Navigation Links */}
            {DIRECT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between px-5 py-3.5 text-[15px] font-medium text-[#292129] transition-colors hover:bg-[#FFF9FC] hover:text-[#FF0080]"
              >
                <span className="inline-flex items-center gap-2">
                  {link.icon && (
                    <Sparkle className="size-4 fill-[#FF0080] text-[#FF0080]" />
                  )}
                  <span>{link.label}</span>
                </span>
                <ChevronRight className="size-4 text-[#C7BAC2]" />
              </Link>
            ))}
          </div>

          {/* Highlighted Offers Strip (Brand Pink) */}
          <div className="px-4 py-3">
            <Link
              href="/offers"
              onClick={onClose}
              className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#FF0080] to-[#FF3B9A] px-4 py-3 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(255,0,128,0.28)] transition-opacity hover:opacity-95"
            >
              <span className="inline-flex items-center gap-2">
                <BadgePercent className="size-4.5" strokeWidth={2} />
                <span>Offers &amp; Deals</span>
              </span>
              <ChevronRight className="size-4" strokeWidth={2.2} />
            </Link>
          </div>

          {/* Support Quick Links */}
          <div className="grid grid-cols-2 gap-2 px-4 pb-4">
            <Link
              href="/track-order"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E7DEE3] bg-white px-2.5 py-2 text-[12.5px] font-medium text-[#333333] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              <Truck className="size-3.5 text-[#FF0080]" />
              <span>Track Order</span>
            </Link>
            <a
              href="tel:+8801723914141"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E7DEE3] bg-white px-2.5 py-2 text-[12.5px] font-medium text-[#333333] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              <Phone className="size-3.5 text-[#FF0080]" />
              <span>Call Support</span>
            </a>
          </div>
        </div>

        {/* Drawer Footer: Login / Signup + Follow Us */}
        <div className="shrink-0 border-t border-[#F3ECF0] bg-[#FFF9FC] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <p className="text-center text-[14px] font-medium text-[#52454D]">
            <Link
              href="/login"
              onClick={onClose}
              className="font-semibold text-[#FF0080] hover:underline"
            >
              Log In
            </Link>{" "}
            or{" "}
            <Link
              href="/login"
              onClick={onClose}
              className="font-semibold text-[#FF0080] hover:underline"
            >
              Sign Up
            </Link>
          </p>

          <div className="mt-3 flex flex-col items-center gap-2">
            <span className="text-[12px] font-medium text-[#52454D]">
              Follow Us
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-8 items-center justify-center rounded-full bg-white text-[#292129] shadow-2xs ring-1 ring-[#E7DEE3] transition-colors hover:bg-[#FFE6F2] hover:ring-[#FF0080]/30"
              >
                <img
                  src="/images/contact/facebook.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 object-contain"
                />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-8 items-center justify-center rounded-full bg-white text-[#292129] shadow-2xs ring-1 ring-[#E7DEE3] transition-colors hover:bg-[#FFE6F2] hover:ring-[#FF0080]/30"
              >
                <img
                  src="/images/contact/instagram.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 object-contain"
                />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex size-8 items-center justify-center rounded-full bg-white text-[#292129] shadow-2xs ring-1 ring-[#E7DEE3] transition-colors hover:bg-[#FFE6F2] hover:ring-[#FF0080]/30"
              >
                <img
                  src="/images/contact/youtube.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
