"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";
import type { CustomerRow } from "./customersData";

interface CustomersTableProps {
  mode: "all" | "top" | "blocked";
  initialCustomers: CustomerRow[];
  totalSummary: string;
  showEmailFilter?: boolean;
  showAddButton?: boolean;
}

export default function CustomersTable({
  mode,
  initialCustomers,
  totalSummary,
  showEmailFilter = false,
  showAddButton = false,
}: CustomersTableProps) {
  const [customers, setCustomers] = useState<CustomerRow[]>(initialCustomers);
  const [phoneQuery, setPhoneQuery] = useState("");
  const [nameQuery, setNameQuery] = useState("");
  const [emailFilter, setEmailFilter] = useState("all");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const pq = phoneQuery.trim().toLowerCase();
    const nq = nameQuery.trim().toLowerCase();
    return customers.filter((c) => {
      if (pq && !c.phone.toLowerCase().includes(pq)) return false;
      if (nq && !c.name.toLowerCase().includes(nq)) return false;
      if (emailFilter === "has-email" && c.email === "—") return false;
      if (emailFilter === "no-email" && c.email !== "—") return false;
      return true;
    });
  }, [customers, phoneQuery, nameQuery, emailFilter]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const toggleBlock = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Blocked" : "Active" }
          : c,
      ),
    );
    setOpenMenuId(null);
    showNotice("Customer status updated.");
  };

  return (
    <div className="flex flex-col gap-[20px]">
      {/* Filter Toolbar */}
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="flex h-[42px] w-full items-center gap-2 rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] focus-within:border-[#FF0080] sm:w-[210px]">
            <input
              type="text"
              value={phoneQuery}
              onChange={(e) => setPhoneQuery(e.target.value)}
              placeholder="Phone Number"
              aria-label="Search by phone number"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
            />
            <Search className="size-4 shrink-0 text-[#9E8C99]" />
          </div>

          <div className="flex h-[42px] w-full items-center gap-2 rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] focus-within:border-[#FF0080] sm:w-[210px]">
            <input
              type="text"
              value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)}
              placeholder="Customer Name"
              aria-label="Search by customer name"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
            />
            <Search className="size-4 shrink-0 text-[#9E8C99]" />
          </div>

          {showEmailFilter && (
            <div className="relative">
              <select
                value={emailFilter}
                onChange={(e) => setEmailFilter(e.target.value)}
                aria-label="Find by email"
                className="h-[42px] cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[14px] pr-9 text-[13.5px] text-[#6B616B] focus:border-[#FF0080] focus:outline-none"
              >
                <option value="all">Find by email</option>
                <option value="has-email">With email</option>
                <option value="no-email">No email</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            </div>
          )}
        </div>

        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => showNotice("Customer list export started.")}
            className="h-[42px] cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-white px-[18px] text-[13px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Export
          </button>

          {showAddButton && (
            <Link
              href="/dashboard/customers/new"
              className="inline-flex h-[42px] items-center rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white transition-colors hover:bg-[#E00070]"
            >
              + Add Customer
            </Link>
          )}
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Table Card */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="w-[46px] px-[18px] py-[14px]">No</th>
                <th className="w-[56px] px-2 py-[14px]">User</th>
                <th className="px-3 py-[14px]">Name</th>
                <th className="px-3 py-[14px]">Phone</th>
                <th className="px-3 py-[14px]">Email</th>
                <th className="px-3 py-[14px]">Address</th>
                <th className="px-3 py-[14px]">Referral &amp; Points</th>
                <th className="px-3 py-[14px]">
                  {mode === "blocked" ? "Reason" : "Status"}
                </th>
                <th className="px-3 py-[14px]">Total</th>
                <th className="px-3 py-[14px]">Delivered</th>
                <th className="px-3 py-[14px]">Pending</th>
                <th className="px-3 py-[14px]">Canceled</th>
                <th className="px-[18px] py-[14px]">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={13}
                    className="px-6 py-12 text-center text-[13.5px] text-[#6B616B]"
                  >
                    No customers matched your search.
                  </td>
                </tr>
              ) : (
                filtered.map((customer, idx) => {
                  const isTop3 = mode === "top" && idx < 3;
                  return (
                    <tr
                      key={customer.id}
                      className="transition-colors hover:bg-[#FCF8FA]"
                    >
                      <td
                        className={`px-[18px] py-[14px] font-medium ${
                          isTop3 ? "font-semibold text-[#FF0080]" : "text-[#6B616B]"
                        }`}
                      >
                        {idx + 1}
                      </td>

                      <td className="px-2 py-[14px]">
                        <div className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6]">
                          <span className="text-[12px] font-semibold text-[#FF0080]">
                            {customer.initials}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <Link
                          href={`/dashboard/customers/${customer.id}`}
                          className="font-semibold text-[#292129] hover:text-[#FF0080]"
                        >
                          {customer.name}
                        </Link>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                        {customer.phone}
                      </td>

                      <td className="max-w-[165px] truncate px-3 py-[14px] text-[#6B616B]">
                        {customer.email}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                        {customer.address}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="text-[12px] font-semibold text-[#FF0080]">
                          {customer.referralCode ??
                            `BBQ${customer.initials}25`}
                        </p>
                        <p className="text-[11.5px] text-[#6B616B]">
                          {customer.pointsBalance ?? 0} pts
                          {(customer.pendingPoints ?? 0) > 0
                            ? ` (+${customer.pendingPoints} pending)`
                            : ""}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        {mode === "blocked" ? (
                          <span className="inline-flex items-center rounded-full bg-[#FDECEC] px-[10px] py-[4px] text-[12px] font-medium text-[#F04438]">
                            {customer.reason ?? "Blocked"}
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center rounded-full px-[12px] py-[4px] text-[12px] font-medium ${
                              customer.status === "Active"
                                ? "bg-[#ECFDF3] text-[#15803D]"
                                : "bg-[#FDECEC] text-[#F04438]"
                            }`}
                          >
                            {customer.status}
                          </span>
                        )}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">
                          {customer.totalOrders}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {customer.totalSpend}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">
                          {customer.deliveredCount}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {customer.deliveredSpend}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">
                          {customer.pendingCount}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {customer.pendingSpend}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">
                          {customer.canceledCount}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {customer.canceledSpend}
                        </p>
                      </td>

                      <td className="relative whitespace-nowrap px-[18px] py-[14px]">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId((prev) =>
                              prev === customer.id ? null : customer.id,
                            )
                          }
                          aria-expanded={openMenuId === customer.id}
                          className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                        >
                          Actions
                          <ChevronDown className="size-3.5" />
                        </button>

                        {openMenuId === customer.id && (
                          <div className="absolute right-[18px] top-[52px] z-20 min-w-[146px] overflow-hidden rounded-[8px] border border-[#E7DEE3] bg-white py-1 shadow-lg">
                            <Link
                              href={`/dashboard/customers/${customer.id}`}
                              onClick={() => setOpenMenuId(null)}
                              className="block w-full px-3.5 py-2 text-left text-[12.5px] text-[#292129] hover:bg-[#FAF4F7] hover:text-[#FF0080]"
                            >
                              View Details
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleBlock(customer.id)}
                              className={`block w-full cursor-pointer px-3.5 py-2 text-left text-[12.5px] hover:bg-[#FAF4F7] ${
                                customer.status === "Active"
                                  ? "text-[#F04438]"
                                  : "text-[#15803D]"
                              }`}
                            >
                              {customer.status === "Active"
                                ? "Block Customer"
                                : "Unblock Customer"}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E7DEE3] px-[20px] py-[14px] text-[12.5px] text-[#6B616B]">
          Showing 1–{filtered.length} of {totalSummary}
        </div>
      </section>
    </div>
  );
}
