"use client";

import { useMemo, useState } from "react";
import AdminPageHeader from "../../_components/AdminPageHeader";
import BookCourierModal from "./_components/BookCourierModal";
import {
  ALL_ORDERS,
  DISTRICTS,
  ORDER_STATUS_TABS,
  type OrderRow,
} from "./_components/ordersData";
import OrdersTable from "./_components/OrdersTable";
import OrdersToolbar from "./_components/OrdersToolbar";

const STATUS_FILTER = ["All", "Pending", "Confirmed", "Processing", "Delivered", "On Hold", "Cancelled"] as const;
const COURIER_FILTER = ["All Couriers", "Pathao", "Carrybee", "RedX", "eCourier"] as const;
const DISTRICT_FILTER = ["All Districts", ...DISTRICTS] as const;
const DATE_FILTER = ["Today", "Last 7 Days", "Last 30 Days", "Last 90 Days"] as const;

export default function AllOrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>(ALL_ORDERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [headerRange, setHeaderRange] = useState("Last 30 Days");
  const [activeTab, setActiveTab] = useState("all");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courierFilter, setCourierFilter] = useState("All Couriers");
  const [districtFilter, setDistrictFilter] = useState("All Districts");
  const [toolbarRange, setToolbarRange] = useState("Last 30 Days");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(["#10482"]),
  );
  const [courierOrder, setCourierOrder] = useState<OrderRow | null>(null);
  const [courierOpen, setCourierOpen] = useState(false);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((row) => {
      if (q) {
        const hit =
          row.id.toLowerCase().includes(q) ||
          row.customer.toLowerCase().includes(q) ||
          row.phone.toLowerCase().includes(q) ||
          row.product.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (activeTab === "pending" && row.status !== "Pending") return false;
      if (activeTab === "processing" && row.status !== "Processing") return false;
      if (activeTab === "on-hold" && row.status !== "On Hold") return false;
      if (activeTab === "cancelled" && row.status !== "Cancelled") return false;
      if (statusFilter !== "All" && row.status !== statusFilter) return false;
      if (
        districtFilter !== "All Districts" &&
        row.district !== districtFilter
      ) {
        return false;
      }
      return true;
    });
  }, [orders, searchQuery, activeTab, statusFilter, districtFilter]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedIds((prev) => {
      const allSelected =
        filteredOrders.length > 0 &&
        filteredOrders.every((row) => prev.has(row.id));
      if (allSelected) return new Set();
      return new Set(filteredOrders.map((row) => row.id));
    });
  };

  const handleRestoreOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: "Pending" } : row)),
    );
  };

  const handleSaveNote = (id: string, note: string) => {
    setOrders((prev) =>
      prev.map((row) => (row.id === id ? { ...row, note } : row)),
    );
  };

  const openBookCourier = (order?: OrderRow) => {
    const selectedOrder =
      order ??
      orders.find((row) => selectedIds.has(row.id)) ??
      orders[0] ??
      null;
    setCourierOrder(selectedOrder);
    setCourierOpen(true);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="All Orders"
        subtitle="All 10,413 orders from every status and source"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        range={headerRange}
        onRangeChange={setHeaderRange}
      />

      {/* Status Filter Tabs (wrapping pills matching Figma 417:385) */}
      <div
        role="tablist"
        aria-label="Order status tabs"
        className="flex flex-wrap items-center gap-[10px]"
      >
        {ORDER_STATUS_TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-[36px] cursor-pointer items-center gap-[7px] rounded-full border px-[14px] text-[13px] font-medium transition-colors ${
                active
                  ? "border-[#FF0080] bg-[#FF0080] text-white"
                  : "border-[#C7B8C1] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count && (
                <span
                  className={`text-[11.5px] font-normal ${
                    active ? "text-white/90" : "text-[#9E8C99]"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filters & Book Courier CTA */}
      <OrdersToolbar
        filters={[
          {
            id: "status",
            value: statusFilter,
            options: STATUS_FILTER,
            onChange: setStatusFilter,
          },
          {
            id: "courier",
            value: courierFilter,
            options: COURIER_FILTER,
            onChange: setCourierFilter,
          },
          {
            id: "district",
            value: districtFilter,
            options: DISTRICT_FILTER,
            onChange: setDistrictFilter,
          },
          {
            id: "range",
            value: toolbarRange,
            options: DATE_FILTER,
            onChange: setToolbarRange,
          },
        ]}
        primaryLabel="Book Courier"
        onPrimaryClick={() => openBookCourier()}
      />

      <OrdersTable
        orders={filteredOrders}
        selectedIds={selectedIds}
        onToggleSelect={toggleSelect}
        onToggleAll={toggleAll}
        onRestoreOrder={handleRestoreOrder}
        onSaveNote={handleSaveNote}
        onBookCourier={openBookCourier}
        totalLabel="10,413"
      />

      <BookCourierModal
        open={courierOpen}
        order={courierOrder}
        onClose={() => setCourierOpen(false)}
      />
    </div>
  );
}
