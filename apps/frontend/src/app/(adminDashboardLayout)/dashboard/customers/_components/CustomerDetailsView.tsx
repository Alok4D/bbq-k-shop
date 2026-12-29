"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  CUSTOMER_ORDER_HISTORY,
  type CustomerRow,
} from "./customersData";

interface CustomerDetailsViewProps {
  customer: CustomerRow;
}

const HISTORY_BADGE: Record<
  "Processing" | "Delivered" | "Canceled",
  string
> = {
  Processing: "bg-[#EFEAFF] text-[#6D28D9]",
  Delivered: "bg-[#ECFDF3] text-[#15803D]",
  Canceled: "bg-[#FDECEC] text-[#F04438]",
};

export default function CustomerDetailsView({
  customer,
}: CustomerDetailsViewProps) {
  const [status, setStatus] = useState(customer.status);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const toggleBlock = () => {
    const next = status === "Active" ? "Blocked" : "Active";
    setStatus(next);
    setToast(
      next === "Blocked"
        ? `${customer.name} has been blocked.`
        : `${customer.name} has been unblocked.`,
    );
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      {/* Header */}
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Customer Details
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Full order history of this customer
          </p>
        </div>

        <button
          type="button"
          onClick={toggleBlock}
          className={`h-[36px] cursor-pointer self-start rounded-[8px] border px-[16px] text-[13px] font-semibold transition-colors sm:self-auto ${
            status === "Active"
              ? "border-[#F04438] bg-white text-[#F04438] hover:bg-[#FEF2F2]"
              : "border-[#2FA84F] bg-white text-[#15803D] hover:bg-[#ECFDF3]"
          }`}
        >
          {status === "Active" ? "Block Customer" : "Unblock Customer"}
        </button>
      </header>

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Top Info Card + 2x2 KPIs */}
      <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]">
        {/* Profile Card */}
        <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
          <div className="flex items-center gap-[14px]">
            <div className="flex size-[56px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6]">
              <span className="text-[18px] font-semibold text-[#FF0080]">
                {customer.initials}
              </span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[18px] font-semibold text-[#292129]">
                {customer.name}
              </p>
              <p className="text-[12.5px] text-[#6B616B]">{customer.phone}</p>
              <span
                className={`mt-1.5 inline-flex rounded-full px-[10px] py-[3px] text-[11.5px] font-semibold ${
                  status === "Active"
                    ? "bg-[#ECFDF3] text-[#15803D]"
                    : "bg-[#FDECEC] text-[#F04438]"
                }`}
              >
                {status}
              </span>
            </div>
          </div>

          <div className="h-px w-full bg-[#F0E7EC]" />

          <dl className="flex flex-col gap-[12px] text-[13px]">
            {[
              { label: "District", value: customer.district },
              { label: "Address", value: customer.fullAddress },
              { label: "Email", value: customer.email },
              { label: "Customer since", value: customer.customerSince },
              { label: "Orders from", value: customer.ordersFrom },
              { label: "Total Spent", value: customer.totalSpend },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4"
              >
                <dt className="text-[#9E8C99]">{row.label}</dt>
                <dd className="text-right font-semibold text-[#292129]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 2x2 KPI Cards */}
        <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          {[
            { label: "Total Orders", value: customer.totalOrders },
            { label: "Delivered", value: customer.deliveredCount },
            { label: "Pending", value: customer.pendingCount },
            { label: "Canceled", value: customer.canceledCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]"
            >
              <p className="text-[13px] font-normal text-[#6B616B]">
                {stat.label}
              </p>
              <p className="text-[28px] font-semibold leading-tight text-[#292129]">
                {stat.value}
              </p>
            </div>
          ))}
        </section>
      </div>

      {/* Order History Section */}
      <div className="flex flex-col gap-[14px]">
        <div>
          <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
            Order History
          </h2>
          <p className="text-[12.5px] font-normal text-[#6B616B]">
            Every order this customer has placed
          </p>
        </div>

        <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                  <th className="w-[56px] px-[20px] py-[14px]">No</th>
                  <th className="px-3 py-[14px]">Order</th>
                  <th className="px-3 py-[14px]">Date</th>
                  <th className="px-3 py-[14px]">Items</th>
                  <th className="px-3 py-[14px]">Amount</th>
                  <th className="px-3 py-[14px]">Status</th>
                  <th className="px-[20px] py-[14px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
                {CUSTOMER_ORDER_HISTORY.map((order, idx) => (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-[#FCF8FA]"
                  >
                    <td className="px-[20px] py-[14px] text-[#6B616B]">
                      {idx + 1}
                    </td>
                    <td className="whitespace-nowrap px-3 py-[14px]">
                      <Link
                        href="/dashboard/orders"
                        className="font-semibold text-[#FF0080] hover:underline"
                      >
                        {order.orderNo}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                      {order.date}
                    </td>
                    <td className="px-3 py-[14px] font-medium text-[#292129]">
                      {order.items}
                    </td>
                    <td className="whitespace-nowrap px-3 py-[14px] font-semibold text-[#292129]">
                      {order.amount}
                    </td>
                    <td className="px-3 py-[14px]">
                      <span
                        className={`inline-flex rounded-full px-[12px] py-[4px] text-[12px] font-medium ${HISTORY_BADGE[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="relative whitespace-nowrap px-[20px] py-[14px]">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((prev) =>
                            prev === order.id ? null : order.id,
                          )
                        }
                        className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                      >
                        Actions
                        <ChevronDown className="size-3.5" />
                      </button>

                      {openMenuId === order.id && (
                        <div className="absolute right-[20px] top-[52px] z-20 min-w-[140px] overflow-hidden rounded-[8px] border border-[#E7DEE3] bg-white py-1 shadow-lg">
                          <Link
                            href="/dashboard/orders"
                            onClick={() => setOpenMenuId(null)}
                            className="block px-3.5 py-2 text-[12.5px] text-[#292129] hover:bg-[#FAF4F7] hover:text-[#FF0080]"
                          >
                            View Order
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              window.print();
                            }}
                            className="block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] text-[#292129] hover:bg-[#FAF4F7]"
                          >
                            Print Invoice
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#E7DEE3] px-[20px] py-[14px] text-[12.5px] text-[#6B616B]">
            Showing 1–{CUSTOMER_ORDER_HISTORY.length} of {customer.totalOrders}{" "}
            orders
          </div>
        </section>
      </div>
    </div>
  );
}
