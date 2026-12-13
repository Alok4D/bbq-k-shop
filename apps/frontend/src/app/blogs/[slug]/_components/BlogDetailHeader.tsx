"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

interface BlogDetailHeaderProps {
  category: string;
  title: string;
  author: string;
  authorInitial: string;
  date: string;
}

export default function BlogDetailHeader({
  category,
  title,
  author,
  authorInitial,
  date,
}: BlogDetailHeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      if (navigator.share) {
        navigator.share({ title, url: window.location.href }).catch(() => {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    }
  };

  return (
    <div className="flex flex-col gap-[20px]">
      <div className="flex max-w-[680px] flex-col gap-[10px]">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[14px] font-normal text-[#333333] sm:text-[16px]"
        >
          <Link href="/" className="hover:text-[#FF0080]">
            Home
          </Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-[#FF0080]">
            Blogs
          </Link>
          <span>/</span>
          <span className="text-[#333333]/80">{category}</span>
        </nav>

        <h1 className="text-[22px] font-medium leading-[1.35] text-[#333333] sm:text-[24px]">
          {title}
        </h1>
      </div>

      {/* Author & Share Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-[10px]">
          <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] text-[16px] font-medium text-white">
            {authorInitial}
          </div>
          <div className="leading-[1.4]">
            <p className="text-[16px] font-medium text-[#333333]">{author}</p>
            <p className="text-[14px] font-normal text-[#333333]/80">{date}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-[6px] rounded-[60px] border border-[#FF0080] bg-white px-[20px] py-[10px] text-[16px] font-normal leading-[1.3] text-[#FF0080] transition-colors hover:bg-[#FF0080]/5"
        >
          {copied ? (
            <Check className="size-[20px] text-[#FF0080]" />
          ) : (
            <img
              src="/images/blogs/share.svg"
              alt=""
              width={24}
              height={24}
              className="size-[24px]"
            />
          )}
          <span>{copied ? "Copied!" : "Share"}</span>
        </button>
      </div>
    </div>
  );
}
