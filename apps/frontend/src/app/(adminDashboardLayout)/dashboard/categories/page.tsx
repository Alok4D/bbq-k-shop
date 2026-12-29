"use client";

import { useMemo, useState } from "react";
import {
  CATEGORIES_DATA,
  slugify,
  type TaxonomyCategoryRow,
} from "../products/_components/productsData";
import TaxonomyHeader from "../products/_components/TaxonomyHeader";
import TaxonomyPagination from "../products/_components/TaxonomyPagination";

export default function AdminCategoriesPage() {
  const [rows, setRows] = useState<TaxonomyCategoryRow[]>(CATEGORIES_DATA);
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
            ? { ...r, name: name.trim(), slug: nextSlug, description }
            : r,
        ),
      );
      setEditingId(null);
    } else {
      setRows((prev) => [
        {
          id: `cat-${Date.now()}`,
          name: name.trim(),
          slug: nextSlug,
          subCount: 0,
          products: 0,
          image: "/images/admin/product-thumb.png",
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
        title="Categories"
        subtitle="6 main categories — the same ones shown on the homepage"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search categories..."
      />

      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,712fr)_minmax(300px,388fr)]">
        <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                  <th className="px-[20px] py-[14px]">Category</th>
                  <th className="px-3 py-[14px]">Slug</th>
                  <th className="px-3 py-[14px]">Sub</th>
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
                        <img
                          src={row.image}
                          alt={row.name}
                          width={38}
                          height={38}
                          className="size-[38px] shrink-0 rounded-[8px] border border-[#F0E7EC] object-cover"
                        />
                        <span className="font-semibold text-[#292129]">
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-[12px] text-[#6B616B]">
                      {row.slug}
                    </td>
                    <td className="px-3 py-[12px] text-[#292129]">
                      {row.subCount}
                    </td>
                    <td className="px-3 py-[12px] font-medium text-[#292129]">
                      {row.products.toLocaleString()}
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
            summary={`Showing 1–${filtered.length} of ${rows.length} categories`}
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
              {editingId ? "Edit Category" : "Add New Category"}
            </h2>
          </div>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Category Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!editingId) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Skin Care"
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
              placeholder="skin-care"
              className="h-[42px] rounded-[8px] border border-[#9E8C99] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Category Image
            </span>
            <div className="flex flex-col items-center justify-center rounded-[10px] border border-[#C7B8C1] bg-[#FDF7FA] px-4 py-6 text-center">
              <p className="text-[13px] font-semibold text-[#292129]">
                Upload image
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#9E8C99]">
                PNG or JPG, square works best
              </p>
            </div>
          </div>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Description
            </span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short line about this category..."
              className="w-full resize-none rounded-[8px] border border-[#9E8C99] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            {editingId ? "Update Category" : "Add New Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
