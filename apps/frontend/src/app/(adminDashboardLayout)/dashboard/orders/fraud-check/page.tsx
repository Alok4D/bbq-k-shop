"use client";

import { useState } from "react";
import { X } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import AdminPagination from "../../../_components/AdminPagination";
import AdminStatusBadge from "../../../_components/AdminStatusBadge";
import {
  FRAUD_CUSTOMERS,
  SAMPLE_FRAUD_RESULT,
  STATUS_TONE,
  type FraudCustomerRow,
} from "../_components/ordersData";

export default function FraudCheckPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [headerRange, setHeaderRange] = useState("Last 30 Days");
  const [phoneInput, setPhoneInput] = useState("");
  const [result, setResult] = useState<FraudCustomerRow>(SAMPLE_FRAUD_RESULT);
  const [isSample, setIsSample] = useState(true);
  const [customers, setCustomers] =
    useState<FraudCustomerRow[]>(FRAUD_CUSTOMERS);
  const [page, setPage] = useState(1);
  const [historyTarget, setHistoryTarget] = useState<FraudCustomerRow | null>(
    null,
  );

  const handleCheckCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phoneInput.replace(/\D/g, "");
    if (!cleaned) {
      setResult(SAMPLE_FRAUD_RESULT);
      setIsSample(true);
      return;
    }

    const found = customers.find((c) =>
      c.phone.replace(/\D/g, "").includes(cleaned),
    );
    if (found) {
      setResult(found);
      setIsSample(false);
    } else {
      setResult({
        id: "lookup",
        name: "Unknown Customer",
        phone: phoneInput.trim(),
        totalOrders: 3,
        delivered: 3,
        returned: 0,
        cancelled: 0,
        risk: "Low",
      });
      setIsSample(false);
    }
  };

  const toggleBlock = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, blocked: !c.blocked } : c)),
    );
  };

  const visibleCustomers = searchQuery.trim()
    ? customers.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          c.phone.includes(searchQuery.trim()),
      )
    : customers;

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Fraud-Check"
        subtitle="Check a customer’s order history before you confirm — spot fake orders early"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        range={headerRange}
        onRangeChange={setHeaderRange}
      />

      {/* Check a Customer Card */}
      <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
        <div className="flex items-center gap-[10px]">
          <span
            className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
            aria-hidden="true"
          />
          <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
            Check a Customer
          </h2>
        </div>

        <form
          onSubmit={handleCheckCustomer}
          className="flex flex-col gap-[12px] sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="Enter phone number — 01XXXXXXXXX"
            aria-label="Enter phone number"
            className="h-[44px] w-full rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[14px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none sm:max-w-[420px]"
          />
          <button
            type="submit"
            className="h-[44px] shrink-0 cursor-pointer rounded-[8px] bg-[#FF0080] px-[22px] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            Check Customer
          </button>
        </form>

        {/* Result Box */}
        <div className="flex flex-col gap-[14px] rounded-[12px] bg-[#FDF7FA] p-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[15px] font-semibold text-[#292129]">
              {isSample ? "Sample Result — " : "Result — "}
              {result.name} · {result.phone}
            </p>
            <AdminStatusBadge
              label={`Risk: ${result.risk}`}
              tone={STATUS_TONE[result.risk] ?? "amber"}
              bordered={false}
            />
          </div>

          <div className="grid grid-cols-2 gap-[12px] lg:grid-cols-4">
            {[
              { label: "Total Orders", value: result.totalOrders },
              { label: "Delivered", value: result.delivered },
              { label: "Returned", value: result.returned },
              { label: "Cancelled", value: result.cancelled },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-[4px] rounded-[10px] border border-[#E7DEE3] bg-white p-[15px]"
              >
                <p className="text-[12px] font-normal text-[#6B616B]">
                  {stat.label}
                </p>
                <p className="text-[22px] font-semibold leading-tight text-[#292129]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[12px] font-normal text-[#6B616B]">
          Results are sample data — run a check above to see a customer’s full
          history.
        </p>
      </section>

      {/* Fraud Customers Card */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-[22px] py-[20px]">
          <div className="flex items-center gap-[10px]">
            <span
              className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
              aria-hidden="true"
            />
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Fraud Customers
            </h2>
          </div>

          <div className="flex items-center gap-[10px]">
            <span className="rounded-full bg-[#F2E9EE] px-[12px] py-[5px] text-[12px] font-medium text-[#292129]">
              100 Flagged
            </span>
            <span className="rounded-full bg-[#FDECEC] px-[12px] py-[5px] text-[12px] font-medium text-[#F04438]">
              38 High Risk
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-y border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="px-[22px] py-[13px]">Customer</th>
                <th className="px-3 py-[13px]">Total Orders</th>
                <th className="px-3 py-[13px]">Delivered</th>
                <th className="px-3 py-[13px]">Returned</th>
                <th className="px-3 py-[13px]">Risk</th>
                <th className="px-[22px] py-[13px]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
              {visibleCustomers.map((c) => (
                <tr
                  key={c.id}
                  className="transition-colors hover:bg-[#FCF8FA]"
                >
                  <td className="px-[22px] py-[12px]">
                    <p className="font-medium text-[#292129]">{c.name}</p>
                    <p className="text-[12px] text-[#9E8C99]">{c.phone}</p>
                  </td>
                  <td className="px-3 py-[12px] font-medium text-[#292129]">
                    {c.totalOrders}
                  </td>
                  <td className="px-3 py-[12px] font-medium text-[#292129]">
                    {c.delivered}
                  </td>
                  <td className="px-3 py-[12px] font-medium text-[#292129]">
                    {c.returned}
                  </td>
                  <td className="px-3 py-[12px]">
                    <AdminStatusBadge
                      label={c.risk}
                      tone={STATUS_TONE[c.risk] ?? "red"}
                      bordered={false}
                    />
                  </td>
                  <td className="whitespace-nowrap px-[22px] py-[12px]">
                    <div className="flex items-center gap-[8px]">
                      <button
                        type="button"
                        onClick={() => toggleBlock(c.id)}
                        className={`h-[32px] cursor-pointer rounded-[8px] px-[16px] text-[12.5px] font-semibold transition-colors ${
                          c.blocked
                            ? "border border-[#BBF7D0] bg-[#ECFDF3] text-[#15803D]"
                            : "bg-[#FF0080] text-white hover:bg-[#E00070]"
                        }`}
                      >
                        {c.blocked ? "Unblock" : "Block"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setHistoryTarget(c)}
                        className="h-[32px] cursor-pointer rounded-[8px] border border-[#D9C7D1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                      >
                        History
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AdminPagination
          summary={`Showing 1–${visibleCustomers.length} of 100 fraud customers`}
          currentPage={page}
          totalPagesLabel="17"
          onPageChange={setPage}
        />
      </section>

      {/* Customer History Modal */}
      {historyTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setHistoryTarget(null)}
        >
          <div
            className="w-full max-w-[440px] rounded-[14px] bg-white p-[24px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[18px] font-semibold text-[#292129]">
                  {historyTarget.name}
                </h3>
                <p className="text-[12.5px] text-[#6B616B]">
                  {historyTarget.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHistoryTarget(null)}
                aria-label="Close modal"
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-[#6B616B] hover:bg-[#FAF4F7]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-[13px]">
              <div className="rounded-[8px] bg-[#FAF4F7] p-3">
                <p className="text-[#6B616B]">Total Orders</p>
                <p className="text-[18px] font-semibold text-[#292129]">
                  {historyTarget.totalOrders}
                </p>
              </div>
              <div className="rounded-[8px] bg-[#ECFDF3] p-3">
                <p className="text-[#15803D]">Delivered</p>
                <p className="text-[18px] font-semibold text-[#15803D]">
                  {historyTarget.delivered}
                </p>
              </div>
              <div className="rounded-[8px] bg-[#FFF8E8] p-3">
                <p className="text-[#B45309]">Returned</p>
                <p className="text-[18px] font-semibold text-[#B45309]">
                  {historyTarget.returned}
                </p>
              </div>
              <div className="rounded-[8px] bg-[#FEF2F2] p-3">
                <p className="text-[#DC2626]">Cancelled</p>
                <p className="text-[18px] font-semibold text-[#DC2626]">
                  {historyTarget.cancelled}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setHistoryTarget(null)}
              className="mt-5 h-[40px] w-full cursor-pointer rounded-[8px] bg-[#FF0080] text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
