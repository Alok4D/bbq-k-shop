"use client";

import { useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Search,
  Trash2,
  UploadCloud,
} from "lucide-react";

interface MediaFileItem {
  id: string;
  name: string;
  folder: string;
  size: string;
  date: string;
  type: "Image" | "Video" | "Document";
  url: string;
}

const INITIAL_MEDIA_FILES: MediaFileItem[] = [
  {
    id: "m1",
    name: "banner-winter-sale.png",
    folder: "banners",
    size: "439 KB",
    date: "27 Nov 2026",
    type: "Image",
    url: "/images/banner-img/right-top-banner.png",
  },
  {
    id: "m2",
    name: "popup-beauty-expert.png",
    folder: "popups",
    size: "512 KB",
    date: "26 Nov 2026",
    type: "Image",
    url: "/images/articles/article-center.png",
  },
  {
    id: "m3",
    name: "skincare-collection.jpg",
    folder: "banners",
    size: "358 KB",
    date: "25 Nov 2026",
    type: "Image",
    url: "/images/banner-img/right-buttom-banner.png",
  },
  {
    id: "m4",
    name: "product-mary-may.jpg",
    folder: "products",
    size: "204 KB",
    date: "24 Nov 2026",
    type: "Image",
    url: "/images/admin/product-thumb.png",
  },
  {
    id: "m5",
    name: "banner-duo-style.png",
    folder: "banners",
    size: "486 KB",
    date: "23 Nov 2026",
    type: "Image",
    url: "/images/banner-img/left-banner.png",
  },
  {
    id: "m6",
    name: "popup-back-to-back.png",
    folder: "popups",
    size: "392 KB",
    date: "22 Nov 2026",
    type: "Image",
    url: "/images/articles/article-1.png",
  },
  {
    id: "m7",
    name: "blog-hair-care-cover.jpg",
    folder: "blogs",
    size: "621 KB",
    date: "21 Nov 2026",
    type: "Image",
    url: "/images/articles/article-2.png",
  },
  {
    id: "m8",
    name: "category-skincare.jpg",
    folder: "categories",
    size: "289 KB",
    date: "20 Nov 2026",
    type: "Image",
    url: "/images/categories/make-up.jpg",
  },
];

export default function MediaCenterPage() {
  const [files, setFiles] = useState<MediaFileItem[]>(INITIAL_MEDIA_FILES);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [sortBy, setSortBy] = useState("Sort: Newest");
  const [perPage, setPerPage] = useState("40 / page");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = files.filter((file) => {
      if (q && !file.name.toLowerCase().includes(q) && !file.folder.toLowerCase().includes(q)) {
        return false;
      }
      if (typeFilter !== "All Types" && file.type !== typeFilter) return false;
      return true;
    });
    if (sortBy === "Sort: Name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "Sort: Oldest") {
      list = [...list].reverse();
    }
    return list;
  }, [files, searchQuery, typeFilter, sortBy]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleFilesSelected = (selected: FileList | null) => {
    if (!selected || selected.length === 0) return;
    const added: MediaFileItem[] = Array.from(selected).map((file, idx) => ({
      id: `upload-${Date.now()}-${idx}`,
      name: file.name,
      folder: "uploads",
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      date: "Today",
      type: file.type.startsWith("video/")
        ? "Video"
        : file.type.startsWith("image/")
          ? "Image"
          : "Document",
      url: file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : "/images/admin/product-thumb.png",
    }));
    setFiles((prev) => [...added, ...prev]);
    notify(`${added.length} file(s) added to Media Center.`);
  };

  const handleCopy = async (file: MediaFileItem) => {
    try {
      await navigator.clipboard.writeText(file.url);
    } catch {
      // Ignore clipboard errors in non-HTTPS contexts
    }
    notify(`Copied link for ${file.name}`);
  };

  const handleDelete = (file: MediaFileItem) => {
    setFiles((prev) => prev.filter((item) => item.id !== file.id));
    notify(`Deleted ${file.name}`);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[22px]">
      {/* Header + Storage Progress */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Media Center
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Browse and manage all your uploaded images and files
          </p>
        </div>

        <div className="flex w-full max-w-[200px] flex-col gap-1.5">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="text-[#9E8C99]">Storage</span>
            <span className="font-semibold text-[#292129]">
              12 MB / 100 MB
            </span>
          </div>
          <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#F2E5EB]">
            <div className="h-full w-[12%] rounded-full bg-[#FF0080]" />
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div className="flex flex-col gap-[12px] lg:flex-row lg:items-center">
        <div className="flex h-[42px] flex-1 items-center gap-2.5 rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] focus-within:border-[#FF0080]">
          <Search className="size-4 shrink-0 text-[#9E8C99]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by file name..."
            className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-[10px]">
          {[
            {
              value: typeFilter,
              onChange: setTypeFilter,
              options: ["All Types", "Image", "Video", "Document"],
              label: "Filter by file type",
            },
            {
              value: sortBy,
              onChange: setSortBy,
              options: ["Sort: Newest", "Sort: Oldest", "Sort: Name"],
              label: "Sort files",
            },
            {
              value: perPage,
              onChange: setPerPage,
              options: ["20 / page", "40 / page", "80 / page"],
              label: "Items per page",
            },
          ].map((sel) => (
            <div key={sel.label} className="relative">
              <select
                value={sel.value}
                onChange={(e) => sel.onChange(e.target.value)}
                aria-label={sel.label}
                className="h-[40px] cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[14px] pr-9 text-[12.5px] font-medium text-[#292129] focus:border-[#FF0080] focus:outline-none"
              >
                {sel.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-[#6B616B]" />
            </div>
          ))}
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

      {/* Upload Media Card */}
      <section className="flex flex-col gap-[10px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#292129]">
            Upload Media
          </p>
          <p className="mt-0.5 text-[12px] text-[#9E8C99]">
            Pick as many files as you like, then upload the whole batch at once.
          </p>
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFilesSelected(e.dataTransfer.files);
          }}
          className="flex flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-[#F2B8D3] bg-[#FFF5F9] px-6 py-8 text-center"
        >
          <UploadCloud className="size-6 text-[#FF0080]" />
          <p className="text-[13.5px] font-semibold text-[#292129]">
            Drag and drop files here
          </p>
          <p className="text-[11.5px] text-[#9E8C99]">
            Images, videos and documents are supported
          </p>
          <input
            ref={inputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFilesSelected(e.target.files)}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-2 h-[34px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[12.5px] font-semibold text-white hover:bg-[#E00070]"
          >
            Choose Files
          </button>
        </div>
      </section>

      {/* Media Grid */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((file) => (
          <article
            key={file.id}
            className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white"
          >
            <div className="relative h-[146px] w-full overflow-hidden bg-[#FAF0F5]">
              <img
                src={file.url}
                alt={file.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-[6px] bg-white/95 px-2 py-0.5 text-[10.5px] font-semibold text-[#292129] shadow-sm">
                <ImageIcon className="size-3 text-[#FF0080]" />
                {file.type}
              </span>
            </div>

            <div className="flex flex-col gap-2.5 p-[12px]">
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-[#292129]">
                  {file.name}
                </p>
                <p className="text-[11px] text-[#9E8C99]">{file.folder}</p>
                <p className="text-[11px] text-[#9E8C99]">
                  {file.size} · {file.date}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-[6px]">
                <button
                  type="button"
                  onClick={() => handleCopy(file)}
                  className="inline-flex h-[30px] cursor-pointer items-center justify-center gap-1 rounded-[6px] border border-[#E7DEE3] bg-white text-[11.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <Copy className="size-3" />
                  Copy
                </button>
                <a
                  href={file.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[30px] items-center justify-center gap-1 rounded-[6px] border border-[#E7DEE3] bg-white text-[11.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <ExternalLink className="size-3" />
                  Open
                </a>
                <button
                  type="button"
                  onClick={() => handleDelete(file)}
                  className="inline-flex h-[30px] cursor-pointer items-center justify-center gap-1 rounded-[6px] border border-[#FECACA] bg-white text-[11.5px] font-medium text-[#F04438] hover:bg-[#FEF2F2]"
                >
                  <Trash2 className="size-3" />
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Footer Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[12.5px]">
        <p className="text-[#9E8C99]">
          Showing 1–{filtered.length} of 25 files
        </p>

        <div className="flex items-center gap-[8px]">
          <div className="relative">
            <select
              value={page}
              onChange={(e) => setPage(Number(e.target.value))}
              aria-label="Select page"
              className="h-[34px] cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3 pr-8 text-[12.5px] font-medium text-[#292129]"
            >
              <option value={1}>Page 1</option>
              <option value={2}>Page 2</option>
              <option value={3}>Page 3</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[#6B616B]" />
          </div>

          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="h-[34px] cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-white px-3.5 font-medium text-[#6B616B] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page >= 3}
            onClick={() => setPage((p) => Math.min(3, p + 1))}
            className="h-[34px] cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-white px-3.5 font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
