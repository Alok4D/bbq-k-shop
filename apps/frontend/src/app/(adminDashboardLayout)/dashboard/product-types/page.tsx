"use client";

import { useMemo, useState } from "react";
import {
  PRODUCT_TYPES_DATA,
  slugify,
  type TaxonomyTypeRow,
} from "../products/_components/productsData";
import TaxonomyHeader from "../products/_components/TaxonomyHeader";
import TaxonomyPagination from "../products/_components/TaxonomyPagination";

export default function AdminProductTypesPage() {
  const [rows, setRows] = useState<TaxonomyTypeRow[]>(PRODUCT_TYPES_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? rows.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.slug.toLowerCase().includes(q),
        )
      : rows;
  }, [rows, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const nextSlug = slug.trim() || slugify(name);
    if (editingId) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === editingId
            ? {
                ...r,
                name: name.trim(),
                letter: name.trim().charAt(0).toUpperCase(),
                slug: nextSlug,
                description,
              }
            : r,
        ),
      );
      setEditingId(null);
    } else {
      setRows((prev) => [
        {
          id: `t-${Date.now()}`,
          letter: name.trim().charAt(0).toUpperCase(),
          name: name.trim(),
          slug: nextSlug,
          products: 0,
          description,
        },
        ...prev,
      ]);
    }
    setName("");
    setSlug("");
    setDescription("");
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <TaxonomyHeader
        title="Product Types"
        subtitle="10 product types — cleanser, serum, sunscreen and more"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search product types..."
      />

      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,712fr)_minmax(300px,388fr)]">
        <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                  <th className="px-[20px] py-[14px]">Type</th>
                  <th className="px-3 py-[14px]">Slug</th>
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
                    <td className="px-[20px] py-[12px]">
                      <div className="flex items-center gap-[12px]">
                        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#FDEFF6] text-[13px] font-semibold text-[#FF0080]">
                          {row.letter}
                        </span>
                        <span className="font-semibold text-[#292129]">
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-[12px] text-[#6B616B]">
                      {row.slug}
                    </td>
                    <td className="px-3 py-[12px] font-medium text-[#292129]">
                      {row.products}
                    </td>
                    <td className="whitespace-nowrap px-[20px] py-[12px]">
                      <div className="flex items-center gap-[8px]">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(row.id);
                            setName(row.name);
                            setSlug(row.slug);
                            setDescription(row.description ?? "");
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
            summary={`Showing 1–${filtered.length} of 10 product types`}
            totalPages={2}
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
              {editingId ? "Edit Type" : "Add New Type"}
            </h2>
          </div>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Type Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editingId) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Essence"
              className="h-[42px] rounded-[8px] border border-[#9E8C99] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Slug
            </span>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="essence"
              className="h-[42px] rounded-[8px] border border-[#9E8C99] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Description
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short line about this product type..."
              className="w-full resize-none rounded-[8px] border border-[#9E8C99] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            {editingId ? "Update Type" : "Add New Type"}
          </button>
        </form>
      </div>
    </div>
  );
}
