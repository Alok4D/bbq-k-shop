"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Plus } from "lucide-react";
import AdminPageHeader from "../../_components/AdminPageHeader";
import FilterDropdown from "../_components/FilterDropdown";
import {
  BLOG_CATEGORIES_LIST,
  BLOG_POSTS,
} from "./_components/blogsData";

export default function AdminBlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      if (categoryFilter !== "All Categories" && post.category !== categoryFilter) {
        return false;
      }
      if (q) {
        const hit =
          post.title.toLowerCase().includes(q) ||
          post.author.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [searchQuery, categoryFilter]);

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Blogs"
        subtitle="Manage your blog posts"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search blogs..."
        range={range}
        onRangeChange={setRange}
      />

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-[16px] xl:grid-cols-4">
        {[
          { label: "Total Posts", value: "48" },
          { label: "Published", value: "42" },
          { label: "Draft", value: "6" },
          { label: "Total Views", value: "12,480" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
          >
            <p className="text-[12.5px] font-normal text-[#6B616B]">
              {stat.label}
            </p>
            <p className="text-[26px] font-semibold leading-tight text-[#292129]">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <FilterDropdown
          value={categoryFilter}
          options={BLOG_CATEGORIES_LIST}
          onChange={setCategoryFilter}
          variant="rounded"
        />

        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            className="h-[38px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Export
          </button>
          <Link
            href="/dashboard/blogs/new"
            className="inline-flex h-[38px] items-center gap-1.5 rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
          >
            <Plus className="size-4" />
            Add New Blog
          </Link>
        </div>
      </div>

      {/* Blogs Table */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="w-[50px] px-[20px] py-[13px]">No</th>
                <th className="px-3 py-[13px]">Title</th>
                <th className="px-3 py-[13px]">Category</th>
                <th className="px-3 py-[13px]">Author</th>
                <th className="px-3 py-[13px]">Status</th>
                <th className="px-3 py-[13px]">Date</th>
                <th className="px-3 py-[13px]">Views</th>
                <th className="px-[20px] py-[13px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
              {filtered.map((post, idx) => (
                <tr
                  key={post.id}
                  className="transition-colors hover:bg-[#FCF8FA]"
                >
                  <td className="px-[20px] py-[14px] text-[#6B616B]">
                    {idx + 1}
                  </td>
                  <td className="max-w-[330px] px-3 py-[14px]">
                    <div className="flex items-center gap-[12px]">
                      <img
                        src={post.image}
                        alt={post.title}
                        width={54}
                        height={38}
                        className="h-[38px] w-[54px] shrink-0 rounded-[7px] border border-[#F0E7EC] object-cover"
                      />
                      <p className="line-clamp-2 font-medium leading-snug text-[#292129]">
                        {post.title}
                      </p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px]">
                    <span className="rounded-full bg-[#FFF0F6] px-2.5 py-1 text-[11.5px] font-semibold text-[#FF0080]">
                      {post.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px]">
                    <div className="flex items-center gap-2">
                      <span className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6] text-[10.5px] font-semibold text-[#FF0080]">
                        {post.authorInitials}
                      </span>
                      <span className="font-medium text-[#292129]">
                        {post.author}
                      </span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px]">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11.5px] font-semibold leading-none ${
                        post.status === "Published"
                          ? "bg-[#ECFDF3] text-[#15803D]"
                          : "bg-[#FFF8E8] text-[#B45309]"
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                    {post.date}
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] font-medium text-[#292129]">
                    {post.views.toLocaleString()}
                  </td>
                  <td className="whitespace-nowrap px-[20px] py-[14px] text-right">
                    <Link
                      href="/dashboard/blogs/new"
                      className="inline-flex h-[32px] items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-3 text-[12.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                    >
                      Actions
                      <ChevronDown className="size-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E7DEE3] px-[20px] py-[14px] text-[12.5px] text-[#6B616B]">
          Showing 1–{filtered.length} of 48 posts
        </div>
      </section>
    </div>
  );
}
