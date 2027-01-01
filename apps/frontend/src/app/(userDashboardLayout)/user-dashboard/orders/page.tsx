"use client";

import { useState } from "react";
import UserPageHeader from "../../_components/UserPageHeader";

export default function UserOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="My Orders"
        subtitle="Track your purchases, invoices, and delivery status."
        showSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search by order ID..."
      />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <p className="text-[14px] text-[#6B616B]">
          No orders found yet.
        </p>
      </div>
    </div>
  );
}
