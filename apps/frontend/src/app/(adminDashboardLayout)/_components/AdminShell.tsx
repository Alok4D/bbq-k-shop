"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import AdminSidebar from "./AdminSidebar";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[#FAF4F7] text-[#292129]">
      <AdminSidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E7DEE3] bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-[7px] bg-[#FF0080] text-[15px] font-semibold text-white">
              B
            </span>
            <div>
              <p className="text-[14px] font-semibold leading-none text-[#292129]">
                BBQ K Shop
              </p>
              <p className="mt-0.5 text-[11px] leading-none text-[#9E8C99]">
                Admin Panel
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open admin menu"
            className="flex size-9 cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            <Menu className="size-4.5" />
          </button>
        </header>

        <main className="w-full min-w-0 flex-1 p-4 sm:p-6 lg:p-[28px]">
          {children}
        </main>
      </div>
    </div>
  );
}
