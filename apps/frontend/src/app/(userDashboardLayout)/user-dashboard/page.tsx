"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Gift } from "lucide-react";
import UserPageHeader from "../_components/UserPageHeader";
import UserStatusBadge from "../_components/UserStatusBadge";
import {
  INITIAL_USER_REFERRAL,
  USER_ORDERS_DATA,
} from "../_components/userDashboardData";
import UserDashboardStatsRow from "./_components/UserDashboardStatsRow";

export default function UserDashboardPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(INITIAL_USER_REFERRAL.code).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

      {/* Referral Quick Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#FF0080]/20 bg-gradient-to-r from-[#FFE6F2] via-[#FFF5FA] to-white p-[20px] sm:flex-row sm:items-center">
        <div className="flex items-start gap-[14px]">
          <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[10px] bg-[#FF0080] text-white">
            <Gift className="size-[20px]" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Share Your Referral Code &amp; Earn Free Products
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6B616B]">
              When friends shop using your code, you earn product points once
              their order is delivered.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-[10px]">
          <div className="flex h-[40px] items-center gap-[8px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px]">
            <span className="text-[13.5px] font-semibold tracking-wide text-[#292129]">
              {INITIAL_USER_REFERRAL.code}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-[#FF0080] hover:underline"
            >
              {copied ? (
                <>
                  <Check className="size-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <Link
            href="/user-dashboard/rewards"
            className="inline-flex h-[40px] items-center gap-[6px] rounded-[8px] border border-[#FF0080] bg-white px-[14px] text-[13px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080] hover:text-white"
          >
            <span>Redeem Points</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="flex items-center justify-between border-b border-[#E7DEE3] px-[20px] py-[16px]">
          <div>
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Recent Orders
            </h2>
            <p className="text-[12.5px] text-[#6B616B]">
              Track your latest purchases and delivery updates.
            </p>
          </div>
          <Link
            href="/user-dashboard/orders"
            className="text-[13px] font-medium text-[#FF0080] hover:underline"
          >
            View All Orders
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7]/60 text-[12px] font-semibold text-[#6B616B]">
                <th className="px-[20px] py-[12px]">Order ID</th>
                <th className="px-[20px] py-[12px]">Date</th>
                <th className="px-[20px] py-[12px]">Items</th>
                <th className="px-[20px] py-[12px]">Total</th>
                <th className="px-[20px] py-[12px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7DEE3]">
              {USER_ORDERS_DATA.slice(0, 3).map((order) => (
                <tr key={order.orderId} className="hover:bg-[#FAF4F7]/40">
                  <td className="px-[20px] py-[14px] font-semibold text-[#292129]">
                    #{order.orderId}
                  </td>
                  <td className="px-[20px] py-[14px] text-[#6B616B]">
                    {order.date}
                  </td>
                  <td className="max-w-[260px] truncate px-[20px] py-[14px] text-[#292129]">
                    {order.itemsSummary}
                  </td>
                  <td className="px-[20px] py-[14px] font-medium text-[#292129]">
                    {order.totalPayable === 0 ? "Free (Points)" : `৳${order.totalPayable}`}
                  </td>
                  <td className="px-[20px] py-[14px]">
                    <UserStatusBadge label={order.status} tone={order.tone} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
