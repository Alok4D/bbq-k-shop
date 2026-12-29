"use client";

import { useState } from "react";
import { X } from "lucide-react";
import TaxonomyHeader from "../_components/TaxonomyHeader";

interface QuickEntryRow {
  id: string;
  name: string;
  brand: string;
  category: string;
  salePrice: string;
  regularPrice: string;
  stock: string;
}

const makeRow = (id: string): QuickEntryRow => ({
  id,
  name: "",
  brand: "",
  category: "",
  salePrice: "",
  regularPrice: "",
  stock: "",
});

export default function BulkEntryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState<QuickEntryRow[]>(() =>
    Array.from({ length: 5 }, (_, idx) => makeRow(`r-${idx + 1}`)),
  );
  const [toast, setToast] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const updateRow = (
    id: string,
    field: keyof Omit<QuickEntryRow, "id">,
    value: string,
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  const addRow = () => {
    setRows((prev) => [...prev, makeRow(`r-${Date.now()}`)]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <TaxonomyHeader
        title="Bulk Entry"
        subtitle="Add many products at once — upload a sheet or type them row by row"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search products..."
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Upload Products File Card */}
      <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
        <div className="flex items-center gap-[10px]">
          <span className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]" />
          <h2 className="text-[17px] font-semibold text-[#292129]">
            Upload Products File
          </h2>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 rounded-[10px] border border-[#C7B8C1] bg-[#FDF7FA] px-6 py-9 text-center">
          <p className="text-[14.5px] font-semibold text-[#292129]">
            Drag &amp; drop your CSV or Excel file here
          </p>
          <p className="text-[12px] text-[#9E8C99]">
            Supported: .csv, .xlsx — up to 1,000 products per file
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-[10px]">
            <button
              type="button"
              onClick={() => showNotice("File browser opened for CSV/Excel upload.")}
              className="h-[38px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
            >
              Browse File
            </button>
            <button
              type="button"
              onClick={() => showNotice("Sample CSV template downloaded.")}
              className="h-[38px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Download Template
            </button>
          </div>
        </div>
      </section>

      {/* Quick Entry Card */}
      <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
        <div>
          <div className="flex items-center gap-[10px]">
            <span className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]" />
            <h2 className="text-[17px] font-semibold text-[#292129]">
              Quick Entry
            </h2>
          </div>
          <p className="mt-1 text-[12px] text-[#9E8C99]">
            No file? Type the products here, one per row — name, brand,
            category, prices and stock.
          </p>
        </div>

        <div className="w-full overflow-x-auto">
          <div className="min-w-[820px] space-y-2.5">
            <div className="grid grid-cols-[minmax(0,2.2fr)_140px_145px_115px_115px_95px_28px] gap-3 text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
              <span>Product Name</span>
              <span>Brand</span>
              <span>Category</span>
              <span>Sale Price</span>
              <span>Regular</span>
              <span>Stock</span>
              <span />
            </div>

            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[minmax(0,2.2fr)_140px_145px_115px_115px_95px_28px] items-center gap-3"
              >
                <input
                  value={row.name}
                  onChange={(e) => updateRow(row.id, "name", e.target.value)}
                  placeholder="Product name"
                  className="h-[40px] rounded-[8px] border border-[#9E8C99] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <input
                  value={row.brand}
                  onChange={(e) => updateRow(row.id, "brand", e.target.value)}
                  placeholder="Brand"
                  className="h-[40px] rounded-[8px] border border-[#9E8C99] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <input
                  value={row.category}
                  onChange={(e) => updateRow(row.id, "category", e.target.value)}
                  placeholder="Category"
                  className="h-[40px] rounded-[8px] border border-[#9E8C99] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <input
                  value={row.salePrice}
                  onChange={(e) =>
                    updateRow(row.id, "salePrice", e.target.value)
                  }
                  placeholder="৳"
                  className="h-[40px] rounded-[8px] border border-[#9E8C99] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <input
                  value={row.regularPrice}
                  onChange={(e) =>
                    updateRow(row.id, "regularPrice", e.target.value)
                  }
                  placeholder="৳"
                  className="h-[40px] rounded-[8px] border border-[#9E8C99] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <input
                  value={row.stock}
                  onChange={(e) => updateRow(row.id, "stock", e.target.value)}
                  placeholder="Qty"
                  className="h-[40px] rounded-[8px] border border-[#9E8C99] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  aria-label="Remove row"
                  className="flex size-7 cursor-pointer items-center justify-center text-[#F04438] hover:opacity-75"
                >
                  <X className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={addRow}
          className="cursor-pointer self-start text-[12.5px] font-semibold text-[#FF0080] hover:underline"
        >
          + Add Row
        </button>

        <div className="flex flex-wrap items-center justify-end gap-[12px] pt-2">
          <button
            type="button"
            onClick={() =>
              showNotice(`${rows.length} product row(s) saved as draft.`)
            }
            className="h-[42px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[20px] text-[13.5px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Save All as Draft
          </button>
          <button
            type="button"
            onClick={() =>
              showNotice(`${rows.length} product row(s) published!`)
            }
            className="h-[42px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[20px] text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
          >
            Publish All Products
          </button>
        </div>
      </section>
    </div>
  );
}
