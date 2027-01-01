"use client";

import Link from "next/link";
import UserPageHeader from "../_components/UserPageHeader";
import UserDashboardStatsRow from "./_components/UserDashboardStatsRow";

export default function UserDashboardPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="My Dashboard"
        subtitle="Welcome back to your BBQ K Shop account overview."
        action={
          <Link
            href="/products"
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[#FF0080] px-[16px] text-[13.5px] font-medium text-white transition-colors hover:bg-[#e00070]"
          >
            Shop K-Beauty
          </Link>
        }
      />

      <UserDashboardStatsRow />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <h2 className="text-[16px] font-semibold text-[#292129]">
          Recent Orders
        </h2>
        <p className="mt-1 text-[13.5px] text-[#6B616B]">
          Your recent orders and delivery updates will appear here.
        </p>
      </div>
    </div>
  );
}
