"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { ADMIN_NAV_SECTIONS } from "./adminNavData";

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const DEFAULT_EXPANDED = new Set([
  "orders",
  "products",
  "reports",
  "customers",
  "homepage-setup",
  "blogs",
  "web-pages",
  "integration",
  "settings",
  "admins",
]);

export default function AdminSidebar({
  mobileOpen = false,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Set<string>>(DEFAULT_EXPANDED);

  const toggleGroup = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const isRouteActive = (href?: string) => {
    if (!href) return false;
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <div className="flex h-full w-full flex-col bg-[#290D1A] text-[#D9C7D1]">
      {/* Brand Header */}
      <div className="flex shrink-0 items-center justify-between px-[20px] py-[22px]">
        <Link
          href="/dashboard"
          onClick={onCloseMobile}
          className="flex items-center gap-[12px]"
        >
          <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[8px] bg-[#FF0080] text-[20px] font-semibold leading-none text-white">
            B
          </span>
          <span className="flex flex-col leading-normal">
            <span className="whitespace-nowrap text-[18px] font-semibold text-white">
              BBQ K Shop
            </span>
            <span className="whitespace-nowrap text-[12px] font-normal text-[#9E8C99]">
              Admin Panel
            </span>
          </span>
        </Link>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close admin sidebar"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-[#D9C7D1] hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Scrollable Navigation */}
      <nav
        aria-label="Admin sidebar navigation"
        className="flex-1 overflow-y-auto px-[12px] pb-4 [scrollbar-color:#4D293B_transparent] [scrollbar-width:thin]"
      >
        <div className="flex flex-col gap-[2px]">
          {ADMIN_NAV_SECTIONS.map((section, sectionIdx) => (
            <div key={section.title ?? `section-${sectionIdx}`}>
              {section.title && (
                <p className="pb-[4px] pl-[10px] pt-[14px] text-[12px] font-semibold leading-normal tracking-wide text-[#9E8C99]">
                  {section.title}
                </p>
              )}

              <div className="flex flex-col gap-[2px]">
                {section.items.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isOpen = expanded.has(item.id);
                  const active = isRouteActive(item.href);

                  if (!hasChildren && item.href) {
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={onCloseMobile}
                        className={`flex h-[38px] items-center justify-between rounded-[8px] px-[10px] transition-colors ${
                          active
                            ? "bg-[#4B0B2A] text-white"
                            : "text-[#D9C7D1] hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-[12px]">
                          {active && (
                            <span
                              className="h-[18px] w-[3px] shrink-0 rounded-full bg-[#FF0080]"
                              aria-hidden="true"
                            />
                          )}
                          <img
                            src={item.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="size-[20px] shrink-0 object-contain"
                          />
                          <span className="whitespace-nowrap text-[14px] font-normal">
                            {item.label}
                          </span>
                        </span>
                        {item.hasArrowOnly && (
                          <span className="text-[14px] text-[#9E8C99]">›</span>
                        )}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.id} className="flex flex-col gap-[2px]">
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.id)}
                        aria-expanded={isOpen}
                        className="flex h-[38px] w-full cursor-pointer items-center justify-between rounded-[8px] px-[10px] text-[#D9C7D1] transition-colors hover:bg-white/5 hover:text-white"
                      >
                        <span className="flex items-center gap-[12px]">
                          <img
                            src={item.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="size-[20px] shrink-0 object-contain"
                          />
                          <span className="whitespace-nowrap text-[14px] font-normal">
                            {item.label}
                          </span>
                        </span>
                        <img
                          src="/images/admin/chevron-down-light.svg"
                          alt=""
                          width={16}
                          height={16}
                          className={`size-[16px] shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-0" : "-rotate-90"
                          }`}
                        />
                      </button>

                      {isOpen && item.children && (
                        <div className="flex gap-[12px] pl-[21px]">
                          <span
                            className="w-[2px] shrink-0 self-stretch bg-[#4D293B]"
                            aria-hidden="true"
                          />
                          <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                            {item.children.map((sub) => {
                              const subActive =
                                pathname === sub.href ||
                                (pathname === "/dashboard" &&
                                  sub.dotColor === "pink");
                              return (
                                <Link
                                  key={sub.href + sub.label}
                                  href={sub.href}
                                  onClick={onCloseMobile}
                                  className={`flex h-[30px] items-center gap-[10px] rounded-[8px] pl-[2px] pr-[10px] text-[14px] transition-colors ${
                                    subActive
                                      ? "font-medium text-white"
                                      : "font-normal text-[#D9C7D1] hover:text-white"
                                  }`}
                                >
                                  <span
                                    className={`size-[6px] shrink-0 rounded-full ${
                                      subActive
                                        ? "bg-[#FF0080]"
                                        : "bg-[#6E4A5C]"
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{sub.label}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Admin Profile Footer */}
      <div className="flex shrink-0 items-center gap-[12px] border-t border-white/5 px-[20px] pb-[18px] pt-[14px]">
        <img
          src="/images/admin/admin-avatar.png"
          alt="Shop Admin"
          width={38}
          height={38}
          className="size-[38px] shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 leading-normal">
          <p className="truncate text-[14px] font-medium text-white">
            Shop Admin
          </p>
          <p className="truncate text-[12px] font-normal text-[#9E8C99]">
            admin@bbqkshop.com
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[260px] lg:shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={onCloseMobile}
          className={`absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity duration-250 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`relative h-full w-[260px] max-w-[82vw] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  );
}
