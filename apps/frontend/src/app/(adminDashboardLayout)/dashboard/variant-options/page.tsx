"use client";

import { useMemo, useState } from "react";
import {
  VARIANT_OPTIONS_DATA,
  type VariantOptionGroupRow,
} from "../products/_components/productsData";
import TaxonomyHeader from "../products/_components/TaxonomyHeader";
import TaxonomyPagination from "../products/_components/TaxonomyPagination";

export default function AdminVariantOptionsPage() {
  const [rows, setRows] = useState<VariantOptionGroupRow[]>(
    VARIANT_OPTIONS_DATA,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [valuesText, setValuesText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? rows.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.values.some((v) => v.toLowerCase().includes(q)),
        )
      : rows;
  }, [rows, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const parsedValues = valuesText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
    const displayValues = parsedValues.slice(0, 4);
    const extraCount = Math.max(0, parsedValues.length - 4);

    if (editingId) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === editingId
            ? {
                ...r,
                name: name.trim(),
                values: displayValues.length > 0 ? displayValues : r.values,
                extraCount:
                  displayValues.length > 0 ? extraCount : r.extraCount,
              }
            : r,
        ),
      );
      setEditingId(null);
    } else {
      setRows((prev) => [
        {
          id: `vo-${Date.now()}`,
          name: name.trim(),
          values: displayValues.length > 0 ? displayValues : ["Default"],
          extraCount,
          products: 0,
        },
        ...prev,
      ]);
    }
    setName("");
    setValuesText("");
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <TaxonomyHeader
        title="Variant Options"
        subtitle="4 option groups — size, flavor, shade and pack"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search options..."
      />

      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,712fr)_minmax(300px,388fr)]">
        <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                  <th className="px-[20px] py-[14px]">Option</th>
                  <th className="px-3 py-[14px]">Values</th>
                  <th className="px-3 py-[14px]">Products</th>
                  <th className="px-[20px] py-[14px]">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E7EC] text-[13.5px]">
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-[#FCF8FA]"
                  >
                    <td className="whitespace-nowrap px-[20px] py-[14px] font-semibold text-[#292129]">
                      {row.name}
                    </td>
                    <td className="px-3 py-[14px]">
                      <div className="flex flex-wrap items-center gap-[6px]">
                        {row.values.map((val) => (
                          <span
                            key={val}
                            className="rounded-full bg-[#F5EDF1] px-[10px] py-[3px] text-[12px] text-[#292129]"
                          >
                            {val}
                          </span>
                        ))}
                        {row.extraCount > 0 && (
                          <span className="text-[12px] font-semibold text-[#FF0080]">
                            +{row.extraCount} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-[14px] font-medium text-[#292129]">
                      {row.products.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-[20px] py-[14px]">
                      <div className="flex items-center gap-[8px]">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(row.id);
                            setName(row.name);
                            setValuesText(row.values.join("\n"));
                          }}
                          className="h-[32px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[16px] text-[12.5px] font-semibold text-white hover:bg-[#E00070]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setRows((prev) =>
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
                ))}
              </tbody>
            </table>
          </div>

          <TaxonomyPagination
            summary={`Showing 1–${filtered.length} of ${rows.length} option groups`}
            totalPages={1}
            currentPage={page}
            onPageChange={setPage}
          />
        </section>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]"
        >
          <div className="flex items-center gap-[10px]">
            <span className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]" />
            <h2 className="text-[17px] font-semibold text-[#292129]">
              {editingId ? "Edit Option" : "Add New Option"}
            </h2>
          </div>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Option Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Size"
              className="h-[42px] rounded-[8px] border border-[#9E8C99] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Values
            </span>
            <textarea
              rows={3}
              value={valuesText}
              onChange={(e) => setValuesText(e.target.value)}
              placeholder="Write one value per line — e.g. 50ml, 100ml..."
              className="w-full resize-none rounded-[8px] border border-[#9E8C99] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            {editingId ? "Update Option" : "Add New Option"}
          </button>
        </form>
      </div>
    </div>
  );
}
