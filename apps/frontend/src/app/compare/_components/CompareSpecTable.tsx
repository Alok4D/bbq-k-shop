"use client";

import { useState } from "react";
import { ALL_SKIN_TYPE_PILLS, type ComparableProduct } from "./compareData";

interface CompareSpecTableProps {
  products: ComparableProduct[];
  showDifferencesOnly: boolean;
}

function SectionLabel({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-[6px]">
      <span className="h-[15px] w-[2px] shrink-0 rounded-r-[20px] bg-[#FF0080]" />
      <span className="text-[18px] font-medium leading-[1.3] text-[#FF0080]">
        {title}
      </span>
    </div>
  );
}

export default function CompareSpecTable({
  products,
  showDifferencesOnly,
}: CompareSpecTableProps) {
  const [expandedHowToUse, setExpandedHowToUse] = useState<Record<string, boolean>>({});

  if (products.length === 0) {
    return (
      <div className="rounded-[12px] border border-[#FF0080]/20 bg-[#FFF9FB] p-8 text-center">
        <p className="text-[16px] font-medium text-[#333333]">
          Select products above to compare their specifications side by side.
        </p>
      </div>
    );
  }

  const allSame = <T,>(getter: (p: ComparableProduct) => T) => {
    if (products.length <= 1) return false;
    const first = JSON.stringify(getter(products[0]!));
    return products.every((p) => JSON.stringify(getter(p)) === first);
  };

  const rows: {
    key: string;
    label: string;
    tinted: boolean;
    visible: boolean;
    renderCell: (product: ComparableProduct) => React.ReactNode;
  }[] = [
    {
      key: "price",
      label: "Price",
      tinted: false,
      visible: !showDifferencesOnly || !allSame((p) => p.price),
      renderCell: (p) => (
        <div className="flex flex-col gap-[6px]">
          <div className="flex flex-wrap items-center gap-[12px]">
            <span className="text-[18px] font-medium text-[#333333]">
              ৳{p.price}
            </span>
            {p.hasMegaSaleBadge && (
              <span className="rounded-[40px] bg-gradient-to-r from-[#E5274C] to-[#F86B21] px-[14px] py-[2px] text-[10px] font-normal leading-[1.4] text-white">
                Winter Mega Sale
              </span>
            )}
          </div>
          <span className="text-[14px] font-normal text-[#333333]/80 line-through">
            ৳{p.originalPrice}
          </span>
        </div>
      ),
    },
    {
      key: "rating",
      label: "Rating",
      tinted: true,
      visible: !showDifferencesOnly || !allSame((p) => p.reviewLabel),
      renderCell: (p) =>
        p.rating > 0 ? (
          <div className="flex items-center gap-[6px]">
            <img
              src="/images/compare/star.svg"
              alt=""
              width={18}
              height={18}
              className="size-[18px]"
            />
            <span className="text-[16px] font-medium text-[#333333]">
              {p.rating}{" "}
              <span className="text-[14px] font-normal text-[#333333]/80">
                ({p.reviewCount} reviews)
              </span>
            </span>
          </div>
        ) : (
          <span className="text-[16px] font-medium text-[#333333]/80 sm:text-[18px]">
            No reviews yet
          </span>
        ),
    },
    {
      key: "availability",
      label: "Availability",
      tinted: false,
      visible: !showDifferencesOnly || !allSame((p) => p.inStock),
      renderCell: (p) => (
        <div className="flex items-center gap-[8px]">
          <img
            src="/images/compare/dot-green.svg"
            alt=""
            width={8}
            height={8}
            className="size-[8px]"
          />
          <span className="text-[16px] font-medium text-[#1A9952] sm:text-[18px]">
            {p.inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
      ),
    },
    {
      key: "size",
      label: "Size",
      tinted: true,
      visible: !showDifferencesOnly || !allSame((p) => p.size),
      renderCell: (p) => (
        <span className="text-[16px] font-medium text-[#333333] sm:text-[18px]">
          {p.size}
        </span>
      ),
    },
    {
      key: "brand",
      label: "Brand",
      tinted: false,
      visible: !showDifferencesOnly || !allSame((p) => p.brand),
      renderCell: (p) => (
        <span className="text-[16px] font-medium text-[#333333] sm:text-[18px]">
          {p.brand}
        </span>
      ),
    },
    {
      key: "category",
      label: "Category",
      tinted: true,
      visible: !showDifferencesOnly || !allSame((p) => p.category),
      renderCell: (p) => (
        <span className="text-[16px] font-medium text-[#333333] sm:text-[18px]">
          {p.category}
        </span>
      ),
    },
    {
      key: "origin",
      label: "Origin",
      tinted: false,
      visible: !showDifferencesOnly || !allSame((p) => p.origin),
      renderCell: (p) => (
        <span className="text-[16px] font-medium text-[#333333] sm:text-[18px]">
          {p.origin}
        </span>
      ),
    },
    {
      key: "skinType",
      label: "Skin type",
      tinted: true,
      visible: !showDifferencesOnly || !allSame((p) => p.skinTypes),
      renderCell: (p) => (
        <div className="flex flex-wrap gap-[8px]">
          {ALL_SKIN_TYPE_PILLS.map((type) => {
            const active = p.skinTypes.includes(type);
            return (
              <span
                key={type}
                className={`rounded-full px-[12px] py-[6px] text-[13px] font-medium leading-none sm:text-[14px] ${
                  active
                    ? "bg-[#FF0080] text-white"
                    : "bg-white text-[#333333]"
                }`}
              >
                {type}
              </span>
            );
          })}
        </div>
      ),
    },
    {
      key: "targets",
      label: "Targets",
      tinted: false,
      visible: !showDifferencesOnly || !allSame((p) => p.targets),
      renderCell: (p) => (
        <div className="flex flex-wrap gap-[10px]">
          {p.targets.map((target) => (
            <span
              key={target}
              className="rounded-[21px] border border-[#E8CFD9] bg-white px-[14px] py-[6px] text-[13px] font-normal text-[#333333] sm:px-[16px] sm:text-[14px]"
            >
              {target}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: "howToUse",
      label: "How to use",
      tinted: true,
      visible: !showDifferencesOnly || !allSame((p) => p.howToUse),
      renderCell: (p) => {
        const isExpanded = Boolean(expandedHowToUse[p.id]);
        return (
          <div className="flex flex-col items-start gap-[10px]">
            <p
              className={`text-[14px] font-normal leading-[1.5] text-[#333333] sm:text-[16px] ${
                isExpanded ? "" : "line-clamp-4"
              }`}
            >
              {p.howToUse}
            </p>
            <button
              type="button"
              onClick={() =>
                setExpandedHowToUse((prev) => ({
                  ...prev,
                  [p.id]: !prev[p.id],
                }))
              }
              className="text-[14px] font-medium text-[#FF0080] hover:underline sm:text-[16px]"
            >
              {isExpanded ? "Show less" : "Show more"}
            </button>
          </div>
        );
      },
    },
  ];

  const visibleRows = rows.filter((r) => r.visible);

  if (visibleRows.length === 0) {
    return (
      <div className="rounded-[12px] border border-[#FF0080]/20 bg-[#FFF9FB] p-8 text-center">
        <p className="text-[16px] font-medium text-[#333333]">
          All selected products share identical attributes for these fields.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[20px]">
      {visibleRows.map((row) => (
        <div
          key={row.key}
          className={`flex flex-col gap-[14px] rounded-[8px] border border-[#FF0080]/20 p-[19px] ${
            row.tinted ? "bg-[#FF0080]/8" : "bg-white"
          }`}
        >
          <SectionLabel title={row.label} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <div key={`${row.key}-${product.id}`} className="min-w-0">
                {row.renderCell(product)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
