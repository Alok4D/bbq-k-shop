"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import AdminPageHeader from "../../_components/AdminPageHeader";
import AdminPagination from "../../_components/AdminPagination";
import FilterDropdown from "../_components/FilterDropdown";
import {
  ALL_PRODUCTS,
  BRANDS_DATA,
  PRODUCT_STATUS_STYLE,
  PRODUCT_TYPES_DATA,
  type AdminProductRow,
} from "./_components/productsData";

const CATEGORY_OPTS = [
  "All Categories",
  ...PRODUCT_TYPES_DATA.map((t) => t.name),
] as const;
const BRAND_OPTS = ["All Brands", ...BRANDS_DATA.map((b) => b.name)] as const;
const STATUS_OPTS = [
  "All Status",
  "Published",
  "Out of Stock",
  "Low Stock",
  "Draft",
] as const;

export default function AllProductsPage() {
  const [products, setProducts] = useState<AdminProductRow[]>(ALL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [brandFilter, setBrandFilter] = useState("All Brands");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set([ALL_PRODUCTS[0]!.id]),
  );
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (
        categoryFilter !== "All Categories" &&
        p.productType !== categoryFilter
      ) {
        return false;
      }
      if (brandFilter !== "All Brands" && p.brand !== brandFilter) return false;
      if (statusFilter !== "All Status" && p.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [products, searchQuery, categoryFilter, brandFilter, statusFilter]);

  const allChecked =
    filtered.length > 0 && filtered.every((p) => selectedIds.has(p.id));

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedIds(allChecked ? new Set() : new Set(filtered.map((p) => p.id)));
  };

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const moveToTrash = (id: string, name: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showNotice(`"${name}" moved to Trash.`);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="All Products"
        subtitle="2,348 products in your shop — manage price, stock and visibility"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search products, SKU..."
        range={range}
        onRangeChange={setRange}
      />

      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-[10px]">
          <FilterDropdown
            value={categoryFilter}
            options={CATEGORY_OPTS}
            onChange={setCategoryFilter}
            variant="rounded"
          />
          <FilterDropdown
            value={brandFilter}
            options={BRAND_OPTS}
            onChange={setBrandFilter}
            variant="rounded"
          />
          <FilterDropdown
            value={statusFilter}
            options={STATUS_OPTS}
            onChange={setStatusFilter}
            variant="rounded"
          />
        </div>

        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => showNotice("Product catalog export started.")}
            className="h-[38px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Export
          </button>
          <Link
            href="/dashboard/products/new"
            className="inline-flex h-[38px] items-center rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            + Add Product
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

      {/* Products Table */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[940px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="w-[46px] px-[18px] py-[14px]">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={allChecked}
                    aria-label="Select all products"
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
                <th className="px-3 py-[14px]">Category</th>
                <th className="px-3 py-[14px]">Price</th>
                <th className="px-3 py-[14px]">Stock</th>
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
                    No products matched your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((product) => {
                  const checked = selectedIds.has(product.id);
                  const style = PRODUCT_STATUS_STYLE[product.status];
                  return (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-[#FCF8FA]"
                    >
                      <td className="px-[18px] py-[14px]">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          aria-label={`Select ${product.name}`}
                          onClick={() => toggleRow(product.id)}
                          className={`flex size-[18px] cursor-pointer items-center justify-center rounded-[5px] border transition-colors ${
                            checked
                              ? "border-[#FF0080] bg-[#FF0080] text-white"
                              : "border-[#C7B8C1] bg-white"
                          }`}
                        >
                          {checked && <Check className="size-3 stroke-[3]" />}
                        </button>
                      </td>

                      <td className="max-w-[330px] px-3 py-[14px]">
                        <div className="flex items-center gap-[12px]">
                          <img
                            src={product.image}
                            alt={product.name}
                            width={42}
                            height={42}
                            className="size-[42px] shrink-0 rounded-[8px] border border-[#F0E7EC] object-cover"
                          />
                          <div className="min-w-0">
                            <p className="line-clamp-2 font-medium leading-snug text-[#292129]">
                              {product.name}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-[#9E8C99]">
                              SKU {product.sku}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                        {product.productType}
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <p className="font-semibold text-[#292129]">
                          ৳{product.salePrice.toLocaleString()}
                        </p>
                        <p className="text-[11.5px] text-[#9E8C99] line-through">
                          ৳{product.regularPrice.toLocaleString()}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-[14px]">
                        <span
                          className={`font-semibold ${
                            product.stock === 0 && product.status === "Out of Stock"
                              ? "text-[#F04438]"
                              : product.status === "Low Stock"
                                ? "text-[#F59E0B]"
                                : "text-[#292129]"
                          }`}
                        >
                          {product.stock} pcs
                        </span>
                      </td>

                      <td className="px-3 py-[14px]">
                        <span
                          className={`inline-flex items-center gap-[6px] whitespace-nowrap rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-none ${style.wrap} ${style.text}`}
                        >
                          <span
                            className={`size-[6px] rounded-full ${style.dot}`}
                            aria-hidden="true"
                          />
                          {product.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-[18px] py-[14px]">
                        <div className="flex items-center gap-[8px]">
                          <Link
                            href={`/dashboard/products/${product.id}/edit`}
                            className="inline-flex h-[32px] items-center rounded-[8px] bg-[#FF0080] px-[16px] text-[12.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => moveToTrash(product.id, product.name)}
                            className="h-[32px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#F04438] hover:text-[#F04438]"
                          >
                            Trash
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
          summary={`Showing 1–${filtered.length} of 2,348 products`}
          currentPage={page}
          totalPagesLabel="294"
          onPageChange={setPage}
        />
      </section>
    </div>
  );
}
