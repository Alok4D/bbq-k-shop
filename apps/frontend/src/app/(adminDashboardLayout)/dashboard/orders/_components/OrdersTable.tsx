"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import AdminPagination from "../../../_components/AdminPagination";
import AdminStatusBadge from "../../../_components/AdminStatusBadge";
import { STATUS_TONE, type OrderRow } from "./ordersData";

interface OrdersTableProps {
  orders: OrderRow[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleAll: () => void;
  onRestoreOrder: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onBookCourier: (order: OrderRow) => void;
  totalLabel: string;
}

export default function OrdersTable({
  orders,
  selectedIds,
  onToggleSelect,
  onToggleAll,
  onRestoreOrder,
  onSaveNote,
  onBookCourier,
  totalLabel,
}: OrdersTableProps) {
  const [page, setPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  const allChecked =
    orders.length > 0 && orders.every((row) => selectedIds.has(row.id));

  const startEditNote = (order: OrderRow) => {
    setEditingNoteId(order.id);
    setNoteDraft(order.note ?? "");
  };

  const commitNote = (id: string) => {
    onSaveNote(id, noteDraft.trim());
    setEditingNoteId(null);
  };

  return (
    <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
              <th className="w-[46px] px-[18px] py-[14px]">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={allChecked}
                  aria-label="Select all orders"
                  onClick={onToggleAll}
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
              <th className="px-3 py-[14px]">Product</th>
              <th className="px-3 py-[14px]">Amount</th>
              <th className="px-3 py-[14px]">
                <span className="inline-flex items-center gap-1">
                  Source
                  <ChevronDown className="size-3.5" />
                </span>
              </th>
              <th className="px-3 py-[14px]">Referral</th>
              <th className="px-3 py-[14px]">Status</th>
              <th className="px-3 py-[14px]">Note</th>
              <th className="px-[18px] py-[14px]">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={10}
                  className="px-6 py-12 text-center text-[13.5px] text-[#6B616B]"
                >
                  No orders matched your current filters.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const checked = selectedIds.has(order.id);
                const isCancelled = order.status === "Cancelled";
                return (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-[#FCF8FA]"
                  >
                    <td className="px-[18px] py-[14px]">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        aria-label={`Select order ${order.id}`}
                        onClick={() => onToggleSelect(order.id)}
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
                      <p className="font-semibold text-[#292129]">{order.id}</p>
                      <p className="text-[11.5px] text-[#9E8C99]">
                        {order.date}
                      </p>
                    </td>

                    <td className="px-3 py-[14px]">
                      <p className="font-medium text-[#292129]">
                        {order.customer}
                      </p>
                      <p className="text-[11.5px] text-[#9E8C99]">
                        {order.phone}
                      </p>
                      <p className="text-[11.5px] text-[#6B616B]">
                        {order.district}
                      </p>
                    </td>

                    <td className="max-w-[230px] px-3 py-[14px]">
                      <div className="flex items-center gap-[10px]">
                        <img
                          src={order.image}
                          alt={order.product}
                          width={34}
                          height={34}
                          className="size-[34px] shrink-0 rounded-[6px] object-cover"
                        />
                        <p className="line-clamp-2 leading-snug text-[#292129]">
                          {order.product}
                        </p>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-3 py-[14px]">
                      <p className="font-semibold text-[#292129]">
                        {order.amountLabel}
                      </p>
                      <p className="text-[11.5px] text-[#9E8C99]">
                        {order.paymentType}
                      </p>
                    </td>

                    <td className="px-3 py-[14px]">
                      <span className="inline-flex items-center gap-[7px] text-[#292129]">
                        <span
                          className="size-[7px] shrink-0 rounded-full"
                          style={{ backgroundColor: order.sourceColor }}
                          aria-hidden="true"
                        />
                        <span className="max-w-[110px] leading-snug">
                          {order.source}
                        </span>
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-3 py-[14px]">
                      {order.referralCode ? (
                        <div className="flex flex-col gap-0.5">
                          <span className="inline-flex w-fit items-center rounded-full bg-[#FFE6F2] px-2 py-0.5 text-[11px] font-semibold text-[#FF0080]">
                            {order.referralCode}
                          </span>
                          <span className="text-[11px] text-[#6B616B]">
                            +{order.referralPoints ?? 0} pts{" "}
                            {order.status === "Delivered"
                              ? "(Credited)"
                              : order.status === "Cancelled"
                                ? "(Voided)"
                                : "(Pending)"}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[12px] text-[#9E8C99]">—</span>
                      )}
                    </td>

                    <td className="px-3 py-[14px]">
                      <AdminStatusBadge
                        label={order.status}
                        tone={STATUS_TONE[order.status] ?? "amber"}
                      />
                    </td>

                    <td className="max-w-[140px] px-3 py-[14px]">
                      {editingNoteId === order.id ? (
                        <div className="flex flex-col gap-1">
                          <input
                            type="text"
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitNote(order.id);
                              if (e.key === "Escape") setEditingNoteId(null);
                            }}
                            autoFocus
                            className="h-[28px] w-full rounded-[6px] border border-[#FF0080] px-2 text-[12px] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => commitNote(order.id)}
                            className="cursor-pointer self-start text-[11px] font-medium text-[#FF0080]"
                          >
                            Save
                          </button>
                        </div>
                      ) : order.note ? (
                        <button
                          type="button"
                          onClick={() => startEditNote(order)}
                          className="cursor-pointer text-left text-[12px] leading-snug text-[#6B616B] hover:text-[#292129]"
                        >
                          {order.note}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEditNote(order)}
                          className="cursor-pointer whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
                        >
                          + Add note
                        </button>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-[18px] py-[14px]">
                      {isCancelled ? (
                        <div className="flex items-center gap-[8px]">
                          <button
                            type="button"
                            onClick={() => onRestoreOrder(order.id)}
                            className="h-[32px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[14px] text-[12.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
                          >
                            Restore
                          </button>
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="h-[32px] cursor-pointer rounded-[8px] border border-[#D9C7D1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                          >
                            Print
                          </button>
                        </div>
                      ) : (
                        <div className="relative flex items-center gap-[8px]">
                          <button
                            type="button"
                            onClick={() => onBookCourier(order)}
                            className="h-[32px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[16px] text-[12.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenuId((prev) =>
                                prev === order.id ? null : order.id,
                              )
                            }
                            aria-expanded={openMenuId === order.id}
                            className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#D9C7D1] bg-white px-[12px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                          >
                            Actions
                            <ChevronDown className="size-3.5" />
                          </button>

                          {openMenuId === order.id && (
                            <div className="absolute right-0 top-[36px] z-20 min-w-[140px] overflow-hidden rounded-[8px] border border-[#E7DEE3] bg-white py-1 shadow-lg">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onBookCourier(order);
                                }}
                                className="block w-full cursor-pointer px-3 py-1.5 text-left text-[12.5px] text-[#292129] hover:bg-[#FAF4F7] hover:text-[#FF0080]"
                              >
                                Book Courier
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  window.print();
                                }}
                                className="block w-full cursor-pointer px-3 py-1.5 text-left text-[12.5px] text-[#292129] hover:bg-[#FAF4F7]"
                              >
                                Print Invoice
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  startEditNote(order);
                                }}
                                className="block w-full cursor-pointer px-3 py-1.5 text-left text-[12.5px] text-[#292129] hover:bg-[#FAF4F7]"
                              >
                                Edit Note
                              </button>
                            </div>
                          )}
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

      <AdminPagination
        summary={`Showing 1–${orders.length} of ${totalLabel} orders`}
        currentPage={page}
        totalPagesLabel="1,302"
        onPageChange={setPage}
      />
    </section>
  );
}
