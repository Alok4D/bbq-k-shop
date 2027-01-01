"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, FileText, Package, Printer, Truck, X } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";
import UserStatusBadge from "../../_components/UserStatusBadge";
import {
  ORDER_TIMELINE_STEPS,
  USER_ORDERS_DATA,
  type UserOrderItem,
} from "../../_components/userDashboardData";

export default function UserOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<UserOrderItem | null>(
    USER_ORDERS_DATA[0] ?? null,
  );
  const [detailOrder, setDetailOrder] = useState<UserOrderItem | null>(null);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return USER_ORDERS_DATA;
    return USER_ORDERS_DATA.filter(
      (order) =>
        order.orderId.toLowerCase().includes(q) ||
        order.trackingCode.toLowerCase().includes(q) ||
        order.itemsSummary.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="My Orders & Tracking"
        subtitle="View your order history and track live parcel status using your Order ID or Tracking Code."
        showSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search order ID or tracking code..."
      />

      {/* Live Parcel Tracking Panel */}
      {selectedOrder && (
        <section className="flex flex-col gap-5 rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7DEE3] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex size-[44px] items-center justify-center rounded-[10px] bg-[#FFE6F2] text-[#FF0080]">
                <Package className="size-5" />
              </span>
              <div>
                <p className="text-[12px] text-[#6B616B]">
                  Tracking Parcel ·{" "}
                  <span className="font-semibold text-[#292129]">
                    {selectedOrder.trackingCode}
                  </span>
                </p>
                <h2 className="text-[17px] font-semibold text-[#292129]">
                  Order #{selectedOrder.orderId}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF4F7] px-3 py-1.5 text-[12px] font-medium text-[#292129]">
                <Truck className="size-3.5 text-[#FF0080]" />
                <span>{selectedOrder.courier}</span>
              </span>
              <UserStatusBadge
                label={selectedOrder.status}
                tone={selectedOrder.tone}
              />
            </div>
          </div>

          {/* 4-Step Progress Bar */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_TIMELINE_STEPS.map((step, idx) => {
              const completed = idx <= selectedOrder.currentStep;
              return (
                <div
                  key={step.label}
                  className={`flex items-start gap-3 rounded-[10px] border p-3.5 transition-colors ${
                    completed
                      ? "border-[#FF0080]/30 bg-[#FFF8FB]"
                      : "border-[#E7DEE3] bg-white opacity-70"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${
                      completed
                        ? "bg-[#FF0080] text-white"
                        : "border border-[#E7DEE3] bg-[#FAF4F7] text-[#9E8C99]"
                    }`}
                  >
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-[#292129]">
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#6B616B]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Orders Table */}
      <section className="rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="border-b border-[#E7DEE3] px-[20px] py-[16px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Order History
          </h2>
          <p className="text-[12.5px] text-[#6B616B]">
            Click &quot;Track&quot; on any order to inspect its delivery timeline
            above.
          </p>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-[24px] text-center text-[14px] text-[#6B616B]">
            No orders matched &quot;{searchQuery}&quot;.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7]/60 text-[12px] font-semibold text-[#6B616B]">
                  <th className="px-[20px] py-[12px]">Order ID</th>
                  <th className="px-[20px] py-[12px]">Tracking Code</th>
                  <th className="px-[20px] py-[12px]">Date</th>
                  <th className="px-[20px] py-[12px]">Products</th>
                  <th className="px-[20px] py-[12px]">Total</th>
                  <th className="px-[20px] py-[12px]">Status</th>
                  <th className="px-[20px] py-[12px] text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7DEE3]">
                {filteredOrders.map((order) => {
                  const isSelected = selectedOrder?.orderId === order.orderId;
                  return (
                    <tr
                      key={order.orderId}
                      className={
                        isSelected ? "bg-[#FFF8FB]" : "hover:bg-[#FAF4F7]/40"
                      }
                    >
                      <td className="px-[20px] py-[14px] font-semibold text-[#292129]">
                        #{order.orderId}
                      </td>
                      <td className="px-[20px] py-[14px] font-medium text-[#6B616B]">
                        {order.trackingCode}
                      </td>
                      <td className="px-[20px] py-[14px] text-[#6B616B]">
                        {order.date}
                      </td>
                      <td className="max-w-[240px] truncate px-[20px] py-[14px] text-[#292129]">
                        {order.itemsSummary}
                      </td>
                      <td className="px-[20px] py-[14px] font-medium text-[#292129]">
                        {order.totalPayable === 0
                          ? "Free (Points)"
                          : `৳${order.totalPayable}`}
                      </td>
                      <td className="px-[20px] py-[14px]">
                        <UserStatusBadge
                          label={order.status}
                          tone={order.tone}
                        />
                      </td>
                      <td className="px-[20px] py-[14px] text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setDetailOrder(order)}
                            className="inline-flex h-[32px] cursor-pointer items-center justify-center gap-1 rounded-[8px] border border-[#E7DEE3] bg-white px-2.5 text-[12px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
                          >
                            <FileText className="size-3.5" />
                            <span>Details</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className={`inline-flex h-[32px] cursor-pointer items-center justify-center rounded-[8px] px-3 text-[12px] font-medium transition-colors ${
                              isSelected
                                ? "bg-[#FF0080] text-white"
                                : "border border-[#E7DEE3] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                            }`}
                          >
                            {isSelected ? "Tracking" : "Track"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Order Detail / Invoice Modal */}
      {detailOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
        >
          <div className="flex w-full max-w-[540px] flex-col gap-5 rounded-[16px] border border-[#E7DEE3] bg-white p-[24px] shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E7DEE3] pb-4">
              <div>
                <p className="text-[12px] font-medium text-[#6B616B]">
                  Order Invoice · {detailOrder.date}
                </p>
                <h3
                  id="order-detail-title"
                  className="mt-0.5 text-[18px] font-semibold text-[#292129]"
                >
                  Order #{detailOrder.orderId}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                aria-label="Close order details"
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] text-[#6B616B] hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-[10px] border border-[#E7DEE3] bg-[#FAF4F7]/60 p-4 text-[13px]">
              <div>
                <p className="text-[11.5px] text-[#6B616B]">Tracking Code</p>
                <p className="font-semibold text-[#292129]">
                  {detailOrder.trackingCode}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#6B616B]">Status</p>
                <div className="mt-0.5">
                  <UserStatusBadge
                    label={detailOrder.status}
                    tone={detailOrder.tone}
                  />
                </div>
              </div>
              <div>
                <p className="text-[11.5px] text-[#6B616B]">Courier</p>
                <p className="font-medium text-[#292129]">
                  {detailOrder.courier}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] text-[#6B616B]">Payment Method</p>
                <p className="font-medium text-[#292129]">
                  {detailOrder.paymentMethod}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-[10px] border border-[#E7DEE3] p-4">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#6B616B]">
                Ordered Items ({detailOrder.itemCount})
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#292129]">
                {detailOrder.itemsSummary}
              </p>
              <div className="mt-2 flex items-center justify-between border-t border-[#E7DEE3] pt-3">
                <span className="text-[13.5px] font-semibold text-[#292129]">
                  Total Payable
                </span>
                <span className="text-[18px] font-bold text-[#FF0080]">
                  {detailOrder.totalPayable === 0
                    ? "Free (Points)"
                    : `৳${detailOrder.totalPayable}`}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#E7DEE3] bg-white px-4 text-[13px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                <Printer className="size-4" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="inline-flex h-[40px] cursor-pointer items-center rounded-[8px] bg-[#FF0080] px-5 text-[13px] font-semibold text-white hover:bg-[#e00070]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
