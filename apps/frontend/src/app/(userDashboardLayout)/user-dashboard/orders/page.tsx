"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Package, Truck } from "lucide-react";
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
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
