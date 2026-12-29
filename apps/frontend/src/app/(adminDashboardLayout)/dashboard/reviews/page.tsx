"use client";

import { useMemo, useState } from "react";
import { Check, Star } from "lucide-react";
import AdminPagination from "../../_components/AdminPagination";
import {
  PRODUCT_REVIEWS_DATA,
  type ProductReviewRow,
} from "../products/_components/productsData";
import TaxonomyHeader from "../products/_components/TaxonomyHeader";

const TABS = [
  { id: "all", label: "All Reviews", count: "1,284" },
  { id: "Pending", label: "Pending", count: "36" },
  { id: "Approved", label: "Approved", count: "1,231" },
  { id: "Spam", label: "Spam", count: "17" },
] as const;

export default function AdminProductReviewsPage() {
  const [reviews, setReviews] = useState<ProductReviewRow[]>(
    PRODUCT_REVIEWS_DATA,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set([PRODUCT_REVIEWS_DATA[0]!.id]),
  );
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((r) => {
      if (activeTab !== "all" && r.status !== activeTab) return false;
      if (q) {
        const hit =
          r.product.toLowerCase().includes(q) ||
          r.customer.toLowerCase().includes(q) ||
          r.review.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [reviews, activeTab, searchQuery]);

  const allChecked =
    filtered.length > 0 && filtered.every((r) => selectedIds.has(r.id));

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedIds(allChecked ? new Set() : new Set(filtered.map((r) => r.id)));
  };

  const toggleStatus = (id: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: r.status === "Approved" ? "Pending" : "Approved" }
          : r,
      ),
    );
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <TaxonomyHeader
        title="Product Reviews"
        subtitle="1,284 reviews in total — 36 are waiting for approval"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search reviews, products..."
      />

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-[10px]">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-[36px] cursor-pointer items-center gap-[7px] rounded-full border px-[14px] text-[13px] font-medium transition-colors ${
                active
                  ? "border-[#FF0080] bg-[#FF0080] text-white"
                  : "border-[#C7B8C1] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11.5px] font-normal ${
                  active ? "text-white/90" : "text-[#9E8C99]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Reviews Table */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="w-[46px] px-[18px] py-[14px]">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={allChecked}
                    aria-label="Select all reviews"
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
                <th className="px-3 py-[14px]">Product</th>
                <th className="px-3 py-[14px]">Customer</th>
                <th className="px-3 py-[14px]">Rating</th>
                <th className="px-3 py-[14px]">Review</th>
                <th className="px-3 py-[14px]">Status</th>
                <th className="px-[18px] py-[14px]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-[#6B616B]"
                  >
                    No reviews matched your current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const checked = selectedIds.has(row.id);
                  const isApproved = row.status === "Approved";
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
                          aria-label={`Select review by ${row.customer}`}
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

                      <td className="max-w-[240px] px-3 py-[14px]">
                        <div className="flex items-center gap-[10px]">
                          <img
                            src={row.image}
                            alt={row.product}
                            width={40}
                            height={40}
                            className="size-[40px] shrink-0 rounded-[8px] border border-[#F0E7EC] object-cover"
                          />
                          <p className="line-clamp-2 font-medium leading-snug text-[#292129]">
                            {row.product}
                          </p>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                        {row.customer}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <div className="flex items-center gap-[2px]">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star
                              key={i}
                              className={`size-[14px] ${
                                i < row.rating
                                  ? "fill-[#F5A623] text-[#F5A623]"
                                  : "fill-[#E7DEE3] text-[#E7DEE3]"
                              }`}
                            />
                          ))}
                        </div>
                      </td>

                      <td className="max-w-[270px] px-3 py-[14px] leading-snug text-[#292129]">
                        {row.review}
                      </td>

                      <td className="px-3 py-[14px]">
                        <span
                          className={`inline-flex items-center gap-[6px] whitespace-nowrap rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-none ${
                            isApproved
                              ? "bg-[#ECFDF3] text-[#15803D]"
                              : "bg-[#FFF8E8] text-[#B45309]"
                          }`}
                        >
                          <span
                            className={`size-[6px] rounded-full ${
                              isApproved ? "bg-[#2FA84F]" : "bg-[#F59E0B]"
                            }`}
                          />
                          {row.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-[18px] py-[14px]">
                        <div className="flex items-center gap-[8px]">
                          <button
                            type="button"
                            onClick={() => toggleStatus(row.id)}
                            className="h-[32px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[14px] text-[12.5px] font-semibold text-white hover:bg-[#E00070]"
                          >
                            {isApproved ? "Hide" : "Approve"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setReviews((prev) =>
                                prev.filter((r) => r.id !== row.id),
                              )
                            }
                            className="h-[32px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] hover:border-[#F04438] hover:text-[#F04438]"
                          >
                            Delete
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
          summary={`Showing 1–${filtered.length} of 1,284 reviews`}
          currentPage={page}
          totalPagesLabel="214"
          onPageChange={setPage}
        />
      </section>
    </div>
  );
}
