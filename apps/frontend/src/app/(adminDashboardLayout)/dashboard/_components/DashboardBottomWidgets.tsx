"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import FilterDropdown from "./FilterDropdown";
import TopProductsAllModal from "./TopProductsAllModal";
import {
  CUSTOMER_DATE_FILTERS,
  INVENTORY_ALERTS,
  TOP_CUSTOMERS_BY_RANGE,
  TOP_SELLING_PRODUCTS,
  getCustomRangeCustomers,
  type CustomerDateFilter,
} from "./dashboardData";

function formatShortDate(iso: string): string {
  if (!iso) return "";
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
}

export default function DashboardBottomWidgets() {
  const [seeAllOpen, setSeeAllOpen] = useState(false);
  const [customerRange, setCustomerRange] =
    useState<CustomerDateFilter>("Today");
  const [draftFrom, setDraftFrom] = useState("2026-12-01");
  const [draftTo, setDraftTo] = useState("2026-12-30");
  const [appliedFrom, setAppliedFrom] = useState("2026-12-01");
  const [appliedTo, setAppliedTo] = useState("2026-12-30");

  const sortedTopProducts = useMemo(
    () =>
      [...TOP_SELLING_PRODUCTS].sort((a, b) => b.soldCount - a.soldCount),
    []
  );

  const visibleTopProducts = useMemo(
    () => sortedTopProducts.slice(0, 5),
    [sortedTopProducts]
  );

  const filteredCustomers = useMemo(() => {
    const list =
      customerRange === "Custom"
        ? getCustomRangeCustomers(appliedFrom, appliedTo)
        : TOP_CUSTOMERS_BY_RANGE[customerRange];
    return [...list].sort((a, b) => b.spendValue - a.spendValue);
  }, [customerRange, appliedFrom, appliedTo]);

  const customerSubtitle =
    customerRange === "Custom"
      ? `${formatShortDate(appliedFrom)} – ${formatShortDate(appliedTo)}`
      : customerRange;

  const isInvalidCustomRange =
    Boolean(draftFrom) && Boolean(draftTo) && draftFrom > draftTo;

  const handleApplyCustomRange = () => {
    if (!draftFrom || !draftTo) return;
    if (draftFrom > draftTo) {
      setAppliedFrom(draftTo);
      setAppliedTo(draftFrom);
      setDraftFrom(draftTo);
      setDraftTo(draftFrom);
      return;
    }
    setAppliedFrom(draftFrom);
    setAppliedTo(draftTo);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-3">
        {/* Top selling products */}
        <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-[2px]">
              <h2 className="text-[16px] font-semibold leading-normal text-[#292129]">
                Top selling products
              </h2>
              <p className="text-[12px] font-normal text-[#6B616B]">
                Today · Highest to lowest
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSeeAllOpen(true)}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
            >
              See all
            </button>
          </div>

          <div className="flex flex-col gap-[12px]">
            {visibleTopProducts.map((product, idx) => {
              const rank = idx + 1;
              return (
                <div
                  key={product.id}
                  className="flex items-center gap-[10px]"
                >
                  <span
                    aria-label={`Rank ${rank}`}
                    className={`flex size-[22px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                      rank === 1
                        ? "bg-[#FF0080] text-white"
                        : rank <= 3
                          ? "bg-[#FDEFF6] text-[#FF0080]"
                          : "bg-[#F5F1F3] text-[#6B616B]"
                    }`}
                  >
                    {rank}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    width={36}
                    height={36}
                    className="size-[36px] shrink-0 rounded-[8px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium leading-normal text-[#292129]">
                      {product.name}
                    </p>
                    <p className="text-[12px] font-normal leading-normal text-[#9E8C99]">
                      {product.sold}
                    </p>
                  </div>
                  <p className="shrink-0 whitespace-nowrap text-[14px] font-semibold leading-normal text-[#292129]">
                    {product.revenue}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Inventory alerts */}
        <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-[2px]">
              <h2 className="text-[16px] font-semibold leading-normal text-[#292129]">
                Inventory alerts
              </h2>
              <p className="text-[12px] font-normal text-[#6B616B]">
                Stock at or below 5 units
              </p>
            </div>
            <Link
              href="/dashboard/reports/inventory"
              className="shrink-0 whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
            >
              Manage stock
            </Link>
          </div>

          <div className="flex items-center gap-[8px] rounded-[8px] bg-[#FDECEC] px-[12px] py-[10px]">
            <img
              src="/images/admin/alert-triangle.svg"
              alt=""
              width={15}
              height={15}
              className="size-[15px] shrink-0"
            />
            <p className="text-[12px] font-semibold leading-normal text-[#F04438]">
              {INVENTORY_ALERTS.length} products are out of stock
            </p>
          </div>

          <div className="flex flex-col gap-[12px]">
            {INVENTORY_ALERTS.map((item) => (
              <div key={item.name} className="flex items-center gap-[10px]">
                <img
                  src={item.image}
                  alt={item.name}
                  width={36}
                  height={36}
                  className="size-[36px] shrink-0 rounded-[8px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium leading-normal text-[#292129]">
                    {item.name}
                  </p>
                  <p className="text-[12px] font-normal leading-normal text-[#9E8C99]">
                    {item.price}
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FDECEC] px-[10px] py-[4px] text-[12px] font-semibold leading-normal text-[#F04438]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Top customers */}
        <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <div className="flex flex-col gap-[8px]">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-[16px] font-semibold leading-normal text-[#292129]">
                  Top customers
                </h2>
              </div>
              <Link
                href="/dashboard/customers"
                className="shrink-0 whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
              >
                All customers
              </Link>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 truncate text-[12px] font-normal text-[#6B616B]">
                By spend · {customerSubtitle}
              </p>
              <FilterDropdown
                value={customerRange}
                options={CUSTOMER_DATE_FILTERS}
                onChange={(val) => setCustomerRange(val as CustomerDateFilter)}
                size="sm"
              />
            </div>

            {customerRange === "Custom" && (
              <div className="flex flex-col gap-2 rounded-[10px] border border-[#F1E8ED] bg-[#FDFBFC] p-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex flex-col gap-1 text-[11px] font-medium text-[#6B616B]">
                    From
                    <input
                      type="date"
                      value={draftFrom}
                      onChange={(event) => setDraftFrom(event.target.value)}
                      className="h-[30px] w-full rounded-[7px] border border-[#E7DEE3] bg-white px-2 text-[11.5px] font-normal text-[#292129] outline-none focus:border-[#FF0080]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[11px] font-medium text-[#6B616B]">
                    To
                    <input
                      type="date"
                      value={draftTo}
                      onChange={(event) => setDraftTo(event.target.value)}
                      className="h-[30px] w-full rounded-[7px] border border-[#E7DEE3] bg-white px-2 text-[11.5px] font-normal text-[#292129] outline-none focus:border-[#FF0080]"
                    />
                  </label>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#9E8C99]">
                    {isInvalidCustomRange
                      ? "Dates will auto-order on apply"
                      : "Pick a custom date range"}
                  </span>
                  <button
                    type="button"
                    onClick={handleApplyCustomRange}
                    className="h-[26px] shrink-0 cursor-pointer rounded-[7px] bg-[#FF0080] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-[#e00070]"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-[12px]">
            {filteredCustomers.map((customer) => (
              <div key={customer.name} className="flex items-center gap-[10px]">
                <div className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6]">
                  <span className="text-[12px] font-semibold leading-normal text-[#FF0080]">
                    {customer.initials}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium leading-normal text-[#292129]">
                    {customer.name}
                  </p>
                  <p className="text-[12px] font-normal leading-normal text-[#9E8C99]">
                    Total Orders: {customer.orders}
                  </p>
                </div>
                <p className="shrink-0 whitespace-nowrap text-[14px] font-semibold leading-normal text-[#292129]">
                  {customer.spend}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <TopProductsAllModal
        open={seeAllOpen}
        onClose={() => setSeeAllOpen(false)}
        products={sortedTopProducts}
      />
    </>
  );
}
