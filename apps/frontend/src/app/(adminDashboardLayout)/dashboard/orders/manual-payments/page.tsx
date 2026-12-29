"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import AdminPagination from "../../../_components/AdminPagination";
import AdminStatusBadge from "../../../_components/AdminStatusBadge";
import {
  MANUAL_PAYMENTS,
  STATUS_TONE,
  type ManualPaymentRow,
} from "../_components/ordersData";
import OrdersToolbar from "../_components/OrdersToolbar";

const STATUS_OPTS = ["All", "Verified", "Pending", "Rejected"] as const;
const METHOD_OPTS = [
  "All Methods",
  "bKash",
  "Cash",
  "Nagad",
  "Bank Transfer",
  "Rocket",
] as const;
const RANGE_OPTS = ["Today", "Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

export default function ManualPaymentsPage() {
  const [rows, setRows] = useState<ManualPaymentRow[]>(MANUAL_PAYMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [headerRange, setHeaderRange] = useState("Last 30 Days");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All Methods");
  const [toolbarRange, setToolbarRange] = useState("Last 30 Days");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(["#10482"]),
  );
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((row) => {
      if (q) {
        const hit =
          row.id.toLowerCase().includes(q) ||
          row.customer.toLowerCase().includes(q) ||
          row.phone.toLowerCase().includes(q) ||
          row.reference.toLowerCase().includes(q) ||
          row.recordedBy.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (statusFilter !== "All" && row.status !== statusFilter) return false;
      if (methodFilter !== "All Methods" && row.method !== methodFilter) {
        return false;
      }
      return true;
    });
  }, [rows, searchQuery, statusFilter, methodFilter]);

  const allChecked =
    filteredRows.length > 0 && filteredRows.every((r) => selectedIds.has(r.id));

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedIds(
      allChecked ? new Set() : new Set(filteredRows.map((r) => r.id)),
    );
  };

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const updateStatus = (id: string, status: ManualPaymentRow["status"]) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row)),
    );
    showNotice(`Payment ${id} marked as ${status}.`);
  };

  const verifySelected = () => {
    if (selectedIds.size === 0) {
      showNotice("Select at least one payment to verify.");
      return;
    }
    setRows((prev) =>
      prev.map((row) =>
        selectedIds.has(row.id) ? { ...row, status: "Verified" } : row,
      ),
    );
    showNotice(`${selectedIds.size} selected payment(s) verified.`);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Manual Payments"
        subtitle="Payments recorded by hand — verify them before confirming the order"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        range={headerRange}
        onRangeChange={setHeaderRange}
      />

      <OrdersToolbar
        filters={[
          {
            id: "status",
            value: statusFilter,
            options: STATUS_OPTS,
            onChange: setStatusFilter,
          },
          {
            id: "method",
            value: methodFilter,
            options: METHOD_OPTS,
            onChange: setMethodFilter,
          },
          {
            id: "range",
            value: toolbarRange,
            options: RANGE_OPTS,
            onChange: setToolbarRange,
          },
        ]}
        onExport={() => showNotice("Manual payments export started.")}
        primaryLabel="Verify Selected"
        onPrimaryClick={verifySelected}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="w-[46px] px-[18px] py-[14px]">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={allChecked}
                    aria-label="Select all manual payments"
                    onClick={toggleAll}
                    className={`flex size-[18px] cursor-pointer items-center justify-center rounded-[5px] border transition-colors ${
                      allChecked
                        ? "border-[#FF0080] bg-[#FF0080] text-white"
                        : "border-[#C7B8C1] bg-white"
                    }`}
                  >
                    {allChecked && <Check className="size-3 stroke-[3]" />}
                  </button>
                </th>
                <th className="px-3 py-[14px]">Order</th>
                <th className="px-3 py-[14px]">Customer</th>
                <th className="px-3 py-[14px]">Method</th>
                <th className="px-3 py-[14px]">Amount</th>
                <th className="px-3 py-[14px]">Recorded By</th>
                <th className="px-3 py-[14px]">Status</th>
                <th className="px-[18px] py-[14px]">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-[13.5px] text-[#6B616B]"
                  >
                    No manual payments matched your current filters.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const checked = selectedIds.has(row.id);
                  return (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#FCF8FA]"
                    >
                      <td className="px-[18px] py-[14px]">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          aria-label={`Select manual payment ${row.id}`}
                          onClick={() => toggleRow(row.id)}
                          className={`flex size-[18px] cursor-pointer items-center justify-center rounded-[5px] border transition-colors ${
                            checked
                              ? "border-[#FF0080] bg-[#FF0080] text-white"
                              : "border-[#C7B8C1] bg-white"
                          }`}
                        >
                          {checked && <Check className="size-3 stroke-[3]" />}
                        </button>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">{row.id}</p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {row.date}
                        </p>
                      </td>

                      <td className="px-3 py-[14px]">
                        <p className="font-medium text-[#292129]">
                          {row.customer}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {row.phone}
                        </p>
                        <p className="text-[11.5px] text-[#6B616B]">
                          {row.district}
                        </p>
                      </td>

                      <td className="px-3 py-[14px]">
                        <div className="flex items-center gap-[10px]">
                          <img
                            src={row.image}
                            alt=""
                            width={34}
                            height={34}
                            className="size-[34px] shrink-0 rounded-[6px] object-cover"
                          />
                          <div>
                            <p className="font-medium text-[#292129]">
                              {row.method}
                            </p>
                            <p className="text-[12px] text-[#6B616B]">
                              {row.reference}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">
                          {row.amountLabel}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99]">
                          {row.subAmount}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <span className="inline-flex items-center gap-[7px] text-[#292129]">
                          <span
                            className="size-[6px] rounded-full bg-[#9E8C99]"
                            aria-hidden="true"
                          />
                          {row.recordedBy}
                        </span>
                      </td>

                      <td className="px-3 py-[14px]">
                        <AdminStatusBadge
                          label={row.status}
                          tone={STATUS_TONE[row.status] ?? "amber"}
                          bordered={false}
                        />
                      </td>

                      <td className="whitespace-nowrap px-[18px] py-[14px]">
                        <div className="flex items-center gap-[8px]">
                          <button
                            type="button"
                            onClick={() => updateStatus(row.id, "Verified")}
                            className="h-[32px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[16px] text-[12.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
                          >
                            Verify
                          </button>
                          <button
                            type="button"
                            onClick={() => updateStatus(row.id, "Rejected")}
                            className="h-[32px] cursor-pointer rounded-[8px] border border-[#D9C7D1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#F04438] hover:text-[#F04438]"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <AdminPagination
          summary={`Showing 1–${filteredRows.length} of 386 payments`}
          currentPage={page}
          totalPagesLabel="49"
          onPageChange={setPage}
        />
      </section>
    </div>
  );
}
