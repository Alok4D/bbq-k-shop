"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Image as ImageIcon } from "lucide-react";
import AdminPageHeader from "../../../../_components/AdminPageHeader";
import { slugify } from "../../../products/_components/productsData";
import { CmsToggle } from "../../../pages/_components/WebPageUi";

export default function AddBlogCategoryPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [showInMenu, setShowInMenu] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(
      `Blog category "${name.trim() || "New Category"}" added successfully!`,
    );
    setTimeout(() => {
      setToast(null);
      router.push("/dashboard/blogs/categories");
    }, 1100);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full min-w-0 flex-col gap-[24px]"
    >
      <AdminPageHeader
        title="Add Category"
        subtitle="Create a new blog category"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search categories..."
        range={range}
        onRangeChange={setRange}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,764fr)_minmax(300px,340fr)]">
        <div className="flex flex-col gap-[20px]">
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Category Information
            </h2>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Category Name <span className="text-[#F04438]">*</span>
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="e.g. Hair Care"
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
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
                placeholder="hair-care"
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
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
                placeholder="Write a short description of this category..."
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Category Image
            </h2>
            <button
              type="button"
              onClick={() => setToast("Image uploader opened.")}
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed border-[#C7B8C1] bg-[#FDF7FA] px-6 py-10 text-center hover:border-[#FF0080]"
            >
              <ImageIcon className="size-6 text-[#9E8C99]" />
              <p className="text-[13.5px] font-semibold text-[#292129]">
                Upload Image
              </p>
              <p className="text-[11.5px] text-[#9E8C99]">
                Recommended size 400 × 400 px
              </p>
            </button>
          </section>
        </div>

        {/* Right Rail */}
        <div className="flex flex-col gap-[16px]">
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Status &amp; Visibility
            </h2>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#6B616B]">
                Status
              </span>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3 pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>

            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Show in Blog Menu</span>
              <CmsToggle
                checked={showInMenu}
                onChange={setShowInMenu}
                label="Show in Blog Menu"
              />
            </div>

            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Featured Category</span>
              <CmsToggle
                checked={featured}
                onChange={setFeatured}
                label="Featured Category"
              />
            </div>
          </section>

          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white hover:bg-[#E00070]"
          >
            Add Category
          </button>

          <Link
            href="/dashboard/blogs/categories"
            className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] border border-[#C7B8C1] bg-white text-[14px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Cancel
          </Link>
        </div>
      </div>
    </form>
  );
}
