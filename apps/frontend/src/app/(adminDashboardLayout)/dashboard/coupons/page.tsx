"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import AdminPageHeader from "../../_components/AdminPageHeader";
import FilterDropdown from "../_components/FilterDropdown";
import {
  COUPON_STATUS_STYLE,
  COUPON_TYPE_STYLE,
  INITIAL_COUPONS,
  type CouponRow,
} from "./_components/couponsData";

const STATUS_OPTS = ["All Status", "Active", "Paused", "Expired"] as const;

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<CouponRow[]>(INITIAL_COUPONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return coupons.filter((c) => {
      if (q) {
        const hit =
          c.code.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (statusFilter !== "All Status" && c.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [coupons, searchQuery, statusFilter]);

  const activeCount = coupons.filter((c) => c.status === "Active").length;
  const totalUses = coupons.reduce((sum, c) => sum + c.uses, 0);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const handleDelete = (id: string, code: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showNotice(`Coupon ${code} removed.`);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Coupons"
        subtitle="Discount codes your customers can use at checkout"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search coupon code..."
        range={range}
        onRangeChange={setRange}
      />

      {/* 3 KPI Summary Cards */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
        <div className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <p className="text-[13px] font-normal text-[#6B616B]">
            Active Coupons
          </p>
          <p className="text-[28px] font-semibold leading-tight text-[#292129]">
            {activeCount}
          </p>
        </div>

        <div className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <p className="text-[13px] font-normal text-[#6B616B]">Total Uses</p>
          <p className="text-[28px] font-semibold leading-tight text-[#292129]">
            {totalUses.toLocaleString()}
          </p>
        </div>

        <div className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <p className="text-[13px] font-normal text-[#6B616B]">
            Discount Given
          </p>
          <p className="text-[28px] font-semibold leading-tight text-[#292129]">
            ৳42,380
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <FilterDropdown
          value={statusFilter}
          options={STATUS_OPTS}
          onChange={setStatusFilter}
          variant="rounded"
        />

        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => showNotice("Coupons CSV export started.")}
            className="h-[38px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Export
          </button>
          <Link
            href="/dashboard/coupons/new"
            className="inline-flex h-[38px] items-center rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            + Create Coupon
          </Link>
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

      {/* Coupons Table */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="px-[22px] py-[14px]">Coupon</th>
                <th className="px-3 py-[14px]">Type</th>
                <th className="px-3 py-[14px]">Value</th>
                <th className="px-3 py-[14px]">Uses</th>
                <th className="px-3 py-[14px]">Expiry</th>
                <th className="px-3 py-[14px]">Status</th>
                <th className="px-[22px] py-[14px]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-[13.5px] text-[#6B616B]"
                  >
                    No coupons matched your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((coupon) => {
                  const typeStyle = COUPON_TYPE_STYLE[coupon.type];
                  const statusStyle = COUPON_STATUS_STYLE[coupon.status];
                  return (
                    <tr
                      key={coupon.id}
                      className="transition-colors hover:bg-[#FCF8FA]"
                    >
                      <td className="px-[22px] py-[14px]">
                        <p className="font-semibold text-[#FF0080]">
                          {coupon.code}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#9E8C99]">
                          {coupon.description}
                        </p>
                      </td>

                      <td className="px-3 py-[14px]">
                        <span
                          className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-none ${typeStyle.wrap} ${typeStyle.text}`}
                        >
                          <span
                            className={`size-[6px] rounded-full ${typeStyle.dot}`}
                            aria-hidden="true"
                          />
                          {coupon.type}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] font-semibold text-[#292129]">
                        {coupon.valueLabel}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                        {coupon.usesLabel}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                        {coupon.expiry}
                      </td>

                      <td className="px-3 py-[14px]">
                        <span
                          className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-none ${statusStyle.wrap} ${statusStyle.text}`}
                        >
                          <span
                            className={`size-[6px] rounded-full ${statusStyle.dot}`}
                            aria-hidden="true"
                          />
                          {coupon.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-[22px] py-[14px]">
                        <div className="flex items-center gap-[8px]">
                          <Link
                            href={`/dashboard/coupons/${coupon.id}/edit`}
                            className="inline-flex h-[34px] items-center rounded-[8px] bg-[#FF0080] px-[16px] text-[12.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(coupon.id, coupon.code)}
                            aria-label={`Delete coupon ${coupon.code}`}
                            className="flex size-[34px] cursor-pointer items-center justify-center rounded-[8px] border border-[#C7B8C1] bg-white text-[#6B616B] transition-colors hover:border-[#F04438] hover:text-[#F04438]"
                          >
                            <Trash2 className="size-4" />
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

        <div className="border-t border-[#E7DEE3] px-[22px] py-[14px] text-[12.5px] text-[#9E8C99]">
          Showing 1–{filtered.length} of {coupons.length} coupons
        </div>
      </section>
    </div>
  );
}
