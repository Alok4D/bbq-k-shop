"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  Plus,
  Search,
  Trash2,
  CopyPlus,
} from "lucide-react";
import {
  LP_PRODUCTS,
  LP_TEMPLATES,
  type LandingPageRecord,
  type LandingTemplateId,
} from "./landingPagesData";

interface LandingPagesListViewProps {
  pages: LandingPageRecord[];
  onCreateNew: (templateId?: LandingTemplateId) => void;
  onEdit: (page: LandingPageRecord) => void;
  onToggleStatus: (id: string) => void;
  onDuplicate: (page: LandingPageRecord) => void;
  onDelete: (id: string) => void;
  onPreviewTemplate: (templateId: LandingTemplateId) => void;
}

export default function LandingPagesListView({
  pages,
  onCreateNew,
  onEdit,
  onToggleStatus,
  onDuplicate,
  onDelete,
  onPreviewTemplate,
}: LandingPagesListViewProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "published" | "draft"
  >("all");
  const [templateFilter, setTemplateFilter] = useState<
    "all" | LandingTemplateId
  >("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pages.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (templateFilter !== "all" && p.templateId !== templateFilter)
        return false;
      if (!q) return true;
      const product = LP_PRODUCTS.find((pr) => pr.id === p.productId);
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        (product?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [pages, query, statusFilter, templateFilter]);

  const totalPublished = pages.filter((p) => p.status === "published").length;
  const totalDrafts = pages.filter((p) => p.status === "draft").length;
  const totalOrders = pages.reduce((sum, p) => sum + p.orders, 0);
  const totalViews = pages.reduce((sum, p) => sum + p.views, 0);

  const handleCopy = (page: LandingPageRecord) => {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/landing/${page.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(page.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Landing Pages
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Create and manage dedicated single-product landing pages using 6
            conversion templates.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onCreateNew()}
          className="inline-flex h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white transition-colors hover:bg-[#E00070]"
        >
          <Plus className="size-4" />
          New Landing Page
        </button>
      </header>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-[14px] xl:grid-cols-4">
        {[
          {
            label: "Total Pages",
            value: pages.length.toLocaleString(),
            sub: `${totalPublished} published · ${totalDrafts} draft`,
          },
          {
            label: "Published",
            value: totalPublished.toLocaleString(),
            sub: "Live for customers",
          },
          {
            label: "Total Views",
            value: totalViews.toLocaleString(),
            sub: "Across all landing pages",
          },
          {
            label: "Orders Generated",
            value: totalOrders.toLocaleString(),
            sub: "From landing page checkouts",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]"
          >
            <p className="text-[12px] font-medium text-[#6B616B]">
              {stat.label}
            </p>
            <p className="mt-1.5 text-[24px] font-bold leading-tight text-[#292129]">
              {stat.value}
            </p>
            <p className="mt-1 text-[11.5px] text-[#9E8C99]">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* 6 Templates Gallery */}
      <section className="rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Available Design Templates (6)
            </h2>
            <p className="text-[12px] text-[#6B616B]">
              Preview any Figma design full-screen or start a new product
              landing page from it.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-3">
          {LP_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="flex flex-col rounded-[12px] border border-[#E7DEE3] bg-white p-4 transition-colors hover:border-[#FF0080]/60"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="size-3.5 shrink-0 rounded-[4px] border border-black/10"
                    style={{ backgroundColor: tpl.bgSwatch }}
                  />
                  <h3 className="truncate text-[14px] font-semibold text-[#292129]">
                    {tpl.name}
                  </h3>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${
                    tpl.theme === "dark"
                      ? "bg-[#240B16] text-white"
                      : "bg-[#FFEAF4] text-[#FF0080]"
                  }`}
                >
                  {tpl.badge}
                </span>
              </div>

              <p className="mt-2 flex-1 text-[12px] leading-relaxed text-[#6B616B]">
                {tpl.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {tpl.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#EFE5EA] bg-[#FDFBFC] px-2 py-0.5 text-[10.5px] text-[#4F454F]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 pt-3 border-t border-[#F4ECF0]">
                <button
                  type="button"
                  onClick={() => onPreviewTemplate(tpl.id)}
                  className="inline-flex h-[32px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-[8px] border border-[#DFD2D9] bg-white px-2.5 text-[12px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <Eye className="size-3.5" /> Preview
                </button>
                <button
                  type="button"
                  onClick={() => onCreateNew(tpl.id)}
                  className="inline-flex h-[32px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-[8px] bg-[#FF0080] px-2.5 text-[12px] font-semibold text-white hover:bg-[#E00070]"
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Created Landing Pages Table */}
      <section className="rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#F1E8ED] p-[18px] lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[320px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by page title, product or slug..."
              className="h-[38px] w-full rounded-[8px] border border-[#E7DEE3] bg-[#FDFBFC] pl-9 pr-3 text-[13px] text-[#292129] outline-none placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "published", "draft"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`h-[34px] cursor-pointer rounded-full border px-3.5 text-[12px] font-medium capitalize transition-colors ${
                  statusFilter === st
                    ? "border-[#FF0080] bg-[#FFEAF4] text-[#FF0080]"
                    : "border-[#E7DEE3] bg-white text-[#6B616B] hover:border-[#C7B8C1]"
                }`}
              >
                {st}
              </button>
            ))}

            <select
              value={templateFilter}
              onChange={(e) =>
                setTemplateFilter(e.target.value as "all" | LandingTemplateId)
              }
              aria-label="Filter by template"
              className="h-[34px] cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-white px-2.5 text-[12px] text-[#292129] outline-none focus:border-[#FF0080]"
            >
              <option value="all">All Templates</option>
              {LP_TEMPLATES.map((tpl) => (
                <option key={tpl.id} value={tpl.id}>
                  {tpl.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-b border-[#F1E8ED] bg-[#FDFBFC] text-[11.5px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="px-4 py-3">Page &amp; Product</th>
                <th className="px-4 py-3">Template</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F6EFF3] text-[13px]">
              {filteredPages.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-[#6B616B]"
                  >
                    No landing pages found. Click{" "}
                    <span className="font-semibold text-[#FF0080]">
                      New Landing Page
                    </span>{" "}
                    to create one.
                  </td>
                </tr>
              ) : (
                filteredPages.map((page) => {
                  const product =
                    LP_PRODUCTS.find((p) => p.id === page.productId) ??
                    LP_PRODUCTS[0]!;
                  const tpl =
                    LP_TEMPLATES.find((t) => t.id === page.templateId) ??
                    LP_TEMPLATES[0]!;
                  const live = page.status === "published";
                  return (
                    <tr
                      key={page.id}
                      className="transition-colors hover:bg-[#FDF8FB]"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="size-[40px] shrink-0 rounded-[8px] object-cover"
                          />
                          <div className="min-w-0">
                            <p className="max-w-[260px] truncate font-semibold text-[#292129]">
                              {page.title}
                            </p>
                            <p className="max-w-[260px] truncate text-[11.5px] text-[#9E8C99]">
                              /landing/{page.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            tpl.theme === "dark"
                              ? "bg-[#240B16] text-white"
                              : "bg-[#FDEFF6] text-[#FF0080]"
                          }`}
                        >
                          {tpl.name}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(page.id)}
                          title="Click to toggle Published / Draft"
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold transition-colors ${
                            live
                              ? "bg-[#ECFDF3] text-[#15803D]"
                              : "bg-[#F5F1F3] text-[#6B616B]"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              live ? "bg-[#22C55E]" : "bg-[#9E8C99]"
                            }`}
                          />
                          {live ? "Published" : "Draft"}
                        </button>
                      </td>

                      <td className="px-4 py-3 font-medium text-[#292129]">
                        {page.views.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#292129]">
                        {page.orders.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-[12px] text-[#6B616B]">
                        {page.updatedAt}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/landing/${page.slug}`}
                            target="_blank"
                            title="Open live page"
                            className="flex size-8 items-center justify-center rounded-[7px] border border-[#E7DEE3] text-[#4F454F] hover:border-[#FF0080] hover:text-[#FF0080]"
                          >
                            <ExternalLink className="size-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleCopy(page)}
                            title="Copy live URL"
                            className="flex size-8 cursor-pointer items-center justify-center rounded-[7px] border border-[#E7DEE3] text-[#4F454F] hover:border-[#FF0080] hover:text-[#FF0080]"
                          >
                            {copiedId === page.id ? (
                              <Check className="size-3.5 text-[#16A34A]" />
                            ) : (
                              <Copy className="size-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicate(page)}
                            title="Duplicate"
                            className="flex size-8 cursor-pointer items-center justify-center rounded-[7px] border border-[#E7DEE3] text-[#4F454F] hover:border-[#FF0080] hover:text-[#FF0080]"
                          >
                            <CopyPlus className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onEdit(page)}
                            title="Edit landing page"
                            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[7px] border border-[#FF0080] bg-white px-2.5 text-[12px] font-semibold text-[#FF0080] hover:bg-[#FFF8FB]"
                          >
                            <Edit3 className="size-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(page.id)}
                            title="Delete landing page"
                            className="flex size-8 cursor-pointer items-center justify-center rounded-[7px] border border-[#E7DEE3] text-[#F04438] hover:border-[#F04438] hover:bg-[#FDECEC]"
                          >
                            <Trash2 className="size-3.5" />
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
      </section>
    </div>
  );
}
