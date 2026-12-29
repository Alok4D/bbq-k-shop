"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  CATEGORIES_DATA,
  slugify,
  SUB_CATEGORIES_DATA,
  type TaxonomySubCategoryRow,
} from "../products/_components/productsData";
import TaxonomyHeader from "../products/_components/TaxonomyHeader";
import TaxonomyPagination from "../products/_components/TaxonomyPagination";

export default function AdminSubCategoriesPage() {
  const [rows, setRows] = useState<TaxonomySubCategoryRow[]>(
    SUB_CATEGORIES_DATA,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [parent, setParent] = useState("Skin Care");
  const [slug, setSlug] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? rows.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.parent.toLowerCase().includes(q) ||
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
                parent,
                slug: nextSlug,
              }
            : r,
        ),
      );
      setEditingId(null);
    } else {
      setRows((prev) => [
        {
          id: `sc-${Date.now()}`,
          letter: name.trim().charAt(0).toUpperCase(),
          name: name.trim(),
          parent,
          slug: nextSlug,
          products: 0,
        },
        ...prev,
      ]);
    }
    setName("");
    setSlug("");
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <TaxonomyHeader
        title="Sub Categories"
        subtitle="14 sub categories under the main categories"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search sub categories..."
      />

      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,712fr)_minmax(300px,388fr)]">
        <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                  <th className="px-[20px] py-[14px]">Sub Category</th>
                  <th className="px-3 py-[14px]">Parent</th>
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
                      {row.parent}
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
                            setParent(row.parent);
                            setSlug(row.slug);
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
            summary={`Showing 1–${filtered.length} of 14 sub categories`}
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
              {editingId ? "Edit Sub Category" : "Add New Sub Category"}
            </h2>
          </div>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Sub Category Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editingId) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Face Wash"
              className="h-[42px] rounded-[8px] border border-[#9E8C99] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Parent Category
            </span>
            <div className="relative">
              <select
                value={parent}
                onChange={(e) => setParent(e.target.value)}
                className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#9E8C99] bg-white pl-[14px] pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              >
                {CATEGORIES_DATA.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            </div>
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Slug
            </span>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="face-wash"
              className="h-[42px] rounded-[8px] border border-[#9E8C99] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            {editingId ? "Update Sub Category" : "Add New Sub Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
