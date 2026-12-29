"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Search, Trash2 } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import {
  BLOG_CATEGORY_GROUPS,
  type BlogCategoryGroup,
} from "../_components/blogsData";

export default function AdminBlogCategoriesPage() {
  const [groups, setGroups] =
    useState<BlogCategoryGroup[]>(BLOG_CATEGORY_GROUPS);
  const [headerSearch, setHeaderSearch] = useState("");
  const [query, setQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");

  const activeQ = (query || headerSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!activeQ) return groups;
    return groups
      .map((g) => {
        if (g.name.toLowerCase().includes(activeQ)) return g;
        return {
          ...g,
          posts: g.posts.filter((p) =>
            p.title.toLowerCase().includes(activeQ),
          ),
        };
      })
      .filter((g) => g.posts.length > 0);
  }, [groups, activeQ]);

  const removePost = (groupId: string, postId: string) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? { ...g, posts: g.posts.filter((p) => p.id !== postId) }
          : g,
      ),
    );
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Blog Categories"
        subtitle="Organize your blog posts"
        searchQuery={headerSearch}
        onSearchChange={setHeaderSearch}
        searchPlaceholder="Search categories..."
        range={range}
        onRangeChange={setRange}
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-[12px] sm:flex-row sm:items-center">
        <div className="flex h-[44px] flex-1 items-center gap-2.5 rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] focus-within:border-[#FF0080]">
          <Search className="size-4 shrink-0 text-[#9E8C99]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blogs or categories..."
            className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
          />
        </div>

        <Link
          href="/dashboard/blogs/categories/new"
          className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
        >
          <Plus className="size-4" />
          Add Category
        </Link>
      </div>

      {/* Category Cards */}
      <div className="flex flex-col gap-[20px]">
        {filtered.map((group) => (
          <section
            key={group.id}
            className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#F0E7EC] px-[22px] py-[16px]">
              <div className="flex items-center gap-[10px]">
                <h2 className="text-[16.5px] font-semibold text-[#292129]">
                  {group.name}
                </h2>
                <span className="rounded-full bg-[#FFE6F2] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#FF0080]">
                  {group.countLabel}
                </span>
              </div>

              <Link
                href="/dashboard/blogs/categories/new"
                className="inline-flex h-[30px] items-center rounded-[8px] border border-[#E7DEE3] bg-white px-3.5 text-[12px] font-semibold text-[#FF0080] hover:border-[#FF0080] hover:bg-[#FFF8FB]"
              >
                Edit
              </Link>
            </div>

            <div className="divide-y divide-[#F0E7EC]">
              {group.posts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-[22px] py-[12px] hover:bg-[#FCF8FA]"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-[12px]">
                    <img
                      src={post.image}
                      alt={post.title}
                      width={48}
                      height={36}
                      className="h-[36px] w-[48px] shrink-0 rounded-[7px] border border-[#F0E7EC] object-cover"
                    />
                    <p className="truncate text-[13.5px] font-medium text-[#292129]">
                      {post.title}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                        post.status === "Published"
                          ? "bg-[#ECFDF3] text-[#15803D]"
                          : "bg-[#FFF8E8] text-[#B45309]"
                      }`}
                    >
                      {post.status}
                    </span>
                    <span className="hidden text-[12px] text-[#9E8C99] sm:inline">
                      {post.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => removePost(group.id, post.id)}
                      aria-label={`Delete ${post.title}`}
                      className="flex size-[30px] cursor-pointer items-center justify-center rounded-[7px] border border-[#FECACA] text-[#F04438] hover:bg-[#FEF2F2]"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#F0E7EC] py-[12px] text-center">
              <Link
                href="/dashboard/blogs"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#FF0080] hover:underline"
              >
                View All
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
